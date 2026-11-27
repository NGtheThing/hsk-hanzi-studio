export interface PinyinUnit {
  symbol: string;
  group: string;
  speakChar: string;
  readAs: string;
  tip: string;
  /** Optional 4-tone displays & spoken Hanzi samples */
  tones?: { py: string; zh: string }[];
}

export const INITIALS: PinyinUnit[] = [
  // Âm hai môi & môi răng
  { symbol: 'b', group: 'Âm môi', speakChar: '玻', readAs: 'pô (không bật hơi)', tip: 'Khép nhẹ hai môi, bật nhẹ giống "p" tiếng Việt nhưng không thổi hơi.' },
  { symbol: 'p', group: 'Âm môi', speakChar: '坡', readAs: 'phô (bật hơi mạnh)', tip: 'Khép chặt môi rồi đẩy mạnh luồng hơi ra (đặt tờ giấy trước miệng sẽ bay!).' },
  { symbol: 'm', group: 'Âm môi', speakChar: '摸', readAs: 'mô', tip: 'Giống hệt chữ "m" tiếng Việt.' },
  { symbol: 'f', group: 'Âm môi', speakChar: '佛', readAs: 'phô', tip: 'Răng trên chạm môi dưới, giống "ph" tiếng Việt.' },
  // Âm đầu lưỡi giữa
  { symbol: 'd', group: 'Đầu lưỡi giữa', speakChar: '得', readAs: 'tơ (không bật hơi)', tip: 'Đọc giống "t" tiếng Việt, hoàn toàn không bật hơi.' },
  { symbol: 't', group: 'Đầu lưỡi giữa', speakChar: '特', readAs: 'thơ (bật hơi mạnh)', tip: 'Giống "th" tiếng Việt nhưng đẩy luồng hơi mạnh hơn.' },
  { symbol: 'n', group: 'Đầu lưỡi giữa', speakChar: '讷', readAs: 'nơ', tip: 'Giống "n" tiếng Việt, đẩy âm qua mũi.' },
  { symbol: 'l', group: 'Đầu lưỡi giữa', speakChar: '勒', readAs: 'lơ', tip: 'Giống "l" tiếng Việt, phân biệt rõ với "n".' },
  // Âm cuống lưỡi
  { symbol: 'g', group: 'Cuống lưỡi', speakChar: '哥', readAs: 'cơ (không bật hơi)', tip: 'Giống "c/k" tiếng Việt, không bật hơi.' },
  { symbol: 'k', group: 'Cuống lưỡi', speakChar: '科', readAs: 'khơ (bật hơi mạnh)', tip: 'Đẩy luồng hơi mạnh từ cuống họng, mạnh hơn "kh" tiếng Việt.' },
  { symbol: 'h', group: 'Cuống lưỡi', speakChar: '喝', readAs: 'hơ / khơ nhẹ', tip: 'Giữa "h" và "kh" tiếng Việt, hơi ma sát nhẹ ở cuống họng.' },
  // Âm mặt lưỡi
  { symbol: 'j', group: 'Mặt lưỡi', speakChar: '鸡', readAs: 'chi (mặt lưỡi)', tip: 'Môi kéo ngang như mỉm cười, mặt lưỡi ép lên vòm miệng, giống "ch" nhẹ không bật hơi.' },
  { symbol: 'q', group: 'Mặt lưỡi', speakChar: '七', readAs: 'chi (bật hơi mạnh)', tip: 'Khẩu hình giống "j" nhưng bật mạnh luồng hơi ra qua kẽ răng.' },
  { symbol: 'x', group: 'Mặt lưỡi', speakChar: '西', readAs: 'xi (kéo khóe môi)', tip: 'Giống "x" tiếng Việt nhưng môi hơi kéo sang hai bên, âm nghe thanh và sắc.' },
  // Âm uốn lưỡi (đầu lưỡi sau)
  { symbol: 'zh', group: 'Uốn lưỡi', speakChar: '知', readAs: 'trư (uốn lưỡi)', tip: 'Cuộn đầu lưỡi chạm vòm miệng trên, đọc như "tr" không bật hơi.' },
  { symbol: 'ch', group: 'Uốn lưỡi', speakChar: '吃', readAs: 'trư (uốn lưỡi, bật hơi)', tip: 'Cuộn lưỡi như "zh" nhưng bật hơi thật mạnh ra ngoài.' },
  { symbol: 'sh', group: 'Uốn lưỡi', speakChar: '师', readAs: 'sư (uốn lưỡi)', tip: 'Cuộn lưỡi đọc như "s" nặng tiếng Việt (sông, sách).' },
  { symbol: 'r', group: 'Uốn lưỡi', speakChar: '日', readAs: 'rư (uốn lưỡi, không rung)', tip: 'Cuộn lưỡi giống "sh" nhưng rung thanh quản nhẹ, không rung đầu lưỡi.' },
  // Âm phẳng lưỡi (đầu lưỡi trước)
  { symbol: 'z', group: 'Phẳng lưỡi', speakChar: '资', readAs: 'chư / tư (thẳng lưỡi)', tip: 'Đầu lưỡi thẳng chạm mặt sau răng cửa trên, âm sắc gọn, không bật hơi.' },
  { symbol: 'c', group: 'Phẳng lưỡi', speakChar: '次', readAs: 'chư / xư (bật hơi)', tip: 'Khẩu hình thẳng lưỡi như "z" nhưng bật mạnh hơi ra (nghe gần "ts").' },
  { symbol: 's', group: 'Phẳng lưỡi', speakChar: '思', readAs: 'xư (thẳng lưỡi)', tip: 'Đầu lưỡi thẳng sau răng, xì nhẹ hơi như "x" tiếng Việt.' },
  // Bán nguyên âm
  { symbol: 'y', group: 'Bán nguyên âm', speakChar: '衣', readAs: 'i / d', tip: 'Dùng mở đầu cho vận mẫu bắt đầu bằng "i" hoặc "ü" (yi, ya, yu...).' },
  { symbol: 'w', group: 'Bán nguyên âm', speakChar: '屋', readAs: 'u / qu', tip: 'Tròn môi giống "u", dùng mở đầu vận mẫu "u" (wu, wa, wo, wei...).' },
];

export const FINALS: PinyinUnit[] = [
  // 6 Vận mẫu đơn
  {
    symbol: 'a', group: 'Vận mẫu đơn', speakChar: '啊', readAs: 'a',
    tip: 'Há miệng rộng tự nhiên giống "a" tiếng Việt.',
    tones: [{ py: 'ā', zh: '啊' }, { py: 'á', zh: '嗄' }, { py: 'ǎ', zh: '阿' }, { py: 'à', zh: '啊' }],
  },
  {
    symbol: 'o', group: 'Vận mẫu đơn', speakChar: '喔', readAs: 'ô (hơi uô)',
    tip: 'Tròn môi, khi đi sau b/p/m/f nghe gần như "uô" (bo → puô, wo → uô).',
    tones: [{ py: 'ō', zh: '喔' }, { py: 'ó', zh: '哦' }, { py: 'ǒ', zh: '嚄' }, { py: 'ò', zh: '哦' }],
  },
  {
    symbol: 'e', group: 'Vận mẫu đơn', speakChar: '鹅', readAs: 'ơ (hơi ưa)',
    tip: 'Môi không tròn, lưỡi lùi nhẹ, âm giống giữa "ơ" và "ưa" tiếng Việt.',
    tones: [{ py: 'ē', zh: '阿' }, { py: 'é', zh: '鹅' }, { py: 'ě', zh: '恶' }, { py: 'è', zh: '饿' }],
  },
  {
    symbol: 'i', group: 'Vận mẫu đơn', speakChar: '衣', readAs: 'i (hoặc ư sau z/c/s/zh/ch/sh/r)',
    tip: 'Kéo khóe môi như cười; lưu ý sau z/c/s và zh/ch/sh/r đọc là "ư"!',
    tones: [{ py: 'yī', zh: '一' }, { py: 'yí', zh: '移' }, { py: 'yǐ', zh: '椅' }, { py: 'yì', zh: '亿' }],
  },
  {
    symbol: 'u', group: 'Vận mẫu đơn', speakChar: '屋', readAs: 'u',
    tip: 'Chu tròn môi thật gọn như "u" tiếng Việt.',
    tones: [{ py: 'wū', zh: '屋' }, { py: 'wú', zh: '无' }, { py: 'wǔ', zh: '五' }, { py: 'wù', zh: '雾' }],
  },
  {
    symbol: 'ü', group: 'Vận mẫu đơn', speakChar: '鱼', readAs: 'uy (tròn môi đọc i)',
    tip: 'Chu môi tròn như phát âm "u" nhưng giữ nguyên môi rồi đọc "i"! Sau j/q/x/y bỏ 2 chấm thành u.',
    tones: [{ py: 'yū', zh: '淤' }, { py: 'yú', zh: '鱼' }, { py: 'yǔ', zh: '雨' }, { py: 'yù', zh: '玉' }],
  },
  // 9 Vận mẫu kép
  {
    symbol: 'ai', group: 'Vận mẫu kép', speakChar: '爱', readAs: 'ai',
    tip: 'Chuyển mượt từ "a" sang "i" (kāi, bái, ài).',
    tones: [{ py: 'āi', zh: '哀' }, { py: 'ái', zh: '白' }, { py: 'ǎi', zh: '矮' }, { py: 'ài', zh: '爱' }],
  },
  {
    symbol: 'ei', group: 'Vận mẫu kép', speakChar: '杯', readAs: 'ây',
    tip: 'Đọc giống "ây" tiếng Việt (bēi, měi, hēi).',
    tones: [{ py: 'bēi', zh: '杯' }, { py: 'péi', zh: '陪' }, { py: 'běi', zh: '北' }, { py: 'bèi', zh: '被' }],
  },
  {
    symbol: 'ui', group: 'Vận mẫu kép', speakChar: '水', readAs: 'uây',
    tip: 'Viết tắt của uei → đọc là "uây" (shuǐ = suẩy, duì = tuây).',
    tones: [{ py: 'zhuī', zh: '追' }, { py: 'huí', zh: '回' }, { py: 'shuǐ', zh: '水' }, { py: 'duì', zh: '对' }],
  },
  {
    symbol: 'ao', group: 'Vận mẫu kép', speakChar: '高', readAs: 'ao',
    tip: 'Mở rộng "a" rồi tròn môi về "o/u" (hǎo, gāo, māo).',
    tones: [{ py: 'gāo', zh: '高' }, { py: 'máo', zh: '毛' }, { py: 'hǎo', zh: '好' }, { py: 'dào', zh: '到' }],
  },
  {
    symbol: 'ou', group: 'Vận mẫu kép', speakChar: '口', readAs: 'âu',
    tip: 'Giống "âu" tiếng Việt nhưng tròn môi rõ hơn (kǒu, dōu, zǒu).',
    tones: [{ py: 'dōu', zh: '都' }, { py: 'tóu', zh: '头' }, { py: 'kǒu', zh: '口' }, { py: 'hòu', zh: '后' }],
  },
  {
    symbol: 'iu', group: 'Vận mẫu kép', speakChar: '牛', readAs: 'iêu',
    tip: 'Viết tắt của iou → đọc "iêu" (liù = liêu, niú = niếu, jiǔ = chiểu).',
    tones: [{ py: 'qiū', zh: '秋' }, { py: 'niú', zh: '牛' }, { py: 'jiǔ', zh: '九' }, { py: 'liù', zh: '六' }],
  },
  {
    symbol: 'ie', group: 'Vận mẫu kép', speakChar: '写', readAs: 'iê',
    tip: 'Đọc mượt "iê" (xiě = xiể, jiě = chiể, yě = dể).',
    tones: [{ py: 'xiē', zh: '些' }, { py: 'xié', zh: '鞋' }, { py: 'xiě', zh: '写' }, { py: 'yè', zh: '夜' }],
  },
  {
    symbol: 'üe', group: 'Vận mẫu kép', speakChar: '月', readAs: 'uyê',
    tip: 'Đọc tròn môi "uy" chuyển sang "ê" (yuè = duyê, xuě = xuyể, xué = xuyết).',
    tones: [{ py: 'yuē', zh: '约' }, { py: 'xué', zh: '学' }, { py: 'xuě', zh: '雪' }, { py: 'yuè', zh: '月' }],
  },
  {
    symbol: 'er', group: 'Vận mẫu kép', speakChar: '儿', readAs: 'ơr (uốn lưỡi)',
    tip: 'Đọc "ơ" đồng thời cuộn nhẹ đầu lưỡi lên (ér, èr, ěr).',
    tones: [{ py: 'ēr', zh: '儿' }, { py: 'ér', zh: '儿' }, { py: 'ěr', zh: '耳' }, { py: 'èr', zh: '二' }],
  },
  // 5 Vận mẫu mũi trước (-n)
  {
    symbol: 'an', group: 'Mũi trước (-n)', speakChar: '山', readAs: 'an',
    tip: 'Kết thúc bằng đầu lưỡi chạm lợi trên (sān, shān, kàn).',
    tones: [{ py: 'shān', zh: '山' }, { py: 'nán', zh: '南' }, { py: 'wǎn', zh: '晚' }, { py: 'kàn', zh: '看' }],
  },
  {
    symbol: 'en', group: 'Mũi trước (-n)', speakChar: '人', readAs: 'ân',
    tip: 'Đọc giống "ân" tiếng Việt (rén, hěn, mén).',
    tones: [{ py: 'shēn', zh: '深' }, { py: 'rén', zh: '人' }, { py: 'hěn', zh: '很' }, { py: 'wèn', zh: '问' }],
  },
  {
    symbol: 'in', group: 'Mũi trước (-n)', speakChar: '心', readAs: 'in',
    tip: 'Đọc gọn "in" (xīn, jīn, xìn, lín).',
    tones: [{ py: 'xīn', zh: '心' }, { py: 'lín', zh: '林' }, { py: 'jǐn', zh: '紧' }, { py: 'jìn', zh: '近' }],
  },
  {
    symbol: 'un', group: 'Mũi trước (-n)', speakChar: '春', readAs: 'uân',
    tip: 'Viết tắt của uen → đọc "uân" (chūn = truân, yún = duýn khi là ün!).',
    tones: [{ py: 'chūn', zh: '春' }, { py: 'cūn', zh: '村' }, { py: 'zhǔn', zh: '准' }, { py: 'lùn', zh: '论' }],
  },
  {
    symbol: 'ün', group: 'Mũi trước (-n)', speakChar: '云', readAs: 'uyn',
    tip: 'Tròn môi đọc "uyn" (yún = duýn, jūn = chuyn, qún = khuýn).',
    tones: [{ py: 'jūn', zh: '军' }, { py: 'yún', zh: '云' }, { py: 'yǔn', zh: '允' }, { py: 'yùn', zh: '运' }],
  },
  // 4 Vận mẫu mũi sau (-ng)
  {
    symbol: 'ang', group: 'Mũi sau (-ng)', speakChar: '长', readAs: 'ang (vang họng)',
    tip: 'Mở khoang miệng sâu, kết thúc bằng âm mũi "-ng" vang ở cuống họng.',
    tones: [{ py: 'fāng', zh: '方' }, { py: 'cháng', zh: '常' }, { py: 'xiǎng', zh: '想' }, { py: 'shàng', zh: '上' }],
  },
  {
    symbol: 'eng', group: 'Mũi sau (-ng)', speakChar: '风', readAs: 'âng (vang mũi)',
    tip: 'Đọc "âng" nhưng ngân sâu về cuống họng (fēng, lěng, dēng).',
    tones: [{ py: 'fēng', zh: '风' }, { py: 'chéng', zh: '成' }, { py: 'lěng', zh: '冷' }, { py: 'gèng', zh: '更' }],
  },
  {
    symbol: 'ing', group: 'Mũi sau (-ng)', speakChar: '明', readAs: 'inh / iêng',
    tip: 'Đọc như "inh" tiếng Việt có độ vang mũi sau (míng, tīng, qíng).',
    tones: [{ py: 'tīng', zh: '听' }, { py: 'míng', zh: '明' }, { py: 'qǐng', zh: '请' }, { py: 'dìng', zh: '定' }],
  },
  {
    symbol: 'ong', group: 'Mũi sau (-ng)', speakChar: '东', readAs: 'ung (tròn môi)',
    tip: 'Đọc giống "ung" tiếng Việt nhưng hơi pha "ông" (dōng, zhōng, hóng).',
    tones: [{ py: 'dōng', zh: '东' }, { py: 'hóng', zh: '红' }, { py: 'dǒng', zh: '懂' }, { py: 'dòng', zh: '动' }],
  },
];

export const WHOLE_SYLLABLES: PinyinUnit[] = [
  { symbol: 'zhi', group: 'Đọc liền (uốn lưỡi)', speakChar: '知', readAs: 'trư', tip: 'Không đánh vần "zh + i", đọc thẳng thành 1 âm uốn lưỡi "trư".' },
  { symbol: 'chi', group: 'Đọc liền (uốn lưỡi)', speakChar: '吃', readAs: 'trư (bật hơi)', tip: 'Uốn lưỡi và bật mạnh luồng hơi (吃 chī = ăn).' },
  { symbol: 'shi', group: 'Đọc liền (uốn lưỡi)', speakChar: '师', readAs: 'sư', tip: 'Uốn lưỡi như "sư" (是 shì, 师 shī, 十 shí).' },
  { symbol: 'ri', group: 'Đọc liền (uốn lưỡi)', speakChar: '日', readAs: 'rư', tip: 'Uốn lưỡi nhẹ (日 rì = ngày/mặt trời).' },
  { symbol: 'zi', group: 'Đọc liền (phẳng lưỡi)', speakChar: '字', readAs: 'chư / tư', tip: 'Thẳng lưỡi sau răng (字 zì = chữ, 子 zi).' },
  { symbol: 'ci', group: 'Đọc liền (phẳng lưỡi)', speakChar: '次', readAs: 'xư (bật hơi)', tip: 'Thẳng lưỡi bật hơi sắc gọn (次 cì = lần).' },
  { symbol: 'si', group: 'Đọc liền (phẳng lưỡi)', speakChar: '四', readAs: 'xư', tip: 'Thẳng lưỡi xì nhẹ (四 sì = bốn, 思 sī = nghĩ).' },
  { symbol: 'yi', group: 'Đọc liền (y/w)', speakChar: '一', readAs: 'i', tip: 'Cách viết chuẩn của vận mẫu "i" đứng độc lập.' },
  { symbol: 'wu', group: 'Đọc liền (y/w)', speakChar: '五', readAs: 'u', tip: 'Cách viết chuẩn của vận mẫu "u" đứng độc lập.' },
  { symbol: 'yu', group: 'Đọc liền (y/w)', speakChar: '鱼', readAs: 'uy', tip: 'Là "ü" khi đứng một mình (bỏ 2 dấu chấm!).' },
  { symbol: 'ye', group: 'Đọc liền (y/w)', speakChar: '夜', readAs: 'iê', tip: 'Âm "ie" đứng độc lập (也 yě, 爷 yé, 夜 yè).' },
  { symbol: 'yue', group: 'Đọc liền (y/w)', speakChar: '月', readAs: 'uyê', tip: 'Âm "üe" đứng độc lập (月 yuè, 越 yuè).' },
  { symbol: 'yuan', group: 'Đọc liền (y/w)', speakChar: '园', readAs: 'uyên', tip: 'Tròn môi "uyên" (远 yuǎn, 园 yuán, 员 yuán).' },
  { symbol: 'yin', group: 'Đọc liền (y/w)', speakChar: '因', readAs: 'in', tip: 'Âm "in" đứng độc lập (因 yīn, 音 yīn).' },
  { symbol: 'yun', group: 'Đọc liền (y/w)', speakChar: '云', readAs: 'uyn', tip: 'Âm "ün" đứng độc lập (云 yún, 运 yùn).' },
  { symbol: 'ying', group: 'Đọc liền (y/w)', speakChar: '应', readAs: 'inh', tip: 'Âm "ing" đứng độc lập (应 yīng, 影 yǐng).' },
];

export interface CompoundDrillWord {
  zh: string;
  py: string;
  vi: string;
  ruleNote?: string;
  distractors: string[];
}

export interface CompoundDrillSet {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  tip: string;
  words: CompoundDrillWord[];
}

export const COMPOUND_DRILLS: CompoundDrillSet[] = [
  {
    id: 'pair-t1-mix',
    title: 'Bài 1: Ghép Thanh 1 với 4 thanh điệu',
    subtitle: 'Khởi động độ cao chuẩn của Thanh 1 (55) khi nối sang các thanh khác',
    badge: 'Cơ bản',
    tip: 'Giữ âm đầu thật cao và phẳng đều, đừng để tụt giọng trước khi sang âm tiết thứ hai!',
    words: [
      { zh: '今天', py: 'jīntiān', vi: 'hôm nay', distractors: ['jìntiān', 'jīntián', 'jǐntiān'] },
      { zh: '中国', py: 'Zhōngguó', vi: 'Trung Quốc', distractors: ['Zhòngguó', 'Zhōngguǒ', 'Zōngguó'] },
      { zh: '天气', py: 'tiānqì', vi: 'thời tiết', distractors: ['tiánqì', 'tiānqī', 'diānqì'] },
      { zh: '西瓜', py: 'xīguā', vi: 'dưa hấu', distractors: ['xìguā', 'xīguǎ', 'sīguā'] },
      { zh: '飞机', py: 'fēijī', vi: 'máy bay', distractors: ['féijī', 'fēijì', 'huījī'] },
      { zh: '高兴', py: 'gāoxìng', vi: 'vui vẻ', distractors: ['gǎoxìng', 'kāoxìng', 'gāoxīng'] },
    ],
  },
  {
    id: 'pair-t3-sandhi',
    title: 'Bài 2: Biến điệu Thanh 3 + Thanh 3 (3+3 → 2+3)',
    subtitle: 'Quy tắc biến điệu quan trọng nhất khi nói tiếng Trung tự nhiên',
    badge: 'Rất hay gặp',
    tip: 'Khi hai chữ Thanh 3 đi liền nhau, chữ ĐẦU TIÊN đọc thành Thanh 2 (đi lên)! Ví dụ: 你好 (nǐ hǎo) đọc là "ní hǎo".',
    words: [
      { zh: '你好', py: 'nǐ hǎo', vi: 'xin chào', ruleNote: 'Đọc thực tế: ní hǎo', distractors: ['nì hǎo', 'nǐ hào', 'lǐ hǎo'] },
      { zh: '可以', py: 'kěyǐ', vi: 'có thể', ruleNote: 'Đọc thực tế: kéyǐ', distractors: ['kèyǐ', 'gěyǐ', 'kěyì'] },
      { zh: '水果', py: 'shuǐguǒ', vi: 'hoa quả', ruleNote: 'Đọc thực tế: shuíguǒ', distractors: ['shuìguǒ', 'suǐguǒ', 'shuǐguò'] },
      { zh: '手表', py: 'shǒubiǎo', vi: 'đồng hồ đeo tay', ruleNote: 'Đọc thực tế: shóubiǎo', distractors: ['shòubiǎo', 'sǒubiǎo', 'shǒubiào'] },
      { zh: '洗脸', py: 'xǐliǎn', vi: 'rửa mặt', ruleNote: 'Đọc thực tế: xíliǎn', distractors: ['xìliǎn', 'xǐliàn', 'qǐliǎn'] },
      { zh: '雨水', py: 'yǔshuǐ', vi: 'nước mưa', ruleNote: 'Đọc thực tế: yúshuǐ', distractors: ['yùshuǐ', 'yǔshuì', 'wǔshuǐ'] },
    ],
  },
  {
    id: 'pair-aspirated',
    title: 'Bài 3: Cặp âm Bật hơi vs Không bật hơi (b/p, d/t, g/k)',
    subtitle: 'Luyện rõ luồng hơi để không bị nhầm nghĩa khi giao tiếp',
    badge: 'Phân biệt âm',
    tip: 'b / d / g hoàn toàn KHÔNG bật hơi; p / t / k bật mạnh hơi ra (giống thổi tắt ngọn nến!).',
    words: [
      { zh: '爸爸', py: 'bàba', vi: 'bố, ba', distractors: ['pàpa', 'bǎba', 'dàda'] },
      { zh: '跑步', py: 'pǎobù', vi: 'chạy bộ', distractors: ['bǎobù', 'pàobù', 'pǎopù'] },
      { zh: '苹果', py: 'píngguǒ', vi: 'quả táo', distractors: ['bíngguǒ', 'píngkuǒ', 'pīngguǒ'] },
      { zh: '大米', py: 'dàmǐ', vi: 'gạo', distractors: ['tàmǐ', 'dǎmǐ', 'dàmì'] },
      { zh: '太阳', py: 'tàiyáng', vi: 'mặt trời', distractors: ['dàiyáng', 'tàiyǎng', 'tāiyáng'] },
      { zh: '开学', py: 'kāixué', vi: 'khai giảng', distractors: ['gāixué', 'kàixué', 'kāixuě'] },
    ],
  },
  {
    id: 'pair-jqx',
    title: 'Bài 4: Nhóm âm mặt lưỡi (j / q / x) & quy tắc ü',
    subtitle: 'Làm chủ ba phụ âm hay nhầm nhất của người Việt',
    badge: 'Dễ nhầm',
    tip: 'j không bật hơi, q bật hơi mạnh, x xì nhẹ kéo khóe môi. Khi đi với u (ju/qu/xu), luôn đọc tròn môi "uy"!',
    words: [
      { zh: '鸡蛋', py: 'jīdàn', vi: 'trứng gà', distractors: ['qīdàn', 'xīdàn', 'jìdàn'] },
      { zh: '汽车', py: 'qìchē', vi: 'ô tô', distractors: ['jìchē', 'qīchē', 'qìcē'] },
      { zh: '学习', py: 'xuéxí', vi: 'học tập', distractors: ['juéxí', 'xuěxí', 'xuéxī'] },
      { zh: '香蕉', py: 'xiāngjiāo', vi: 'quả chuối', distractors: ['qiāngjiāo', 'xiāngqiāo', 'xiǎngjiāo'] },
      { zh: '下去', py: 'xiàqù', vi: 'đi xuống', distractors: ['xiàjù', 'xiàxù', 'qiàqù'] },
      { zh: '橘子', py: 'júzi', vi: 'quả quýt', distractors: ['qúzi', 'xúzi', 'jùzi'] },
    ],
  },
  {
    id: 'pair-retroflex',
    title: 'Bài 5: Uốn lưỡi (zh/ch/sh) vs Phẳng lưỡi (z/c/s)',
    subtitle: 'Luyện chuyển lưỡi linh hoạt ngay trong cùng một từ ghép',
    badge: 'Trọng tâm',
    tip: 'Có chữ "h" (zh, ch, sh) → cuộn đầu lưỡi lên vòm miệng; không có "h" (z, c, s) → giữ đầu lưỡi thẳng sau răng!',
    words: [
      { zh: '知道', py: 'zhīdào', vi: 'biết', distractors: ['zīdào', 'chīdào', 'zhìdào'] },
      { zh: '自己', py: 'zìjǐ', vi: 'bản thân', distractors: ['zhìjǐ', 'cìjǐ', 'zǐjǐ'] },
      { zh: '吃饭', py: 'chīfàn', vi: 'ăn cơm', distractors: ['cīfàn', 'zhīfàn', 'chìfàn'] },
      { zh: '早上', py: 'zǎoshang', vi: 'buổi sáng', distractors: ['zhǎoshang', 'cǎoshang', 'zàoshang'] },
      { zh: '老师', py: 'lǎoshī', vi: 'giáo viên', distractors: ['lǎosī', 'nǎoshī', 'làoshī'] },
      { zh: '四季', py: 'sìjì', vi: 'bốn mùa', distractors: ['shìjì', 'cìjì', 'sīqì'] },
    ],
  },
  {
    id: 'pair-nasals',
    title: 'Bài 6: Vần mũi trước (-n) vs mũi sau (-ng)',
    subtitle: 'Nghe và phát âm rõ sự khác biệt giữa an/ang, en/eng, in/ing',
    badge: 'Chính xác',
    tip: 'Âm -n gọn, đầu lưỡi chạm lợi trên; âm -ng mở họng sâu và ngân vang trong khoang mũi!',
    words: [
      { zh: '认真', py: 'rènzhēn', vi: 'chăm chỉ', distractors: ['rèngzhēng', 'rènzēn', 'rénzhēn'] },
      { zh: '房间', py: 'fángjiān', vi: 'căn phòng', distractors: ['fánjiān', 'fángjiāng', 'fǎngjiān'] },
      { zh: '新书', py: 'xīnshū', vi: 'sách mới', distractors: ['xīngshū', 'xīnsū', 'xìnshū'] },
      { zh: '明天', py: 'míngtiān', vi: 'ngày mai', distractors: ['míntiān', 'míngdiān', 'mǐngtiān'] },
      { zh: '上午', py: 'shàngwǔ', vi: 'buổi sáng', distractors: ['shànwǔ', 'sàngwǔ', 'shāngwǔ'] },
      { zh: '欢迎', py: 'huānyíng', vi: 'hoan nghênh', distractors: ['huāngyín', 'huānyín', 'huǎnyíng'] },
    ],
  },
  {
    id: 'pair-neutral',
    title: 'Bài 7: Từ ghép có Thanh nhẹ (Nhịp điệu tự nhiên)',
    subtitle: 'Đọc nhẹ, ngắn âm tiết thứ hai để nói nghe tự nhiên như người bản xứ',
    badge: 'Tự nhiên',
    tip: 'Âm tiết thanh nhẹ không có dấu thanh, phát âm ngắn khoảng 1/2 độ dài âm tiết chính và thả lỏng giọng.',
    words: [
      { zh: '妈妈', py: 'māma', vi: 'mẹ', distractors: ['māmā', 'mǎma', 'màma'] },
      { zh: '桌子', py: 'zhuōzi', vi: 'cái bàn', distractors: ['zuōzi', 'zhuōzǐ', 'chuōzi'] },
      { zh: '衣服', py: 'yīfu', vi: 'quần áo', distractors: ['yìfu', 'yīfǔ', 'wūfu'] },
      { zh: '月亮', py: 'yuèliang', vi: 'mặt trăng', distractors: ['yuěliang', 'yuèliàng', 'yèliang'] },
      { zh: '明白', py: 'míngbai', vi: 'hiểu rõ', distractors: ['mínbai', 'míngbài', 'mǐngbai'] },
      { zh: '漂亮', py: 'piàoliang', vi: 'xinh đẹp', distractors: ['biàoliang', 'piāoliang', 'piàolián'] },
    ],
  },
  {
    id: 'pair-yi-bu',
    title: 'Bài 8: Biến điệu của 一 (yī) và 不 (bù)',
    subtitle: 'Quy tắc đổi thanh giúp khẩu ngữ HSK 1–3 chuẩn 100%',
    badge: 'Nâng cao',
    tip: 'Trước Thanh 4 → 一 đổi thành yí (一个 yígè), 不 đổi thành bú (不是 búshì). Trước Thanh 1/2/3 → 一 đổi thành yì (一天 yìtiān)!',
    words: [
      { zh: '一个', py: 'yí gè', vi: 'một cái', ruleNote: '一 trước thanh 4 → đọc yí', distractors: ['yì gè', 'yī gè', 'yǐ gè'] },
      { zh: '一天', py: 'yì tiān', vi: 'một ngày', ruleNote: '一 trước thanh 1 → đọc yì', distractors: ['yí tiān', 'yī tiān', 'yì diān'] },
      { zh: '一起', py: 'yìqǐ', vi: 'cùng nhau', ruleNote: '一 trước thanh 3 → đọc yì', distractors: ['yíqǐ', 'yīqǐ', 'yìjǐ'] },
      { zh: '不是', py: 'bú shì', vi: 'không phải', ruleNote: '不 trước thanh 4 → đọc bú', distractors: ['bù shì', 'pú shì', 'bú sì'] },
      { zh: '不错', py: 'búcuò', vi: 'không tệ', ruleNote: '不 trước thanh 4 → đọc bú', distractors: ['bùcuò', 'búchuò', 'púcuò'] },
      { zh: '不好', py: 'bù hǎo', vi: 'không tốt', ruleNote: '不 trước thanh 3 → giữ nguyên bù', distractors: ['bú hǎo', 'pù hǎo', 'bù hào'] },
    ],
  },
];

/** Curated full Mandarin single-syllable matrix rows (Initial -> valid syllables with representative char) */
export interface SyllableCell {
  py: string;
  chars: [string, string, string, string]; // tone 1, 2, 3, 4 representative chars
}

export const SYLLABLE_FAMILIES: { initial: string; label: string; syllables: SyllableCell[] }[] = [
  {
    initial: '∅',
    label: 'Không thanh mẫu',
    syllables: [
      { py: 'a', chars: ['啊', '嗄', '阿', '啊'] },
      { py: 'o', chars: ['喔', '哦', '嚄', '哦'] },
      { py: 'e', chars: ['阿', '鹅', '恶', '饿'] },
      { py: 'ai', chars: ['哀', '癌', '矮', '爱'] },
      { py: 'ao', chars: ['熬', '敖', '袄', '奥'] },
      { py: 'an', chars: ['安', '俺', '俺', '暗'] },
      { py: 'er', chars: ['儿', '儿', '耳', '二'] },
    ],
  },
  {
    initial: 'b / p',
    label: 'Âm môi (b, p)',
    syllables: [
      { py: 'ba', chars: ['八', '拔', '把', '爸'] },
      { py: 'bo', chars: ['波', '伯', '跛', '播'] },
      { py: 'bi', chars: ['逼', '鼻', '笔', '必'] },
      { py: 'bu', chars: ['布', '补', '补', '不'] },
      { py: 'bai', chars: ['掰', '白', '百', '拜'] },
      { py: 'bei', chars: ['杯', '北', '北', '被'] },
      { py: 'bao', chars: ['包', '薄', '宝', '报'] },
      { py: 'ban', chars: ['班', '板', '板', '半'] },
      { py: 'ben', chars: ['奔', '本', '本', '笨'] },
      { py: 'pa', chars: ['趴', '爬', '怕', '怕'] },
      { py: 'pi', chars: ['批', '皮', '匹', '屁'] },
      { py: 'pao', chars: ['抛', '袍', '跑', '泡'] },
      { py: 'ping', chars: ['乒', '平', '品', '苹'] },
    ],
  },
  {
    initial: 'm / f',
    label: 'Âm môi (m, f)',
    syllables: [
      { py: 'ma', chars: ['妈', '麻', '马', '骂'] },
      { py: 'me', chars: ['么', '么', '么', '么'] },
      { py: 'mi', chars: ['眯', '迷', '米', '密'] },
      { py: 'mu', chars: ['木', '模', '母', '目'] },
      { py: 'mai', chars: ['埋', '埋', '买', '卖'] },
      { py: 'mei', chars: ['妹', '梅', '每', '妹'] },
      { py: 'mao', chars: ['猫', '毛', '卯', '帽'] },
      { py: 'men', chars: ['闷', '门', '们', '闷'] },
      { py: 'ming', chars: ['名', '明', '茗', '命'] },
      { py: 'fa', chars: ['发', '乏', '法', '发'] },
      { py: 'fei', chars: ['飞', '肥', '匪', '肺'] },
      { py: 'fan', chars: ['翻', '烦', '反', '饭'] },
      { py: 'feng', chars: ['风', '逢', '讽', '凤'] },
    ],
  },
  {
    initial: 'd / t',
    label: 'Đầu lưỡi (d, t)',
    syllables: [
      { py: 'da', chars: ['搭', '答', '打', '大'] },
      { py: 'de', chars: ['得', '德', '得', '得'] },
      { py: 'di', chars: ['低', '敌', '底', '地'] },
      { py: 'du', chars: ['都', '读', '堵', '度'] },
      { py: 'dao', chars: ['刀', '倒', '导', '到'] },
      { py: 'dou', chars: ['都', '斗', '斗', '豆'] },
      { py: 'dong', chars: ['东', '懂', '懂', '动'] },
      { py: 'ta', chars: ['他', '塔', '塔', '踏'] },
      { py: 'ti', chars: ['梯', '提', '体', '替'] },
      { py: 'tu', chars: ['突', '图', '土', '兔'] },
      { py: 'tai', chars: ['胎', '台', '太', '太'] },
      { py: 'tian', chars: ['天', '田', '舔', '甜'] },
      { py: 'ting', chars: ['听', '停', '挺', '听'] },
    ],
  },
  {
    initial: 'n / l',
    label: 'Đầu lưỡi (n, l)',
    syllables: [
      { py: 'na', chars: ['那', '拿', '哪', '那'] },
      { py: 'ni', chars: ['妮', '泥', '你', '逆'] },
      { py: 'nü', chars: ['女', '女', '女', '女'] },
      { py: 'nan', chars: ['南', '南', '暖', '难'] },
      { py: 'nian', chars: ['粘', '年', '碾', '念'] },
      { py: 'niu', chars: ['妞', '牛', '扭', '纽'] },
      { py: 'la', chars: ['拉', '拉', '喇', '辣'] },
      { py: 'le', chars: ['勒', '了', '了', '乐'] },
      { py: 'li', chars: ['离', '梨', '里', '立'] },
      { py: 'lu', chars: ['撸', '炉', '鲁', '路'] },
      { py: 'lü', chars: ['绿', '驴', '旅', '绿'] },
      { py: 'lai', chars: ['来', '来', '赖', '赖'] },
      { py: 'lao', chars: ['捞', '劳', '老', '涝'] },
      { py: 'leng', chars: ['冷', '棱', '冷', '愣'] },
    ],
  },
  {
    initial: 'g / k / h',
    label: 'Cuống lưỡi (g, k, h)',
    syllables: [
      { py: 'ge', chars: ['哥', '革', '葛', '个'] },
      { py: 'gu', chars: ['姑', '古', '古', '故'] },
      { py: 'gao', chars: ['高', '搞', '搞', '告'] },
      { py: 'guo', chars: ['锅', '国', '果', '过'] },
      { py: 'ka', chars: ['咖', '卡', '卡', '卡'] },
      { py: 'ke', chars: ['科', '咳', '可', '刻'] },
      { py: 'kai', chars: ['开', '凯', '凯', '开'] },
      { py: 'kan', chars: ['看', '砍', '砍', '看'] },
      { py: 'kuai', chars: ['快', '块', '快', '快'] },
      { py: 'he', chars: ['喝', '河', '荷', '贺'] },
      { py: 'hao', chars: ['蒿', '豪', '好', '号'] },
      { py: 'hua', chars: ['花', '滑', '画', '话'] },
      { py: 'hui', chars: ['灰', '回', '毁', '会'] },
      { py: 'hong', chars: ['烘', '红', '哄', '哄'] },
    ],
  },
  {
    initial: 'j / q / x',
    label: 'Mặt lưỡi (j, q, x)',
    syllables: [
      { py: 'ji', chars: ['鸡', '级', '几', '记'] },
      { py: 'jia', chars: ['家', '夹', '假', '架'] },
      { py: 'jian', chars: ['间', '简', '减', '见'] },
      { py: 'jiu', chars: ['究', '九', '九', '就'] },
      { py: 'ju', chars: ['居', '橘', '举', '具'] },
      { py: 'qi', chars: ['七', '其', '起', '气'] },
      { py: 'qian', chars: ['千', '前', '浅', '欠'] },
      { py: 'qing', chars: ['青', '晴', '请', '庆'] },
      { py: 'qu', chars: ['区', '渠', '取', '去'] },
      { py: 'xi', chars: ['西', '习', '洗', '细'] },
      { py: 'xia', chars: ['虾', '霞', '下', '夏'] },
      { py: 'xiao', chars: ['消', '小', '小', '笑'] },
      { py: 'xin', chars: ['心', '信', '新', '信'] },
      { py: 'xue', chars: ['靴', '学', '雪', '血'] },
    ],
  },
  {
    initial: 'zh / ch / sh / r',
    label: 'Uốn lưỡi (zh, ch, sh, r)',
    syllables: [
      { py: 'zhi', chars: ['知', '直', '纸', '志'] },
      { py: 'zhe', chars: ['遮', '折', '者', '这'] },
      { py: 'zhong', chars: ['中', '钟', '种', '重'] },
      { py: 'zhu', chars: ['猪', '竹', '主', '住'] },
      { py: 'chi', chars: ['吃', '池', '尺', '翅'] },
      { py: 'cha', chars: ['插', '茶', '查', '差'] },
      { py: 'chang', chars: ['昌', '长', '场', '唱'] },
      { py: 'chu', chars: ['出', '除', '楚', '处'] },
      { py: 'shi', chars: ['师', '十', '史', '是'] },
      { py: 'shan', chars: ['山', '闪', '闪', '善'] },
      { py: 'shui', chars: ['水', '谁', '水', '睡'] },
      { py: 'shu', chars: ['书', '熟', '暑', '树'] },
      { py: 'ri', chars: ['日', '日', '日', '日'] },
      { py: 'ren', chars: ['人', '人', '忍', '认'] },
    ],
  },
  {
    initial: 'z / c / s',
    label: 'Phẳng lưỡi (z, c, s)',
    syllables: [
      { py: 'zi', chars: ['资', '紫', '紫', '字'] },
      { py: 'zai', chars: ['栽', '仔', '宰', '在'] },
      { py: 'zao', chars: ['糟', '凿', '早', '造'] },
      { py: 'zou', chars: ['走', '走', '走', '奏'] },
      { py: 'zuo', chars: ['作', '昨', '左', '坐'] },
      { py: 'ci', chars: ['词', '词', '此', '次'] },
      { py: 'cai', chars: ['猜', '才', '彩', '菜'] },
      { py: 'cao', chars: ['操', '曹', '草', '草'] },
      { py: 'cong', chars: ['聪', '从', '从', '从'] },
      { py: 'si', chars: ['思', '死', '死', '四'] },
      { py: 'san', chars: ['三', '伞', '伞', '散'] },
      { py: 'sen', chars: ['森', '森', '森', '森'] },
      { py: 'song', chars: ['松', '耸', '耸', '送'] },
      { py: 'sui', chars: ['虽', '随', '岁', '岁'] },
    ],
  },
  {
    initial: 'y / w',
    label: 'Bán nguyên âm (y, w)',
    syllables: [
      { py: 'yi', chars: ['一', '移', '椅', '亿'] },
      { py: 'ya', chars: ['鸭', '牙', '哑', '呀'] },
      { py: 'ye', chars: ['耶', '爷', '也', '夜'] },
      { py: 'yang', chars: ['央', '羊', '养', '样'] },
      { py: 'you', chars: ['优', '由', '有', '右'] },
      { py: 'yu', chars: ['淤', '鱼', '雨', '玉'] },
      { py: 'yue', chars: ['约', '月', '越', '月'] },
      { py: 'yun', chars: ['晕', '云', '允', '运'] },
      { py: 'wu', chars: ['屋', '无', '五', '雾'] },
      { py: 'wa', chars: ['挖', '娃', '瓦', '袜'] },
      { py: 'wo', chars: ['窝', '我', '我', '卧'] },
      { py: 'wan', chars: ['弯', '玩', '晚', '万'] },
      { py: 'wen', chars: ['温', '文', '稳', '问'] },
      { py: 'wang', chars: ['汪', '王', '往', '望'] },
    ],
  },
];
