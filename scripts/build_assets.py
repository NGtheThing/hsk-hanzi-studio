# -*- coding: utf-8 -*-
import json
import os
import shutil
import sys
import unicodedata

sys.path.insert(0, os.path.dirname(__file__))
from vocab_part1 import GROUPS_1_TO_5
from vocab_part2 import GROUPS_6_TO_10
from vocab_part3 import GROUPS_11_TO_15

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE_DIR = r"C:\Users\ACER\Downloads\Hsk1-3(3.0)"
HANZI_DATA_SRC = os.path.join(ROOT, "node_modules", "hanzi-writer-data")
HANZI_DATA_DST = os.path.join(ROOT, "public", "hanzi-data")
SHEETS_DST = os.path.join(ROOT, "public", "sheets")
VOCAB_TS = os.path.join(ROOT, "src", "data", "vocab.ts")

# Mapping logical Group 1..15 to original source filenames
SHEET_FILES = {
    1: "1795792387585_575316164054571936_4713775461704207409_04d8e64ce0e8f4506d296f4cc23989be.jpg",
    2: "1795792387600_575316164054571936_4713775461704207409_b93f65114b83e273ab6c73f384c2d0ac.jpg",
    3: "1795792387614_575316164054571936_4713775461704207409_1e70d453148998c94b5d60c054b28472.jpg",
    4: "1795792387628_575316164054571936_4713775461704207409_eaea85f130a3beead2b4a9a6702d91e1.jpg",
    5: "1795792387642_575316164054571936_4713775461704207409_7b95ce78b81f2c4893bdc25c69994fb6.jpg",
    6: "1795792387656_575316164054571936_4713775461704207409_712524e820b89d9d85c92bcb578495a9.jpg",
    7: "1795792387670_575316164054571936_4713775461704207409_e6f0ef513d61ee01371d85449fc76af7.jpg",
    8: "1795792387683_575316164054571936_4713775461704207409_6b289896d92d95c961d2af2d13f09676.jpg",
    9: "1795792387697_575316164054571936_4713775461704207409_ef52587f219dae9e05da0799125b6afc.jpg",
    10: "1795792387711_575316164054571936_4713775461704207409_02a4c86f5f7d76b1cede020265e3081e.jpg",
    11: "1795792387725_575316164054571936_4713775461704207409_78835d3158353929a0d9879f2f32908d.jpg",
    12: "1795792387543_575316164054571936_4713775461704207409_00c48eaf5df022bf99275f0dbe826a1d.jpg",
    13: "1795792387496_575316164054571936_4713775461704207409_e6f2f4cb9a039454a7c30369cffb1161.jpg",
    14: "1795792387567_575316164054571936_4713775461704207409_d04cf1e33a961dfc416555227e7dfff8.jpg",
    15: "1795792387740_575316164054571936_4713775461704207409_acf803738935d6e4aee9625dfedd8d4b.jpg",
}

TONE_MAP = {
    'ā': ('a', 1), 'á': ('a', 2), 'ǎ': ('a', 3), 'à': ('a', 4),
    'ē': ('e', 1), 'é': ('e', 2), 'ě': ('e', 3), 'è': ('e', 4),
    'ī': ('i', 1), 'í': ('i', 2), 'ǐ': ('i', 3), 'ì': ('i', 4),
    'ō': ('o', 1), 'ó': ('o', 2), 'ǒ': ('o', 3), 'ò': ('o', 4),
    'ū': ('u', 1), 'ú': ('u', 2), 'ǔ': ('u', 3), 'ù': ('u', 4),
    'ǖ': ('v', 1), 'ǘ': ('v', 2), 'ǚ': ('v', 3), 'ǜ': ('v', 4),
    'ü': ('v', 0),
}

def parse_pinyin(py: str):
    tone = 0
    plain = []
    for ch in py.lower():
        if ch in TONE_MAP:
            base, t = TONE_MAP[ch]
            plain.append(base)
            if t > 0:
                tone = t
        else:
            plain.append(ch)
    return "".join(plain), tone

def main():
    all_groups = {}
    all_groups.update(GROUPS_1_TO_5)
    all_groups.update(GROUPS_6_TO_10)
    all_groups.update(GROUPS_11_TO_15)

    os.makedirs(HANZI_DATA_DST, exist_ok=True)
    os.makedirs(SHEETS_DST, exist_ok=True)
    os.makedirs(os.path.dirname(VOCAB_TS), exist_ok=True)

    # Copy original sheets
    for grp, fname in SHEET_FILES.items():
        src = os.path.join(SOURCE_DIR, fname)
        dst = os.path.join(SHEETS_DST, f"sheet-{grp:02d}.jpg")
        if os.path.exists(src):
            shutil.copy2(src, dst)
        else:
            print(f"WARNING: Missing source sheet {src}")

    items = []
    seen = {}
    duplicates = []
    missing_strokes = []

    idx = 1
    for grp in range(1, 16):
        entries = all_groups[grp]
        assert len(entries) == 35, f"Group {grp} has {len(entries)} items, expected 35"
        for (hanzi, pinyin, meaning, han_viet, hsk, topic, words, example) in entries:
            if hanzi in seen:
                duplicates.append((hanzi, seen[hanzi], grp))
            seen[hanzi] = grp

            # Copy hanzi-writer-data JSON & get stroke count
            stroke_src = os.path.join(HANZI_DATA_SRC, f"{hanzi}.json")
            stroke_count = 0
            if os.path.exists(stroke_src):
                shutil.copy2(stroke_src, os.path.join(HANZI_DATA_DST, f"{hanzi}.json"))
                with open(stroke_src, "r", encoding="utf-8") as sf:
                    sdata = json.load(sf)
                    stroke_count = len(sdata.get("strokes", []))
            else:
                missing_strokes.append(hanzi)

            plain, tone = parse_pinyin(pinyin)
            items.append({
                "id": idx,
                "hanzi": hanzi,
                "pinyin": pinyin,
                "pinyinPlain": plain,
                "tone": tone,
                "meaning": meaning,
                "hanViet": han_viet,
                "group": grp,
                "hsk": hsk,
                "topic": topic,
                "strokes": stroke_count,
                "words": [{"zh": w[0], "py": w[1], "vi": w[2]} for w in words],
                "example": {"zh": example[0], "py": example[1], "vi": example[2]},
            })
            idx += 1

    print(f"Total characters: {len(items)}")
    print(f"Duplicates: {duplicates}")
    print(f"Missing stroke JSONs: {missing_strokes}")

    # Check topic & HSK distribution
    from collections import Counter
    print("HSK dist:", Counter(x["hsk"] for x in items))
    print("Topic dist:", Counter(x["topic"] for x in items))

    ts_header = """export interface CompoundWord {
  zh: string;
  py: string;
  vi: string;
}

export interface ExampleSentence {
  zh: string;
  py: string;
  vi: string;
}

export type TopicId =
  | 'people'
  | 'numbers'
  | 'verbs'
  | 'adjectives'
  | 'grammar'
  | 'places'
  | 'nature'
  | 'food'
  | 'animals'
  | 'body'
  | 'colors'
  | 'home';

export interface VocabChar {
  id: number;
  hanzi: string;
  pinyin: string;
  pinyinPlain: string;
  tone: 0 | 1 | 2 | 3 | 4;
  meaning: string;
  hanViet: string;
  group: number;
  hsk: 1 | 2 | 3;
  topic: TopicId;
  strokes: number;
  words: CompoundWord[];
  example: ExampleSentence;
}

export interface GroupInfo {
  id: number;
  title: string;
  subtitle: string;
  hskTag: string;
  sheetUrl: string;
}

export const GROUPS: GroupInfo[] = [
  { id: 1, title: 'Nhóm 01: Cốt lõi giao tiếp', subtitle: 'Đại từ, động từ & trợ từ thiết yếu nhất', hskTag: 'HSK 1', sheetUrl: '/sheets/sheet-01.jpg' },
  { id: 2, title: 'Nhóm 02: Năng nguyện & Gia đình', subtitle: 'Biết, có thể, muốn, nhà cửa & học tập', hskTag: 'HSK 1', sheetUrl: '/sheets/sheet-02.jpg' },
  { id: 3, title: 'Nhóm 03: Hành động đời sống', subtitle: 'Di chuyển, công việc & tương tác hằng ngày', hskTag: 'HSK 1–2', sheetUrl: '/sheets/sheet-03.jpg' },
  { id: 4, title: 'Nhóm 04: Sinh hoạt & Giác quan', subtitle: 'Ăn, nghe, hỏi, cơ thể & số đếm cơ bản', hskTag: 'HSK 1–2', sheetUrl: '/sheets/sheet-04.jpg' },
  { id: 5, title: 'Nhóm 05: Phương hướng & Diễn đạt', subtitle: 'Đông tây, lời nói, câu bị động & so sánh nhất', hskTag: 'HSK 1–2', sheetUrl: '/sheets/sheet-05.jpg' },
  { id: 6, title: 'Nhóm 06: Di chuyển & Môi trường', subtitle: 'Bay, thuyền, gió, nhà ga & tiến độ công việc', hskTag: 'HSK 2', sheetUrl: '/sheets/sheet-06.jpg' },
  { id: 7, title: 'Nhóm 07: Biến đổi & So sánh', subtitle: 'Tư duy, so sánh, xã hội & phương tiện', hskTag: 'HSK 2–3', sheetUrl: '/sheets/sheet-07.jpg' },
  { id: 8, title: 'Nhóm 08: Tư duy & Giao tiếp sâu', subtitle: 'Bàn luận, ghi nhớ, cảm nhận & học thuật', hskTag: 'HSK 2–3', sheetUrl: '/sheets/sheet-08.jpg' },
  { id: 9, title: 'Nhóm 09: Hoạt động & Học đường', subtitle: 'Trường lớp, luyện tập, cảm xúc & lượng từ', hskTag: 'HSK 2–3', sheetUrl: '/sheets/sheet-09.jpg' },
  { id: 10, title: 'Nhóm 10: Cảm xúc & Thế giới', subtitle: 'Thời tiết, sức khỏe, sự việc & liên từ', hskTag: 'HSK 2–3', sheetUrl: '/sheets/sheet-10.jpg' },
  { id: 11, title: 'Nhóm 11: Lịch sử & Nghệ thuật', subtitle: 'Vẽ tranh, sửa chữa, lịch sử & chỉ đường', hskTag: 'HSK 2–3', sheetUrl: '/sheets/sheet-11.jpg' },
  { id: 12, title: 'Nhóm 12: Màu sắc & Thời tiết', subtitle: 'Bảng màu đầy đủ, hiện tượng thời tiết & nội thất', hskTag: 'HSK 2–3', sheetUrl: '/sheets/sheet-12.jpg' },
  { id: 13, title: 'Nhóm 13: Ẩm thực, Trái cây & Động vật', subtitle: 'Món ăn, hoa quả quen thuộc & 12 loài vật', hskTag: 'HSK 1–3', sheetUrl: '/sheets/sheet-13.jpg' },
  { id: 14, title: 'Nhóm 14: Cơ thể, Bốn mùa & Tính từ', subtitle: 'Bộ phận cơ thể, Xuân Hạ Thu Đông & cặp từ trái nghĩa', hskTag: 'HSK 1–3', sheetUrl: '/sheets/sheet-14.jpg' },
  { id: 15, title: 'Nhóm 15: Vui chơi, Cây cỏ & Trang phục', subtitle: 'Thể thao, chất liệu, Tứ quý hoa & quần áo', hskTag: 'HSK 1–3', sheetUrl: '/sheets/sheet-15.jpg' },
];

export const TOPICS: { id: TopicId; label: string; emoji: string; color: string }[] = [
  { id: 'people', label: 'Con người & Gia đình', emoji: '👨‍👩‍👧', color: '#C83E2B' },
  { id: 'numbers', label: 'Số đếm & Thời gian', emoji: '🕰️', color: '#D49B2A' },
  { id: 'verbs', label: 'Động từ cốt lõi', emoji: '🏃', color: '#1F6F5B' },
  { id: 'adjectives', label: 'Tính từ & Trạng thái', emoji: '✨', color: '#7C4DFF' },
  { id: 'grammar', label: 'Ngữ pháp & Lượng từ', emoji: '🧩', color: '#2563EB' },
  { id: 'places', label: 'Địa điểm & Phương hướng', emoji: '🧭', color: '#0E7490' },
  { id: 'nature', label: 'Thiên nhiên & Thời tiết', emoji: '🌦️', color: '#15803D' },
  { id: 'food', label: 'Ẩm thực & Trái cây', emoji: '🍜', color: '#EA580C' },
  { id: 'animals', label: 'Thế giới Động vật', emoji: '🐼', color: '#B45309' },
  { id: 'body', label: 'Cơ thể & Sức khỏe', emoji: '🫀', color: '#BE123C' },
  { id: 'colors', label: 'Màu sắc rực rỡ', emoji: '🎨', color: '#9333EA' },
  { id: 'home', label: 'Nhà cửa & Đồ dùng', emoji: '🏠', color: '#475569' },
];

export const VOCAB_DATA: VocabChar[] = """

    with open(VOCAB_TS, "w", encoding="utf-8") as f:
        f.write(ts_header)
        f.write(json.dumps(items, ensure_ascii=False, indent=2))
        f.write(";\n")
    print(f"Wrote {VOCAB_TS}")

if __name__ == "__main__":
    main()
