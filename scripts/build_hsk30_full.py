# -*- coding: utf-8 -*-
import csv
import io
import json
import os
import re
import shutil
import sys
import time
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(__file__))
from vocab_part1 import GROUPS_1_TO_5
from vocab_part2 import GROUPS_6_TO_10
from vocab_part3 import GROUPS_11_TO_15

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HANZI_DATA_SRC = os.path.join(ROOT, "node_modules", "hanzi-writer-data")
HANZI_DATA_DST = os.path.join(ROOT, "public", "hanzi-data")
CACHE_PATH = os.path.join(os.path.dirname(__file__), "hsk30_vi_cache.json")
WORDS_TS = os.path.join(ROOT, "src", "data", "hskWords.ts")
SYLLABUS_TS = os.path.join(ROOT, "src", "data", "grammarSyllabus.ts")

TONE_MAP = {
    'ā': ('a', 1), 'á': ('a', 2), 'ǎ': ('a', 3), 'à': ('a', 4),
    'ē': ('e', 1), 'é': ('e', 2), 'ě': ('e', 3), 'è': ('e', 4),
    'ī': ('i', 1), 'í': ('i', 2), 'ǐ': ('i', 3), 'ì': ('i', 4),
    'ō': ('o', 1), 'ó': ('o', 2), 'ǒ': ('o', 3), 'ò': ('o', 4),
    'ū': ('u', 1), 'ú': ('u', 2), 'ǔ': ('u', 3), 'ù': ('u', 4),
    'ǖ': ('v', 1), 'ǘ': ('v', 2), 'ǚ': ('v', 3), 'ǜ': ('v', 4),
    'ü': ('v', 0),
}

POS_VI = {
    'N': 'Danh từ',
    'V': 'Động từ',
    'Adj': 'Tính từ',
    'Adv': 'Phó từ',
    'Pron': 'Đại từ',
    'Num': 'Số từ',
    'Cl': 'Lượng từ',
    'Prep': 'Giới từ',
    'Conj': 'Liên từ',
    'Aux': 'Trợ từ',
    'Int': 'Thán từ',
    'Pref': 'Tiền tố',
    'Suf': 'Hậu tố',
    'Onom': 'Từ tượng thanh',
    'Idiom': 'Thành ngữ',
    'Phr': 'Cụm từ',
}

def translate_pos(pos_raw: str) -> str:
    if not pos_raw:
        return 'Từ vựng'
    parts = [p.strip() for p in re.split(r'[/,、\s]+', pos_raw) if p.strip()]
    mapped = []
    for p in parts:
        # Handle forms like V(sep) or N-t
        base = re.sub(r'\(.*?\)', '', p).split('-')[0].strip()
        vi = POS_VI.get(base, POS_VI.get(p, p))
        if '(sep)' in p or '//' in p:
            vi = 'Động từ ly hợp'
        if vi not in mapped:
            mapped.append(vi)
    return ' / '.join(mapped[:2]) if mapped else 'Từ vựng'

def parse_pinyin(py: str):
    primary = py.split('|')[0].split('/')[0].strip()
    tone = 0
    plain = []
    found_first_tone = False
    for ch in primary.lower():
        if ch in TONE_MAP:
            base, t = TONE_MAP[ch]
            plain.append(base)
            if not found_first_tone and t > 0:
                tone = t
                found_first_tone = True
        elif 'a' <= ch <= 'z':
            plain.append(ch)
    return primary, "".join(plain), tone

def fetch_text(url: str) -> str:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=25).read().decode('utf-8')

def gtx_translate_batch(lines, sl='zh-CN', tl='vi'):
    """Translate a batch of short strings joined by newline using Google GTX."""
    if not lines:
        return []
    # Use a numbered marker to guarantee 1-to-1 alignment
    payload = "\n".join(f"[{i}] {s}" for i, s in enumerate(lines))
    q = urllib.parse.quote(payload)
    u = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl={sl}&tl={tl}&dt=t&q={q}"
    req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
    raw = urllib.request.urlopen(req, timeout=20).read().decode('utf-8')
    data = json.loads(raw)
    joined = "".join(seg[0] for seg in data[0] if seg and seg[0])
    out = {}
    for line in joined.splitlines():
        m = re.match(r'\s*\[(\d+)\]\s*(.*)', line)
        if m:
            out[int(m.group(1))] = m.group(2).strip()
    return [out.get(i, lines[i]) for i in range(len(lines))]

def main():
    os.makedirs(HANZI_DATA_DST, exist_ok=True)

    # 1) Load hand-crafted 525 sheet vocab lookup
    sheet_lookup = {}
    all_groups = {}
    all_groups.update(GROUPS_1_TO_5)
    all_groups.update(GROUPS_6_TO_10)
    all_groups.update(GROUPS_11_TO_15)
    for grp in range(1, 16):
        for (hanzi, pinyin, meaning, han_viet, hsk, topic, words, example) in all_groups[grp]:
            sheet_lookup[hanzi] = {
                "meaning": meaning,
                "hanViet": han_viet,
                "group": grp,
                "example": {"zh": example[0], "py": example[1], "vi": example[2]},
                "words": words,
            }
            # Also harvest compound word Vietnamese meanings we already wrote!
            for (wzh, wpy, wvi) in words:
                if wzh not in sheet_lookup:
                    sheet_lookup[wzh] = {"meaning": wvi, "hanViet": "", "group": 0}

    # 2) Load translation cache
    vi_cache = {}
    if os.path.exists(CACHE_PATH):
        with open(CACHE_PATH, "r", encoding="utf-8") as f:
            vi_cache = json.load(f)

    # 3) Fetch official ivankra/hsk30 CSV (exact 500 + 772 + 973 = 2,245 words!)
    print("Fetching official HSK 3.0 CSV (2,245 words)...")
    csv_txt = fetch_text("https://raw.githubusercontent.com/ivankra/hsk30/master/hsk30.csv")
    reader = csv.DictReader(io.StringIO(csv_txt))
    raw_rows = [row for row in reader if row.get("Level") in ("1", "2", "3")]
    print(f"Loaded {len(raw_rows)} official HSK 1-3 rows!")
    assert len(raw_rows) == 2245, f"Expected 2245, got {len(raw_rows)}"

    # Also fetch drkameleon English glosses as backup / extra clarity
    en_gloss = {}
    for lvl in (1, 2, 3):
        try:
            d = json.loads(fetch_text(f"https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/wordlists/exclusive/new/{lvl}.json"))
            for item in d:
                simp = item.get("simplified", "")
                forms = item.get("forms", [])
                if simp and forms and forms[0].get("meanings"):
                    en_gloss[simp] = "; ".join(forms[0]["meanings"][:2])
        except Exception as e:
            print(f"Note: drkameleon HSK {lvl} skip:", e)

    # Prepare normalized word entries
    parsed = []
    need_vi = []
    for i, row in enumerate(raw_rows, start=1):
        code = row["ID"].strip()
        lvl = int(row["Level"])
        simp_raw = row["Simplified"].strip()
        # Clean separable marker // and variant marker |
        variants = [v.strip() for v in simp_raw.split("|") if v.strip()]
        primary_hanzi = variants[0].replace("//", "").replace("（", "(").replace("）", ")")
        clean_hanzi = re.sub(r'\(.*?\)', '', primary_hanzi).strip() or primary_hanzi
        alt = variants[1].replace("//", "") if len(variants) > 1 else ""
        trad = row["Traditional"].split("|")[0].replace("//", "").strip()
        py_raw = row["Pinyin"].strip()
        py, py_plain, tone = parse_pinyin(py_raw)
        pos_vi = translate_pos(row.get("POS", ""))

        # Determine Vietnamese meaning
        known = sheet_lookup.get(clean_hanzi)
        vi_meaning = ""
        han_viet = ""
        sheet_group = 0
        example = None
        if known:
            vi_meaning = known["meaning"]
            han_viet = known.get("hanViet", "")
            sheet_group = known.get("group", 0)
            example = known.get("example")
        elif clean_hanzi in vi_cache:
            vi_meaning = vi_cache[clean_hanzi]
        else:
            need_vi.append(clean_hanzi)

        parsed.append({
            "id": i,
            "code": code,
            "hanzi": clean_hanzi,
            "alt": alt,
            "trad": trad if trad != clean_hanzi else "",
            "pinyin": py,
            "pinyinPlain": py_plain,
            "tone": tone,
            "pos": pos_vi,
            "hsk": lvl,
            "meaning": vi_meaning,
            "meaningEn": en_gloss.get(clean_hanzi, ""),
            "hanViet": han_viet,
            "sheetGroup": sheet_group,
            "example": example,
        })

    # Translate missing Vietnamese meanings in batches of 45
    unique_need = list(dict.fromkeys(need_vi))
    print(f"Need Vietnamese translation for {len(unique_need)} words...")
    BATCH = 45
    for start in range(0, len(unique_need), BATCH):
        chunk = unique_need[start : start + BATCH]
        try:
            translated = gtx_translate_batch(chunk, sl='zh-CN', tl='vi')
            for w, tr in zip(chunk, translated):
                vi_cache[w] = tr.strip().rstrip('.').lower() if tr and len(tr) < 40 else tr.strip()
        except Exception as e:
            print(f"Batch {start} retry after error: {e}")
            time.sleep(2.5)
            try:
                translated = gtx_translate_batch(chunk, sl='zh-CN', tl='vi')
                for w, tr in zip(chunk, translated):
                    vi_cache[w] = tr.strip().rstrip('.').lower() if tr and len(tr) < 40 else tr.strip()
            except Exception as e2:
                print(f"Batch {start} fallback to English:", e2)
        if (start // BATCH) % 10 == 0:
            print(f"  Translated {min(start + BATCH, len(unique_need))}/{len(unique_need)}...")
        time.sleep(0.28)

    # Save cache
    with open(CACHE_PATH, "w", encoding="utf-8") as f:
        json.dump(vi_cache, f, ensure_ascii=False, indent=2)

    # Fill meanings & assign structured Units (HSK1: 1-10, HSK2: 11-25, HSK3: 26-45)
    lvl_counters = {1: 0, 2: 0, 3: 0}
    unit_offsets = {1: (1, 50), 2: (11, 52), 3: (26, 49)}
    all_unique_chars = set()

    for item in parsed:
        if not item["meaning"]:
            item["meaning"] = vi_cache.get(item["hanzi"], item["meaningEn"] or item["hanzi"])
        lvl = item["hsk"]
        base_u, per_u = unit_offsets[lvl]
        max_u = 10 if lvl == 1 else (25 if lvl == 2 else 45)
        item["unit"] = min(max_u, base_u + (lvl_counters[lvl] // per_u))
        lvl_counters[lvl] += 1

        # Collect every Chinese character for offline stroke data
        for ch in item["hanzi"]:
            if '\u4e00' <= ch <= '\u9fff':
                all_unique_chars.add(ch)

    # Copy ALL offline hanzi-writer-data JSONs for all ~1,200+ characters across all 2,245 words!
    copied_strokes = 0
    missing_strokes = 0
    for ch in sorted(all_unique_chars):
        src = os.path.join(HANZI_DATA_SRC, f"{ch}.json")
        dst = os.path.join(HANZI_DATA_DST, f"{ch}.json")
        if os.path.exists(src):
            if not os.path.exists(dst):
                shutil.copy2(src, dst)
            copied_strokes += 1
        else:
            missing_strokes += 1
    print(f"Unique Hanzi across 2,245 words: {len(all_unique_chars)} | Stroke data ready: {copied_strokes} | Missing: {missing_strokes}")

    # Compact output for src/data/hskWords.ts (drop empty optional fields to keep bundle super lean)
    compact = []
    for x in parsed:
        obj = {
            "id": x["id"],
            "code": x["code"],
            "hanzi": x["hanzi"],
            "pinyin": x["pinyin"],
            "pinyinPlain": x["pinyinPlain"],
            "tone": x["tone"],
            "pos": x["pos"],
            "hsk": x["hsk"],
            "unit": x["unit"],
            "meaning": x["meaning"],
        }
        if x["alt"]:
            obj["alt"] = x["alt"]
        if x["trad"]:
            obj["trad"] = x["trad"]
        if x["hanViet"]:
            obj["hanViet"] = x["hanViet"]
        if x["sheetGroup"]:
            obj["sheetGroup"] = x["sheetGroup"]
        if x["example"]:
            obj["example"] = x["example"]
        compact.append(obj)

    ts_header = """export interface HskWord {
  id: number;
  code: string;
  hanzi: string;
  alt?: string;
  trad?: string;
  pinyin: string;
  pinyinPlain: string;
  tone: 0 | 1 | 2 | 3 | 4;
  pos: string;
  hsk: 1 | 2 | 3;
  unit: number;
  meaning: string;
  hanViet?: string;
  sheetGroup?: number;
  example?: { zh: string; py: string; vi: string };
}

export const HSK_WORD_COUNTS = {
  hsk1: 500,
  hsk2: 772,
  hsk3: 973,
  total: 2245,
} as const;

export const HSK30_WORDS: HskWord[] = """

    with open(WORDS_TS, "w", encoding="utf-8") as f:
        f.write(ts_header)
        f.write(json.dumps(compact, ensure_ascii=False, separators=(',', ':')))
        f.write(";\n")
    print(f"Wrote {WORDS_TS} ({os.path.getsize(WORDS_TS) // 1024} KB)")

    # 4) Fetch & translate official 211 HSK 3.0 Grammar Syllabus items (48 + 82 + 81)
    print("Fetching official HSK 3.0 Grammar syllabus (211 items)...")
    g_txt = fetch_text("https://raw.githubusercontent.com/ivankra/hsk30/master/hsk30-grammar.csv")
    g_rows = [r for r in csv.DictReader(io.StringIO(g_txt)) if r.get("Level") in ("1", "2", "3")]
    print(f"Loaded {len(g_rows)} official grammar syllabus rows!")

    GROUP_VI = {
        '词类': 'Từ loại',
        '短语': 'Cụm từ',
        '固定格式': 'Cấu trúc cố định',
        '句子成分': 'Thành phần câu',
        '句子的类型': 'Phân loại câu',
        '语素': 'Hình vị & Phụ tố',
        '强调的方法': 'Cách nhấn mạnh',
        '动作的态': 'Trạng thái hành động',
        '特殊句型': 'Mẫu câu đặc biệt',
        '复句': 'Câu phức & Liên từ',
        '口语格式': 'Mẫu khẩu ngữ',
    }
    CAT_VI = {
        '名词': 'Danh từ', '动词': 'Động từ', '代词': 'Đại từ', '数词': 'Số từ',
        '量词': 'Lượng từ', '副词': 'Phó từ', '介词': 'Giới từ', '连词': 'Liên từ',
        '助词': 'Trợ từ', '叹词': 'Thán từ', '形容词': 'Tính từ', '前缀': 'Tiền tố',
        '后缀': 'Hậu tố', '重叠': 'Từ lặp lại', '定语': 'Định ngữ', '状语': 'Trạng ngữ',
        '补语': 'Bổ ngữ', '主语': 'Chủ ngữ', '谓语': 'Vị ngữ', '宾语': 'Tân ngữ',
        '陈述句': 'Câu trần thuật', '疑问句': 'Câu nghi vấn', '祈使句': 'Câu cầu khiến',
        '感叹句': 'Câu cảm thán', '比较句': 'Câu so sánh', '存现句': 'Câu tồn tại',
        '兼语句': 'Câu kiêm ngữ', '连动句': 'Câu liên động', '“是”字句': 'Câu chữ 是',
        '“有”字句': 'Câu chữ 有', '“把”字句': 'Câu chữ 把', '“被”字句': 'Câu chữ 被',
    }

    # Translate unique Details descriptions cleanly
    details_unique = list(dict.fromkeys(r["Details"].strip() for r in g_rows if r["Details"].strip()))
    details_vi = {}
    for start in range(0, len(details_unique), 40):
        chunk = details_unique[start : start + 40]
        try:
            trs = gtx_translate_batch(chunk, sl='zh-CN', tl='vi')
            for src_s, tr_s in zip(chunk, trs):
                details_vi[src_s] = tr_s
        except Exception as e:
            print("Grammar detail batch err:", e)
        time.sleep(0.25)

    syllabus = []
    for r in g_rows:
        grp_zh = r["Group"].strip()
        cat_zh = r["Category"].strip()
        det_zh = r["Details"].strip()
        content = r["Content"].strip()
        syllabus.append({
            "no": int(r["No"]),
            "level": int(r["Level"]),
            "group": GROUP_VI.get(grp_zh, grp_zh),
            "category": CAT_VI.get(cat_zh, cat_zh),
            "titleVi": details_vi.get(det_zh, det_zh) or CAT_VI.get(cat_zh, cat_zh),
            "titleZh": det_zh or cat_zh,
            "content": content,
        })

    syl_header = """export interface OfficialGrammarItem {
  no: number;
  level: 1 | 2 | 3;
  group: string;
  category: string;
  titleVi: string;
  titleZh: string;
  content: string;
}

export const OFFICIAL_GRAMMAR_SYLLABUS: OfficialGrammarItem[] = """

    with open(SYLLABUS_TS, "w", encoding="utf-8") as f:
        f.write(syl_header)
        f.write(json.dumps(syllabus, ensure_ascii=False, separators=(',', ':')))
        f.write(";\n")
    print(f"Wrote {SYLLABUS_TS} ({len(syllabus)} official items, {os.path.getsize(SYLLABUS_TS) // 1024} KB)")

if __name__ == "__main__":
    main()
