import { HSK30_WORDS } from '../data/hskWords';

/** True Fisher-Yates shuffle returning a new randomly ordered array */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Shuffle sentence-ordering tokens, ensuring the initial layout doesn't already equal the answer */
export function shuffleTokens(tokens: readonly string[], answer: string): string[] {
  if (tokens.length <= 1) return [...tokens];
  for (let attempt = 0; attempt < 6; attempt++) {
    const candidate = shuffleArray(tokens);
    if (candidate.join('') !== answer) return candidate;
  }
  return shuffleArray(tokens);
}

// Extra characters appearing in exercises/stories outside the 899 HSK 3.0 core chars
const EXTRA_CHAR_PINYIN: Record<string, string> = {
  兰: 'lán', 瓜: 'guā', 无: 'wú', 窗: 'chuāng', 户: 'hù', 盖: 'gài', 紫: 'zǐ',
  葡: 'pú', 萄: 'tao', 季: 'jì', 刮: 'guā', 桃: 'táo', 附: 'fù', 丢: 'diū',
  澈: 'chè', 梅: 'méi', 菊: 'jú', 闪: 'shǎn', 雷: 'léi', 暴: 'bào', 伞: 'sǎn',
  虹: 'hóng', 躲: 'duǒ', 史: 'shǐ', 聊: 'liáo', 欣: 'xīn', 赏: 'shǎng', 松: 'sōng',
  与: 'yǔ', 王: 'wáng', 烤: 'kǎo', 鸭: 'yā', 冰: 'bīng', 朵: 'duǒ', 尺: 'chǐ',
  微: 'wēi', 迟: 'chí', 宿: 'sù', 舍: 'shè', 瘦: 'shòu', 戴: 'dài', 帽: 'mào',
  镜: 'jìng', 鲜: 'xiān', 既: 'jì', 递: 'dì', 战: 'zhàn', 闭: 'bì', 丑: 'chǒu',
  田: 'tián', 野: 'yě', 稻: 'dào', 粉: 'fěn', 厅: 'tīng', 鹅: 'é', 巾: 'jīn',
  毕: 'bì', 森: 'sēn', 林: 'lín', 巴: 'bā', 拼: 'pīn', 型: 'xíng', 蔬: 'shū',
  梨: 'lí', 昏: 'hūn', 未: 'wèi', 之: 'zhī', 乎: 'hū', 悠: 'yōu', 研: 'yán',
  荷: 'hé', 奋: 'fèn', 斗: 'dòu', 治: 'zhì', 钥: 'yào', 匙: 'shi', 灰: 'huī',
  刷: 'shuā', 牙: 'yá', 寄: 'jì', 竞: 'jìng', 究: 'jiū', 棕: 'zōng', 寒: 'hán',
  呀: 'ya', 幅: 'fú', 厘: 'lí', 趣: 'qù', 糕: 'gāo', 碎: 'suì', 兔: 'tù',
  耳: 'ěr', 拾: 'shí', 勇: 'yǒng', 聪: 'cōng',
  // Common polyphonic defaults when appearing alone
  了: 'le', 的: 'de', 得: 'de', 地: 'de', 着: 'zhe', 过: 'guò', 吧: 'ba',
  吗: 'ma', 呢: 'ne', 啊: 'a', 们: 'men', 子: 'zi', 么: 'me',
  不: 'bù', 一: 'yī', 还: 'hái', 都: 'dōu', 为: 'wèi', 长: 'cháng',
  好: 'hǎo', 看: 'kàn', 觉: 'jué', 乐: 'lè', 行: 'xíng', 重: 'zhòng',
  种: 'zhòng', 干: 'gàn', 当: 'dāng', 只: 'zhǐ', 会: 'huì', 和: 'hé',
  给: 'gěi', 把: 'bǎ', 被: 'bèi', 比: 'bǐ', 在: 'zài', 要: 'yào',
  教: 'jiāo', 间: 'jiān', 几: 'jǐ', 哪: 'nǎ', 那: 'nà', 这: 'zhè',
  空: 'kōng', 漂: 'piào', 亮: 'liàng', 舒: 'shū', 服: 'fu', 兴: 'xìng',
  发: 'fā', 少: 'shǎo', 难: 'nán', 便: 'pián', 宜: 'yi', 没: 'méi',
};

const EXTRA_WORD_PINYIN: Record<string, string> = {
  小明: 'Xiǎomíng',
  小兰: 'Xiǎolán',
  越南: 'Yuènán',
  北京: 'Běijīng',
  中国: 'Zhōngguó',
  中文: 'Zhōngwén',
  汉语: 'Hànyǔ',
  汉字: 'Hànzì',
  王明: 'Wáng Míng',
  西瓜: 'xīguā',
  葡萄: 'pútao',
  彩虹: 'cǎihóng',
  菊花: 'júhuā',
  菊花茶: 'júhuāchá',
  桃花: 'táohuā',
  梅花: 'méihuā',
  兰花: 'lánhuā',
  烤鸭: 'kǎoyā',
  窗户: 'chuānghu',
  钥匙: 'yàoshi',
  雨伞: 'yǔsǎn',
  闪电: 'shǎndiàn',
  雷声: 'léishēng',
  暴雨: 'bàoyǔ',
  刮风: 'guāfēng',
  森林: 'sēnlín',
  宿舍: 'sùshè',
  欣赏: 'xīnshǎng',
  聊天: 'liáotiān',
  历史: 'lìshǐ',
  毕业: 'bìyè',
  刷牙: 'shuāyá',
  天鹅: 'tiān\'é',
  嘴巴: 'zuǐba',
  蔬菜: 'shūcài',
  拼音: 'pīnyīn',
  附近: 'fùjìn',
  清澈: 'qīngchè',
  季节: 'jìjié',
  轻松: 'qīngsōng',
  躲雨: 'duǒyǔ',
  盖住: 'gàizhù',
  找不到: 'zhǎobudào',
  找得到: 'zhǎodedào',
  是不是: 'shìbushì',
  有没有: 'yǒuméiyǒu',
  冷不冷: 'lěng bu lěng',
  去不去: 'qù bu qù',
  好不好: 'hǎo bu hǎo',
  一点儿: 'yìdiǎnr',
  有点儿: 'yǒudiǎnr',
  哪儿: 'nǎr',
  这儿: 'zhèr',
  那儿: 'nàr',
  一下: 'yíxià',
  一起: 'yìqǐ',
  一边: 'yìbiān',
  一样: 'yíyàng',
  一般: 'yìbān',
  一定: 'yídìng',
  一共: 'yígòng',
  一直: 'yìzhí',
  不是: 'bú shì',
  不错: 'búcuò',
  不要: 'búyào',
  不用: 'búyòng',
  不会: 'búhuì',
  不到: 'búdào',
  不仅: 'bùjǐn',
  不过: 'búguò',
  越来越: 'yuèláiyuè',
  三口人: 'sān kǒu rén',
  四口人: 'sì kǒu rén',
  五口人: 'wǔ kǒu rén',
  两口人: 'liǎng kǒu rén',
  六点半: 'liù diǎn bàn',
  八点半: 'bā diǎn bàn',
  十一点半: 'shíyī diǎn bàn',
  早睡早起: 'zǎoshuì zǎoqǐ',
  绿茶: 'lǜchá',
  红茶: 'hóngchá',
  奶茶: 'nǎichá',
  跑步: 'pǎobù',
  运动鞋: 'yùndòngxié',
  服务员: 'fúwùyuán',
  小学生: 'xiǎoxuéshēng',
  小猫: 'xiǎomāo',
  小狗: 'xiǎogǒu',
  吃早饭: 'chī zǎofàn',
  打球: 'dǎqiú',
  看书: 'kànshū',
  做饭: 'zuòfàn',
  买菜: 'mǎicài',
  看报纸: 'kàn bàozhǐ',
  下雪: 'xiàxuě',
  下雨: 'xiàyǔ',
  下大雨: 'xià dàyǔ',
  爬山: 'páshān',
  游泳: 'yóuyǒng',
  书店: 'shūdiàn',
  饭馆: 'fànguǎn',
  地铁站: 'dìtiězhàn',
  公园: 'gōngyuán',
  医院: 'yīyuàn',
  学校: 'xuéxiào',
  两个月: 'liǎng gè yuè',
  两个星期: 'liǎng gè xīngqī',
  一个月: 'yí gè yuè',
  两个多小时: 'liǎng gè duō xiǎoshí',
  三十多个: 'sānshí duō gè',
  头发: 'tóufa',
  衣服: 'yīfu',
  朋友: 'péngyou',
  漂亮: 'piàoliang',
  便宜: 'piányi',
  时候: 'shíhou',
  喜欢: 'xǐhuan',
  东西: 'dōngxi',
  舒服: 'shūfu',
  暖和: 'nuǎnhuo',
  认识: 'rènshi',
  休息: 'xiūxi',
  明白: 'míngbai',
  告诉: 'gàosu',
  觉得: 'juéde',
  知道: 'zhīdao',
  名字: 'míngzi',
  学生: 'xuésheng',
  老师: 'lǎoshī',
  医生: 'yīshēng',
  妈妈: 'māma',
  爸爸: 'bàba',
  爷爷: 'yéye',
  奶奶: 'nǎinai',
  哥哥: 'gēge',
  姐姐: 'jiějie',
  弟弟: 'dìdi',
  妹妹: 'mèimei',
  什么: 'shénme',
  怎么: 'zěnme',
  怎么样: 'zěnmeyàng',
  多少: 'duōshao',
  这里: 'zhèlǐ',
  那里: 'nàlǐ',
  哪里: 'nǎlǐ',
  前面: 'qiánmiàn',
  后面: 'hòumiàn',
  左边: 'zuǒbiān',
  右边: 'yòubiān',
  上面: 'shàngmiàn',
  下面: 'xiàmiàn',
  里面: 'lǐmiàn',
  外面: 'wàimiàn',
  旁边: 'pángbiān',
  星星: 'xīngxing',
  月亮: 'yuèliang',
};

// Split a concatenated tone-marked Pinyin word (e.g. "xǐhuan", "shāngdiàn") into syllables
const PINYIN_SYLLABLE_RE =
  /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:[aāáǎàeēéěèoōóǒòuūúǔùüǖǘǚǜiīíǐì]+(?:ng|n|r)?)/gi;

function splitSyllables(py: string): string[] {
  const cleaned = py.replace(/[’']/g, ' ').trim();
  if (!cleaned) return [];
  const out: string[] = [];
  for (const part of cleaned.split(/\s+/)) {
    const matches = part.match(PINYIN_SYLLABLE_RE);
    if (matches) out.push(...matches);
  }
  return out;
}

const { wordMap, charMap, maxWordLen } = (() => {
  const wMap = new Map<string, string>();
  const cMap = new Map<string, string>();
  let maxLen = 1;

  for (const [k, v] of Object.entries(EXTRA_WORD_PINYIN)) {
    wMap.set(k, v);
    if (k.length > maxLen) maxLen = k.length;
  }

  for (const w of HSK30_WORDS) {
    if (!wMap.has(w.hanzi)) {
      wMap.set(w.hanzi, w.pinyin);
      if (w.hanzi.length > maxLen) maxLen = w.hanzi.length;
    }
    if (w.hanzi.length === 1 && !cMap.has(w.hanzi)) {
      cMap.set(w.hanzi, w.pinyin);
    }
  }

  // Extract single-char syllables for HSK chars that only appeared in compound words
  for (const w of HSK30_WORDS) {
    if (w.hanzi.length <= 1) continue;
    const chars = Array.from(w.hanzi);
    if (!chars.every((c) => /[\u4e00-\u9fff]/.test(c))) continue;
    const syls = splitSyllables(w.pinyin);
    if (syls.length === chars.length) {
      chars.forEach((ch, idx) => {
        if (!cMap.has(ch)) cMap.set(ch, syls[idx]);
      });
    }
  }

  for (const [ch, py] of Object.entries(EXTRA_CHAR_PINYIN)) {
    cMap.set(ch, py);
  }

  return { wordMap: wMap, charMap: cMap, maxWordLen: Math.min(maxLen, 6) };
})();

/** Convert any Chinese phrase/sentence (preserving ___ blanks & numbers) into tone-marked Pinyin */
export function zhToPinyin(input: string): string {
  if (!input || !/[\u4e00-\u9fff]/.test(input)) return '';
  const chars = Array.from(input);
  const tokens: string[] = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];

    // Preserve blanks ___
    if (ch === '_') {
      let j = i;
      while (j < chars.length && chars[j] === '_') j++;
      tokens.push('___');
      i = j;
      continue;
    }

    // Preserve ASCII numbers / letters
    if (/[0-9A-Za-z:%./-]/.test(ch)) {
      let j = i;
      while (j < chars.length && /[0-9A-Za-z:%./-]/.test(chars[j])) j++;
      tokens.push(chars.slice(i, j).join(''));
      i = j;
      continue;
    }

    // Punctuation mapping
    if ('，、'.includes(ch)) {
      if (tokens.length > 0) tokens[tokens.length - 1] += ',';
      i++;
      continue;
    }
    if (ch === '。') {
      if (tokens.length > 0) tokens[tokens.length - 1] += '.';
      i++;
      continue;
    }
    if (ch === '？') {
      if (tokens.length > 0) tokens[tokens.length - 1] += '?';
      i++;
      continue;
    }
    if (ch === '！') {
      if (tokens.length > 0) tokens[tokens.length - 1] += '!';
      i++;
      continue;
    }
    if (ch === '：') {
      if (tokens.length > 0) tokens[tokens.length - 1] += ':';
      i++;
      continue;
    }
    if ('“”「」()（） '.includes(ch)) {
      i++;
      continue;
    }

    if (/[\u4e00-\u9fff]/.test(ch)) {
      let matched = false;
      const tryMax = Math.min(maxWordLen, chars.length - i);
      for (let len = tryMax; len >= 2; len--) {
        const slice = chars.slice(i, i + len).join('');
        const hit = wordMap.get(slice);
        if (hit) {
          tokens.push(hit);
          i += len;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const single = charMap.get(ch) || wordMap.get(ch) || ch;
        tokens.push(single);
        i++;
      }
      continue;
    }

    i++;
  }

  return tokens.join(' ').trim();
}

export interface ParsedOption {
  /** Primary Chinese text (if option contains Chinese) */
  zh: string | null;
  /** Vietnamese translation or gloss (if present) */
  vi: string | null;
  /** Optional tone-marked Pinyin computed for zh */
  py: string | null;
  /** True if this is a True/False option like "Đúng (对)" or "Sai (错)" */
  isTf: boolean;
}

/** Parse bilingual options like "三口人 (3 người)", "Đúng (对)", "学校 (Trường học)", or pure Chinese/Vietnamese */
export function parseBilingualOption(opt: string): ParsedOption {
  const hasZh = (s: string) => /[\u4e00-\u9fff]/.test(s);
  const parenMatch = opt.match(/^(.+?)\s*\(([^()]+)\)\s*$/);

  if (parenMatch) {
    const left = parenMatch[1].trim();
    const right = parenMatch[2].trim();
    // Case 1: "三口人 (3 người)" / "认 (nhận)"
    if (hasZh(left) && !hasZh(right)) {
      return { zh: left, vi: right, py: zhToPinyin(left), isTf: false };
    }
    // Case 2: "Đúng (对)" / "Sai (错)"
    if (!hasZh(left) && hasZh(right)) {
      return { zh: right, vi: left, py: zhToPinyin(right), isTf: true };
    }
  }

  if (hasZh(opt)) {
    return { zh: opt, vi: null, py: zhToPinyin(opt), isTf: false };
  }

  return { zh: null, vi: opt, py: null, isTf: false };
}

/**
 * Strip quoted Vietnamese translation from exercise prompts when user disables Vietnamese hints.
 * e.g. 'Sắp xếp thành câu: "Anh ấy là bạn học tốt của tôi."' -> 'Sắp xếp thành câu:'
 */
export function hidePromptTranslation(prompt: string): string {
  const stripped = prompt
    .replace(/:\s*["“][^"”]+["”]\s*\.?$/, '')
    .replace(/\s*\([^()]*\)\s*$/, '')
    .trim();
  return stripped || 'Chọn đáp án đúng';
}
