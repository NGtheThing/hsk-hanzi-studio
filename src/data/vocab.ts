export interface CompoundWord {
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

export const VOCAB_DATA: VocabChar[] = [
  {
    "id": 1,
    "hanzi": "一",
    "pinyin": "yī",
    "pinyinPlain": "yi",
    "tone": 1,
    "meaning": "một",
    "hanViet": "Nhất",
    "group": 1,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 1,
    "words": [
      {
        "zh": "一个",
        "py": "yí gè",
        "vi": "một cái"
      },
      {
        "zh": "一起",
        "py": "yìqǐ",
        "vi": "cùng nhau"
      }
    ],
    "example": {
      "zh": "我有一个苹果。",
      "py": "Wǒ yǒu yí gè píngguǒ.",
      "vi": "Tôi có một quả táo."
    }
  },
  {
    "id": 2,
    "hanzi": "了",
    "pinyin": "le",
    "pinyinPlain": "le",
    "tone": 0,
    "meaning": "rồi (trợ từ)",
    "hanViet": "Liễu",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 2,
    "words": [
      {
        "zh": "好了",
        "py": "hǎo le",
        "vi": "xong rồi"
      },
      {
        "zh": "下雨了",
        "py": "xià yǔ le",
        "vi": "trời mưa rồi"
      }
    ],
    "example": {
      "zh": "我吃了早饭。",
      "py": "Wǒ chī le zǎofàn.",
      "vi": "Tôi đã ăn bữa sáng rồi."
    }
  },
  {
    "id": 3,
    "hanzi": "是",
    "pinyin": "shì",
    "pinyinPlain": "shi",
    "tone": 4,
    "meaning": "là",
    "hanViet": "Thị",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 9,
    "words": [
      {
        "zh": "不是",
        "py": "bú shì",
        "vi": "không phải"
      },
      {
        "zh": "可是",
        "py": "kěshì",
        "vi": "nhưng mà"
      }
    ],
    "example": {
      "zh": "我是越南人。",
      "py": "Wǒ shì Yuènán rén.",
      "vi": "Tôi là người Việt Nam."
    }
  },
  {
    "id": 4,
    "hanzi": "我",
    "pinyin": "wǒ",
    "pinyinPlain": "wo",
    "tone": 3,
    "meaning": "tôi",
    "hanViet": "Ngã",
    "group": 1,
    "hsk": 1,
    "topic": "people",
    "strokes": 7,
    "words": [
      {
        "zh": "我们",
        "py": "wǒmen",
        "vi": "chúng tôi"
      },
      {
        "zh": "自我",
        "py": "zìwǒ",
        "vi": "bản thân"
      }
    ],
    "example": {
      "zh": "我喜欢学中文。",
      "py": "Wǒ xǐhuan xué Zhōngwén.",
      "vi": "Tôi thích học tiếng Trung."
    }
  },
  {
    "id": 5,
    "hanzi": "不",
    "pinyin": "bù",
    "pinyinPlain": "bu",
    "tone": 4,
    "meaning": "không",
    "hanViet": "Bất",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "不错",
        "py": "búcuò",
        "vi": "không tệ"
      },
      {
        "zh": "不好",
        "py": "bù hǎo",
        "vi": "không tốt"
      }
    ],
    "example": {
      "zh": "今天天气不冷。",
      "py": "Jīntiān tiānqì bù lěng.",
      "vi": "Hôm nay thời tiết không lạnh."
    }
  },
  {
    "id": 6,
    "hanzi": "在",
    "pinyin": "zài",
    "pinyinPlain": "zai",
    "tone": 4,
    "meaning": "ở, tại",
    "hanViet": "Tại",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "现在",
        "py": "xiànzài",
        "vi": "bây giờ"
      },
      {
        "zh": "正在",
        "py": "zhèngzài",
        "vi": "đang"
      }
    ],
    "example": {
      "zh": "他在家里看书。",
      "py": "Tā zài jiā lǐ kànshū.",
      "vi": "Anh ấy đang đọc sách ở nhà."
    }
  },
  {
    "id": 7,
    "hanzi": "人",
    "pinyin": "rén",
    "pinyinPlain": "ren",
    "tone": 2,
    "meaning": "người",
    "hanViet": "Nhân",
    "group": 1,
    "hsk": 1,
    "topic": "people",
    "strokes": 2,
    "words": [
      {
        "zh": "人们",
        "py": "rénmen",
        "vi": "mọi người"
      },
      {
        "zh": "家人",
        "py": "jiārén",
        "vi": "người nhà"
      }
    ],
    "example": {
      "zh": "这里有很多人。",
      "py": "Zhèlǐ yǒu hěn duō rén.",
      "vi": "Ở đây có rất nhiều người."
    }
  },
  {
    "id": 8,
    "hanzi": "们",
    "pinyin": "men",
    "pinyinPlain": "men",
    "tone": 0,
    "meaning": "hậu tố số nhiều",
    "hanViet": "Môn",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "他们",
        "py": "tāmen",
        "vi": "họ, các anh ấy"
      },
      {
        "zh": "你们",
        "py": "nǐmen",
        "vi": "các bạn"
      }
    ],
    "example": {
      "zh": "我们一起去吧。",
      "py": "Wǒmen yìqǐ qù ba.",
      "vi": "Chúng ta cùng đi nhé."
    }
  },
  {
    "id": 9,
    "hanzi": "有",
    "pinyin": "yǒu",
    "pinyinPlain": "you",
    "tone": 3,
    "meaning": "có",
    "hanViet": "Hữu",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "没有",
        "py": "méiyǒu",
        "vi": "không có"
      },
      {
        "zh": "有名",
        "py": "yǒumíng",
        "vi": "nổi tiếng"
      }
    ],
    "example": {
      "zh": "我有一只小猫。",
      "py": "Wǒ yǒu yì zhī xiǎo māo.",
      "vi": "Tôi có một con mèo nhỏ."
    }
  },
  {
    "id": 10,
    "hanzi": "来",
    "pinyin": "lái",
    "pinyinPlain": "lai",
    "tone": 2,
    "meaning": "đến, tới",
    "hanViet": "Lai",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "回来",
        "py": "huílái",
        "vi": "quay về"
      },
      {
        "zh": "起来",
        "py": "qǐlái",
        "vi": "đứng dậy"
      }
    ],
    "example": {
      "zh": "欢迎你来我家。",
      "py": "Huānyíng nǐ lái wǒ jiā.",
      "vi": "Chào mừng bạn đến nhà tôi."
    }
  },
  {
    "id": 11,
    "hanzi": "他",
    "pinyin": "tā",
    "pinyinPlain": "ta",
    "tone": 1,
    "meaning": "anh ấy",
    "hanViet": "Tha",
    "group": 1,
    "hsk": 1,
    "topic": "people",
    "strokes": 5,
    "words": [
      {
        "zh": "他们",
        "py": "tāmen",
        "vi": "bọn họ"
      },
      {
        "zh": "其他",
        "py": "qítā",
        "vi": "khác"
      }
    ],
    "example": {
      "zh": "他是我的老师。",
      "py": "Tā shì wǒ de lǎoshī.",
      "vi": "Anh ấy là thầy giáo của tôi."
    }
  },
  {
    "id": 12,
    "hanzi": "这",
    "pinyin": "zhè",
    "pinyinPlain": "zhe",
    "tone": 4,
    "meaning": "này, đây",
    "hanViet": "Giá",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "这里",
        "py": "zhèlǐ",
        "vi": "ở đây"
      },
      {
        "zh": "这样",
        "py": "zhèyàng",
        "vi": "như thế này"
      }
    ],
    "example": {
      "zh": "这本书很好看。",
      "py": "Zhè běn shū hěn hǎokàn.",
      "vi": "Quyển sách này rất hay."
    }
  },
  {
    "id": 13,
    "hanzi": "她",
    "pinyin": "tā",
    "pinyinPlain": "ta",
    "tone": 1,
    "meaning": "cô ấy",
    "hanViet": "Tha",
    "group": 1,
    "hsk": 1,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "她们",
        "py": "tāmen",
        "vi": "các cô ấy"
      }
    ],
    "example": {
      "zh": "她是我姐姐。",
      "py": "Tā shì wǒ jiějie.",
      "vi": "Cô ấy là chị gái tôi."
    }
  },
  {
    "id": 14,
    "hanzi": "上",
    "pinyin": "shàng",
    "pinyinPlain": "shang",
    "tone": 4,
    "meaning": "lên, trên",
    "hanViet": "Thượng",
    "group": 1,
    "hsk": 1,
    "topic": "places",
    "strokes": 3,
    "words": [
      {
        "zh": "上午",
        "py": "shàngwǔ",
        "vi": "buổi sáng"
      },
      {
        "zh": "上学",
        "py": "shàngxué",
        "vi": "đi học"
      }
    ],
    "example": {
      "zh": "书在桌子上。",
      "py": "Shū zài zhuōzi shàng.",
      "vi": "Quyển sách ở trên bàn."
    }
  },
  {
    "id": 15,
    "hanzi": "下",
    "pinyin": "xià",
    "pinyinPlain": "xia",
    "tone": 4,
    "meaning": "xuống, dưới",
    "hanViet": "Hạ",
    "group": 1,
    "hsk": 1,
    "topic": "places",
    "strokes": 3,
    "words": [
      {
        "zh": "下午",
        "py": "xiàwǔ",
        "vi": "buổi chiều"
      },
      {
        "zh": "下雨",
        "py": "xià yǔ",
        "vi": "trời mưa"
      }
    ],
    "example": {
      "zh": "小猫在椅子下。",
      "py": "Xiǎo māo zài yǐzi xià.",
      "vi": "Con mèo nhỏ ở dưới ghế."
    }
  },
  {
    "id": 16,
    "hanzi": "着",
    "pinyin": "zhe",
    "pinyinPlain": "zhe",
    "tone": 0,
    "meaning": "trợ từ trạng thái",
    "hanViet": "Trứ",
    "group": 1,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 11,
    "words": [
      {
        "zh": "看着",
        "py": "kànzhe",
        "vi": "đang nhìn"
      },
      {
        "zh": "穿着",
        "py": "chuānzhe",
        "vi": "đang mặc"
      }
    ],
    "example": {
      "zh": "门开着呢。",
      "py": "Mén kāizhe ne.",
      "vi": "Cửa đang mở đấy."
    }
  },
  {
    "id": 17,
    "hanzi": "个",
    "pinyin": "gè",
    "pinyinPlain": "ge",
    "tone": 4,
    "meaning": "cái (lượng từ)",
    "hanViet": "Cá",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "个人",
        "py": "gèrén",
        "vi": "cá nhân"
      },
      {
        "zh": "每个",
        "py": "měi gè",
        "vi": "mỗi cái"
      }
    ],
    "example": {
      "zh": "给我两个杯子。",
      "py": "Gěi wǒ liǎng gè bēizi.",
      "vi": "Cho tôi hai cái cốc."
    }
  },
  {
    "id": 18,
    "hanzi": "地",
    "pinyin": "dì",
    "pinyinPlain": "di",
    "tone": 4,
    "meaning": "đất, mặt đất",
    "hanViet": "Địa",
    "group": 1,
    "hsk": 1,
    "topic": "nature",
    "strokes": 6,
    "words": [
      {
        "zh": "地方",
        "py": "dìfang",
        "vi": "nơi chốn"
      },
      {
        "zh": "地图",
        "py": "dìtú",
        "vi": "bản đồ"
      }
    ],
    "example": {
      "zh": "地上有很多花。",
      "py": "Dìshàng yǒu hěn duō huā.",
      "vi": "Trên mặt đất có rất nhiều hoa."
    }
  },
  {
    "id": 19,
    "hanzi": "到",
    "pinyin": "dào",
    "pinyinPlain": "dao",
    "tone": 4,
    "meaning": "đến, tới",
    "hanViet": "Đáo",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "看到",
        "py": "kàndào",
        "vi": "nhìn thấy"
      },
      {
        "zh": "迟到",
        "py": "chídào",
        "vi": "đến muộn"
      }
    ],
    "example": {
      "zh": "我已经到学校了。",
      "py": "Wǒ yǐjīng dào xuéxiào le.",
      "vi": "Tôi đã đến trường rồi."
    }
  },
  {
    "id": 20,
    "hanzi": "大",
    "pinyin": "dà",
    "pinyinPlain": "da",
    "tone": 4,
    "meaning": "to, lớn",
    "hanViet": "Đại",
    "group": 1,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 3,
    "words": [
      {
        "zh": "大家",
        "py": "dàjiā",
        "vi": "mọi người"
      },
      {
        "zh": "大学",
        "py": "dàxué",
        "vi": "đại học"
      }
    ],
    "example": {
      "zh": "这间屋子很大。",
      "py": "Zhè jiān wūzi hěn dà.",
      "vi": "Căn phòng này rất rộng."
    }
  },
  {
    "id": 21,
    "hanzi": "里",
    "pinyin": "lǐ",
    "pinyinPlain": "li",
    "tone": 3,
    "meaning": "bên trong",
    "hanViet": "Lý",
    "group": 1,
    "hsk": 1,
    "topic": "places",
    "strokes": 7,
    "words": [
      {
        "zh": "里面",
        "py": "lǐmiàn",
        "vi": "bên trong"
      },
      {
        "zh": "这里",
        "py": "zhèlǐ",
        "vi": "ở đây"
      }
    ],
    "example": {
      "zh": "包里有一支笔。",
      "py": "Bāo lǐ yǒu yì zhī bǐ.",
      "vi": "Trong túi có một cây bút."
    }
  },
  {
    "id": 22,
    "hanzi": "说",
    "pinyin": "shuō",
    "pinyinPlain": "shuo",
    "tone": 1,
    "meaning": "nói",
    "hanViet": "Thuyết",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "说话",
        "py": "shuōhuà",
        "vi": "nói chuyện"
      },
      {
        "zh": "说明",
        "py": "shuōmíng",
        "vi": "giải thích"
      }
    ],
    "example": {
      "zh": "我会说一点汉语。",
      "py": "Wǒ huì shuō yìdiǎn Hànyǔ.",
      "vi": "Tôi biết nói một chút tiếng Hán."
    }
  },
  {
    "id": 23,
    "hanzi": "就",
    "pinyin": "jiù",
    "pinyinPlain": "jiu",
    "tone": 4,
    "meaning": "liền, thì",
    "hanViet": "Tựu",
    "group": 1,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 12,
    "words": [
      {
        "zh": "就是",
        "py": "jiùshì",
        "vi": "chính là"
      },
      {
        "zh": "就要",
        "py": "jiùyào",
        "vi": "sắp sửa"
      }
    ],
    "example": {
      "zh": "我明天就回家。",
      "py": "Wǒ míngtiān jiù huíjiā.",
      "vi": "Ngày mai tôi về nhà luôn."
    }
  },
  {
    "id": 24,
    "hanzi": "去",
    "pinyin": "qù",
    "pinyinPlain": "qu",
    "tone": 4,
    "meaning": "đi",
    "hanViet": "Khứ",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "去年",
        "py": "qùnián",
        "vi": "năm ngoái"
      },
      {
        "zh": "出去",
        "py": "chūqù",
        "vi": "đi ra ngoài"
      }
    ],
    "example": {
      "zh": "我们去公园吧。",
      "py": "Wǒmen qù gōngyuán ba.",
      "vi": "Chúng ta đi công viên nhé."
    }
  },
  {
    "id": 25,
    "hanzi": "子",
    "pinyin": "zi",
    "pinyinPlain": "zi",
    "tone": 0,
    "meaning": "hậu tố",
    "hanViet": "Tử",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "桌子",
        "py": "zhuōzi",
        "vi": "cái bàn"
      },
      {
        "zh": "孩子",
        "py": "háizi",
        "vi": "đứa trẻ"
      }
    ],
    "example": {
      "zh": "这个杯子很漂亮。",
      "py": "Zhège bēizi hěn piàoliang.",
      "vi": "Cái cốc này rất đẹp."
    }
  },
  {
    "id": 26,
    "hanzi": "得",
    "pinyin": "de",
    "pinyinPlain": "de",
    "tone": 0,
    "meaning": "trợ từ bổ ngữ",
    "hanViet": "Đắc",
    "group": 1,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 11,
    "words": [
      {
        "zh": "觉得",
        "py": "juéde",
        "vi": "cảm thấy"
      },
      {
        "zh": "跑得快",
        "py": "pǎo de kuài",
        "vi": "chạy nhanh"
      }
    ],
    "example": {
      "zh": "他汉语说得很好。",
      "py": "Tā Hànyǔ shuō de hěn hǎo.",
      "vi": "Anh ấy nói tiếng Hán rất giỏi."
    }
  },
  {
    "id": 27,
    "hanzi": "也",
    "pinyin": "yě",
    "pinyinPlain": "ye",
    "tone": 3,
    "meaning": "cũng",
    "hanViet": "Dã",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "也是",
        "py": "yě shì",
        "vi": "cũng là"
      },
      {
        "zh": "也许",
        "py": "yěxǔ",
        "vi": "có lẽ"
      }
    ],
    "example": {
      "zh": "我也想喝茶。",
      "py": "Wǒ yě xiǎng hē chá.",
      "vi": "Tôi cũng muốn uống trà."
    }
  },
  {
    "id": 28,
    "hanzi": "和",
    "pinyin": "hé",
    "pinyinPlain": "he",
    "tone": 2,
    "meaning": "và, với",
    "hanViet": "Hòa",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "和平",
        "py": "hépíng",
        "vi": "hòa bình"
      },
      {
        "zh": "暖和",
        "py": "nuǎnhuo",
        "vi": "ấm áp"
      }
    ],
    "example": {
      "zh": "我和妈妈去买菜。",
      "py": "Wǒ hé māma qù mǎi cài.",
      "vi": "Tôi và mẹ đi mua thức ăn."
    }
  },
  {
    "id": 29,
    "hanzi": "那",
    "pinyin": "nà",
    "pinyinPlain": "na",
    "tone": 4,
    "meaning": "kia, đó",
    "hanViet": "Na",
    "group": 1,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "那里",
        "py": "nàlǐ",
        "vi": "ở kia"
      },
      {
        "zh": "那么",
        "py": "nàme",
        "vi": "như thế"
      }
    ],
    "example": {
      "zh": "那只小狗很可爱。",
      "py": "Nà zhī xiǎo gǒu hěn kě'ài.",
      "vi": "Con chó nhỏ kia rất dễ thương."
    }
  },
  {
    "id": 30,
    "hanzi": "要",
    "pinyin": "yào",
    "pinyinPlain": "yao",
    "tone": 4,
    "meaning": "muốn, cần",
    "hanViet": "Yếu",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "重要",
        "py": "zhòngyào",
        "vi": "quan trọng"
      },
      {
        "zh": "不要",
        "py": "búyào",
        "vi": "đừng"
      }
    ],
    "example": {
      "zh": "我要一杯热茶。",
      "py": "Wǒ yào yì bēi rè chá.",
      "vi": "Tôi muốn một ly trà nóng."
    }
  },
  {
    "id": 31,
    "hanzi": "看",
    "pinyin": "kàn",
    "pinyinPlain": "kan",
    "tone": 4,
    "meaning": "nhìn, xem",
    "hanViet": "Khán",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "看书",
        "py": "kànshū",
        "vi": "đọc sách"
      },
      {
        "zh": "看见",
        "py": "kànjiàn",
        "vi": "nhìn thấy"
      }
    ],
    "example": {
      "zh": "我喜欢看电影。",
      "py": "Wǒ xǐhuan kàn diànyǐng.",
      "vi": "Tôi thích xem phim."
    }
  },
  {
    "id": 32,
    "hanzi": "天",
    "pinyin": "tiān",
    "pinyinPlain": "tian",
    "tone": 1,
    "meaning": "trời, ngày",
    "hanViet": "Thiên",
    "group": 1,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "今天",
        "py": "jīntiān",
        "vi": "hôm nay"
      },
      {
        "zh": "天气",
        "py": "tiānqì",
        "vi": "thời tiết"
      }
    ],
    "example": {
      "zh": "今天天气真好！",
      "py": "Jīntiān tiānqì zhēn hǎo!",
      "vi": "Thời tiết hôm nay thật đẹp!"
    }
  },
  {
    "id": 33,
    "hanzi": "时",
    "pinyin": "shí",
    "pinyinPlain": "shi",
    "tone": 2,
    "meaning": "thời gian, lúc",
    "hanViet": "Thời",
    "group": 1,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 7,
    "words": [
      {
        "zh": "时间",
        "py": "shíjiān",
        "vi": "thời gian"
      },
      {
        "zh": "小时",
        "py": "xiǎoshí",
        "vi": "tiếng đồng hồ"
      }
    ],
    "example": {
      "zh": "你什么时候来？",
      "py": "Nǐ shénme shíhou lái?",
      "vi": "Khi nào bạn đến?"
    }
  },
  {
    "id": 34,
    "hanzi": "过",
    "pinyin": "guò",
    "pinyinPlain": "guo",
    "tone": 4,
    "meaning": "qua, từng",
    "hanViet": "Quá",
    "group": 1,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "过去",
        "py": "guòqù",
        "vi": "quá khứ"
      },
      {
        "zh": "经过",
        "py": "jīngguò",
        "vi": "trải qua"
      }
    ],
    "example": {
      "zh": "我去过中国。",
      "py": "Wǒ qùguo Zhōngguó.",
      "vi": "Tôi đã từng đi Trung Quốc."
    }
  },
  {
    "id": 35,
    "hanzi": "出",
    "pinyin": "chū",
    "pinyinPlain": "chu",
    "tone": 1,
    "meaning": "ra, đi ra",
    "hanViet": "Xuất",
    "group": 1,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "出来",
        "py": "chūlái",
        "vi": "đi ra"
      },
      {
        "zh": "出发",
        "py": "chūfā",
        "vi": "xuất phát"
      }
    ],
    "example": {
      "zh": "太阳出来了。",
      "py": "Tàiyáng chūlái le.",
      "vi": "Mặt trời mọc rồi."
    }
  },
  {
    "id": 36,
    "hanzi": "小",
    "pinyin": "xiǎo",
    "pinyinPlain": "xiao",
    "tone": 3,
    "meaning": "nhỏ, bé",
    "hanViet": "Tiểu",
    "group": 2,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 3,
    "words": [
      {
        "zh": "小时",
        "py": "xiǎoshí",
        "vi": "giờ đồng hồ"
      },
      {
        "zh": "小学",
        "py": "xiǎoxué",
        "vi": "tiểu học"
      }
    ],
    "example": {
      "zh": "这只小鸟很可爱。",
      "py": "Zhè zhī xiǎo niǎo hěn kě'ài.",
      "vi": "Chú chim nhỏ này rất dễ thương."
    }
  },
  {
    "id": 37,
    "hanzi": "么",
    "pinyin": "me",
    "pinyinPlain": "me",
    "tone": 0,
    "meaning": "hậu tố / trợ từ",
    "hanViet": "Ma",
    "group": 2,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "什么",
        "py": "shénme",
        "vi": "cái gì"
      },
      {
        "zh": "怎么",
        "py": "zěnme",
        "vi": "như thế nào"
      }
    ],
    "example": {
      "zh": "你叫什么名字？",
      "py": "Nǐ jiào shénme míngzi?",
      "vi": "Bạn tên là gì?"
    }
  },
  {
    "id": 38,
    "hanzi": "起",
    "pinyin": "qǐ",
    "pinyinPlain": "qi",
    "tone": 3,
    "meaning": "dậy, bắt đầu",
    "hanViet": "Khởi",
    "group": 2,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "起床",
        "py": "qǐchuáng",
        "vi": "thức dậy"
      },
      {
        "zh": "一起",
        "py": "yìqǐ",
        "vi": "cùng nhau"
      }
    ],
    "example": {
      "zh": "我每天六点起床。",
      "py": "Wǒ měitiān liù diǎn qǐchuáng.",
      "vi": "Mỗi ngày tôi thức dậy lúc 6 giờ."
    }
  },
  {
    "id": 39,
    "hanzi": "你",
    "pinyin": "nǐ",
    "pinyinPlain": "ni",
    "tone": 3,
    "meaning": "bạn, cậu",
    "hanViet": "Nhĩ",
    "group": 2,
    "hsk": 1,
    "topic": "people",
    "strokes": 7,
    "words": [
      {
        "zh": "你好",
        "py": "nǐ hǎo",
        "vi": "xin chào"
      },
      {
        "zh": "你们",
        "py": "nǐmen",
        "vi": "các bạn"
      }
    ],
    "example": {
      "zh": "你好，很高兴认识你！",
      "py": "Nǐ hǎo, hěn gāoxìng rènshi nǐ!",
      "vi": "Xin chào, rất vui được quen bạn!"
    }
  },
  {
    "id": 40,
    "hanzi": "都",
    "pinyin": "dōu",
    "pinyinPlain": "dou",
    "tone": 1,
    "meaning": "đều",
    "hanViet": "Đô",
    "group": 2,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 10,
    "words": [
      {
        "zh": "都是",
        "py": "dōu shì",
        "vi": "đều là"
      },
      {
        "zh": "全都是",
        "py": "quán dōu shì",
        "vi": "tất cả đều là"
      }
    ],
    "example": {
      "zh": "我们都很开心。",
      "py": "Wǒmen dōu hěn kāixīn.",
      "vi": "Chúng tôi đều rất vui vẻ."
    }
  },
  {
    "id": 41,
    "hanzi": "把",
    "pinyin": "bǎ",
    "pinyinPlain": "ba",
    "tone": 3,
    "meaning": "cầm, nắm (giới từ)",
    "hanViet": "Bả",
    "group": 2,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "把握",
        "py": "bǎwò",
        "vi": "nắm chắc"
      },
      {
        "zh": "一把刀",
        "py": "yì bǎ dāo",
        "vi": "một con dao"
      }
    ],
    "example": {
      "zh": "请把门关上。",
      "py": "Qǐng bǎ mén guānshàng.",
      "vi": "Làm ơn đóng cửa lại."
    }
  },
  {
    "id": 42,
    "hanzi": "好",
    "pinyin": "hǎo",
    "pinyinPlain": "hao",
    "tone": 3,
    "meaning": "tốt, khỏe",
    "hanViet": "Hảo",
    "group": 2,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "好吃",
        "py": "hǎochī",
        "vi": "ngon miệng"
      },
      {
        "zh": "好看",
        "py": "hǎokàn",
        "vi": "đẹp, hay"
      }
    ],
    "example": {
      "zh": "这个菜真好吃！",
      "py": "Zhège cài zhēn hǎochī!",
      "vi": "Món ăn này thật ngon!"
    }
  },
  {
    "id": 43,
    "hanzi": "还",
    "pinyin": "hái",
    "pinyinPlain": "hai",
    "tone": 2,
    "meaning": "vẫn, còn",
    "hanViet": "Hoàn",
    "group": 2,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "还有",
        "py": "háiyǒu",
        "vi": "còn có"
      },
      {
        "zh": "还是",
        "py": "háishì",
        "vi": "hay là"
      }
    ],
    "example": {
      "zh": "他还在办公室。",
      "py": "Tā hái zài bàngōngshì.",
      "vi": "Anh ấy vẫn đang ở văn phòng."
    }
  },
  {
    "id": 44,
    "hanzi": "多",
    "pinyin": "duō",
    "pinyinPlain": "duo",
    "tone": 1,
    "meaning": "nhiều",
    "hanViet": "Đa",
    "group": 2,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "多少",
        "py": "duōshao",
        "vi": "bao nhiêu"
      },
      {
        "zh": "很多",
        "py": "hěn duō",
        "vi": "rất nhiều"
      }
    ],
    "example": {
      "zh": "桌子上有很多水果。",
      "py": "Zhuōzi shàng yǒu hěn duō shuǐguǒ.",
      "vi": "Trên bàn có rất nhiều hoa quả."
    }
  },
  {
    "id": 45,
    "hanzi": "没",
    "pinyin": "méi",
    "pinyinPlain": "mei",
    "tone": 2,
    "meaning": "không, chưa",
    "hanViet": "Một",
    "group": 2,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "没有",
        "py": "méiyǒu",
        "vi": "không có"
      },
      {
        "zh": "没关系",
        "py": "méi guānxi",
        "vi": "không sao đâu"
      }
    ],
    "example": {
      "zh": "我还没吃饭呢。",
      "py": "Wǒ hái méi chīfàn ne.",
      "vi": "Tôi vẫn chưa ăn cơm đâu."
    }
  },
  {
    "id": 46,
    "hanzi": "为",
    "pinyin": "wèi",
    "pinyinPlain": "wei",
    "tone": 4,
    "meaning": "vì, cho",
    "hanViet": "Vị",
    "group": 2,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "因为",
        "py": "yīnwèi",
        "vi": "bởi vì"
      },
      {
        "zh": "为什么",
        "py": "wèishénme",
        "vi": "tại sao"
      }
    ],
    "example": {
      "zh": "你为什么学习汉语？",
      "py": "Nǐ wèishénme xuéxí Hànyǔ?",
      "vi": "Tại sao bạn học tiếng Hán?"
    }
  },
  {
    "id": 47,
    "hanzi": "又",
    "pinyin": "yòu",
    "pinyinPlain": "you",
    "tone": 4,
    "meaning": "vừa, lại",
    "hanViet": "Hựu",
    "group": 2,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 2,
    "words": [
      {
        "zh": "又大又红",
        "py": "yòu dà yòu hóng",
        "vi": "vừa to vừa đỏ"
      },
      {
        "zh": "又来了",
        "py": "yòu lái le",
        "vi": "lại đến nữa rồi"
      }
    ],
    "example": {
      "zh": "外面又下雨了。",
      "py": "Wàimiàn yòu xià yǔ le.",
      "vi": "Bên ngoài trời lại mưa rồi."
    }
  },
  {
    "id": 48,
    "hanzi": "可",
    "pinyin": "kě",
    "pinyinPlain": "ke",
    "tone": 3,
    "meaning": "có thể, được",
    "hanViet": "Khả",
    "group": 2,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "可以",
        "py": "kěyǐ",
        "vi": "có thể"
      },
      {
        "zh": "可爱",
        "py": "kě'ài",
        "vi": "đáng yêu"
      }
    ],
    "example": {
      "zh": "我可以坐这里吗？",
      "py": "Wǒ kěyǐ zuò zhèlǐ ma?",
      "vi": "Tôi có thể ngồi đây không?"
    }
  },
  {
    "id": 49,
    "hanzi": "家",
    "pinyin": "jiā",
    "pinyinPlain": "jia",
    "tone": 1,
    "meaning": "nhà, gia đình",
    "hanViet": "Gia",
    "group": 2,
    "hsk": 1,
    "topic": "home",
    "strokes": 10,
    "words": [
      {
        "zh": "家人",
        "py": "jiārén",
        "vi": "người nhà"
      },
      {
        "zh": "回家",
        "py": "huíjiā",
        "vi": "về nhà"
      }
    ],
    "example": {
      "zh": "我爱我的家。",
      "py": "Wǒ ài wǒ de jiā.",
      "vi": "Tôi yêu gia đình của tôi."
    }
  },
  {
    "id": 50,
    "hanzi": "学",
    "pinyin": "xué",
    "pinyinPlain": "xue",
    "tone": 2,
    "meaning": "học",
    "hanViet": "Học",
    "group": 2,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "学习",
        "py": "xuéxí",
        "vi": "học tập"
      },
      {
        "zh": "学生",
        "py": "xuésheng",
        "vi": "học sinh"
      }
    ],
    "example": {
      "zh": "我每天学习中文。",
      "py": "Wǒ měitiān xuéxí Zhōngwén.",
      "vi": "Mỗi ngày tôi đều học tiếng Trung."
    }
  },
  {
    "id": 51,
    "hanzi": "只",
    "pinyin": "zhī",
    "pinyinPlain": "zhi",
    "tone": 1,
    "meaning": "con (lượng từ) / zhǐ: chỉ",
    "hanViet": "Chích",
    "group": 2,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "一只猫",
        "py": "yì zhī māo",
        "vi": "một con mèo"
      },
      {
        "zh": "只有",
        "py": "zhǐyǒu",
        "vi": "chỉ có"
      }
    ],
    "example": {
      "zh": "树上有一只小鸟。",
      "py": "Shù shàng yǒu yì zhī xiǎo niǎo.",
      "vi": "Trên cây có một chú chim nhỏ."
    }
  },
  {
    "id": 52,
    "hanzi": "以",
    "pinyin": "yǐ",
    "pinyinPlain": "yi",
    "tone": 3,
    "meaning": "lấy, dùng",
    "hanViet": "Dĩ",
    "group": 2,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "可以",
        "py": "kěyǐ",
        "vi": "có thể"
      },
      {
        "zh": "以后",
        "py": "yǐhòu",
        "vi": "sau này"
      }
    ],
    "example": {
      "zh": "以后我想去北京。",
      "py": "Yǐhòu wǒ xiǎng qù Běijīng.",
      "vi": "Sau này tôi muốn đi Bắc Kinh."
    }
  },
  {
    "id": 53,
    "hanzi": "主",
    "pinyin": "zhǔ",
    "pinyinPlain": "zhu",
    "tone": 3,
    "meaning": "chủ, chính",
    "hanViet": "Chủ",
    "group": 2,
    "hsk": 2,
    "topic": "people",
    "strokes": 5,
    "words": [
      {
        "zh": "主要",
        "py": "zhǔyào",
        "vi": "chủ yếu"
      },
      {
        "zh": "主人",
        "py": "zhǔrén",
        "vi": "chủ nhân"
      }
    ],
    "example": {
      "zh": "这是主要问题。",
      "py": "Zhè shì zhǔyào wèntí.",
      "vi": "Đây là vấn đề chủ yếu."
    }
  },
  {
    "id": 54,
    "hanzi": "会",
    "pinyin": "huì",
    "pinyinPlain": "hui",
    "tone": 4,
    "meaning": "biết, sẽ",
    "hanViet": "Hội",
    "group": 2,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "开会",
        "py": "kāihuì",
        "vi": "họp"
      },
      {
        "zh": "不会",
        "py": "bú huì",
        "vi": "không biết / sẽ không"
      }
    ],
    "example": {
      "zh": "明天会下雨吗？",
      "py": "Míngtiān huì xià yǔ ma?",
      "vi": "Ngày mai trời có mưa không?"
    }
  },
  {
    "id": 55,
    "hanzi": "样",
    "pinyin": "yàng",
    "pinyinPlain": "yang",
    "tone": 4,
    "meaning": "dạng, mẫu",
    "hanViet": "Dạng",
    "group": 2,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "一样",
        "py": "yíyàng",
        "vi": "giống nhau"
      },
      {
        "zh": "怎么样",
        "py": "zěnmeyàng",
        "vi": "như thế nào"
      }
    ],
    "example": {
      "zh": "今天天气怎么样？",
      "py": "Jīntiān tiānqì zěnmeyàng?",
      "vi": "Thời tiết hôm nay thế nào?"
    }
  },
  {
    "id": 56,
    "hanzi": "年",
    "pinyin": "nián",
    "pinyinPlain": "nian",
    "tone": 2,
    "meaning": "năm",
    "hanViet": "Niên",
    "group": 2,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 6,
    "words": [
      {
        "zh": "今年",
        "py": "jīnnián",
        "vi": "năm nay"
      },
      {
        "zh": "明年",
        "py": "míngnián",
        "vi": "năm sau"
      }
    ],
    "example": {
      "zh": "新年快乐！",
      "py": "Xīnnián kuàilè!",
      "vi": "Chúc mừng năm mới!"
    }
  },
  {
    "id": 57,
    "hanzi": "想",
    "pinyin": "xiǎng",
    "pinyinPlain": "xiang",
    "tone": 3,
    "meaning": "nghĩ, muốn",
    "hanViet": "Tưởng",
    "group": 2,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 13,
    "words": [
      {
        "zh": "想念",
        "py": "xiǎngniàn",
        "vi": "nhớ nhung"
      },
      {
        "zh": "想法",
        "py": "xiǎngfǎ",
        "vi": "suy nghĩ"
      }
    ],
    "example": {
      "zh": "我想吃西瓜。",
      "py": "Wǒ xiǎng chī xīguā.",
      "vi": "Tôi muốn ăn dưa hấu."
    }
  },
  {
    "id": 58,
    "hanzi": "能",
    "pinyin": "néng",
    "pinyinPlain": "neng",
    "tone": 2,
    "meaning": "có thể",
    "hanViet": "Năng",
    "group": 2,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "可能",
        "py": "kěnéng",
        "vi": "có thể, có lẽ"
      },
      {
        "zh": "能力",
        "py": "nénglì",
        "vi": "năng lực"
      }
    ],
    "example": {
      "zh": "你能帮我一下吗？",
      "py": "Nǐ néng bāng wǒ yíxià ma?",
      "vi": "Bạn có thể giúp tôi một chút không?"
    }
  },
  {
    "id": 59,
    "hanzi": "生",
    "pinyin": "shēng",
    "pinyinPlain": "sheng",
    "tone": 1,
    "meaning": "sinh, sống",
    "hanViet": "Sinh",
    "group": 2,
    "hsk": 1,
    "topic": "people",
    "strokes": 5,
    "words": [
      {
        "zh": "学生",
        "py": "xuésheng",
        "vi": "học sinh"
      },
      {
        "zh": "生活",
        "py": "shēnghuó",
        "vi": "cuộc sống"
      }
    ],
    "example": {
      "zh": "今天是我的生日。",
      "py": "Jīntiān shì wǒ de shēngrì.",
      "vi": "Hôm nay là sinh nhật của tôi."
    }
  },
  {
    "id": 60,
    "hanzi": "同",
    "pinyin": "tóng",
    "pinyinPlain": "tong",
    "tone": 2,
    "meaning": "cùng, giống",
    "hanViet": "Đồng",
    "group": 2,
    "hsk": 1,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "同学",
        "py": "tóngxué",
        "vi": "bạn học"
      },
      {
        "zh": "同意",
        "py": "tóngyì",
        "vi": "đồng ý"
      }
    ],
    "example": {
      "zh": "他们是我的好同学。",
      "py": "Tāmen shì wǒ de hǎo tóngxué.",
      "vi": "Họ là những người bạn học tốt của tôi."
    }
  },
  {
    "id": 61,
    "hanzi": "老",
    "pinyin": "lǎo",
    "pinyinPlain": "lao",
    "tone": 3,
    "meaning": "già, lớn tuổi",
    "hanViet": "Lão",
    "group": 2,
    "hsk": 1,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "老师",
        "py": "lǎoshī",
        "vi": "giáo viên"
      },
      {
        "zh": "老人",
        "py": "lǎorén",
        "vi": "người già"
      }
    ],
    "example": {
      "zh": "王老师教得很好。",
      "py": "Wáng lǎoshī jiāo de hěn hǎo.",
      "vi": "Thầy Vương dạy rất giỏi."
    }
  },
  {
    "id": 62,
    "hanzi": "中",
    "pinyin": "zhōng",
    "pinyinPlain": "zhong",
    "tone": 1,
    "meaning": "giữa",
    "hanViet": "Trung",
    "group": 2,
    "hsk": 1,
    "topic": "places",
    "strokes": 4,
    "words": [
      {
        "zh": "中国",
        "py": "Zhōngguó",
        "vi": "Trung Quốc"
      },
      {
        "zh": "中午",
        "py": "zhōngwǔ",
        "vi": "buổi trưa"
      }
    ],
    "example": {
      "zh": "我们在学习中文。",
      "py": "Wǒmen zài xuéxí Zhōngwén.",
      "vi": "Chúng tôi đang học tiếng Trung."
    }
  },
  {
    "id": 63,
    "hanzi": "十",
    "pinyin": "shí",
    "pinyinPlain": "shi",
    "tone": 2,
    "meaning": "mười",
    "hanViet": "Thập",
    "group": 2,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 2,
    "words": [
      {
        "zh": "十分",
        "py": "shífēn",
        "vi": "vô cùng"
      },
      {
        "zh": "十二",
        "py": "shí'èr",
        "vi": "mười hai"
      }
    ],
    "example": {
      "zh": "现在十点钟了。",
      "py": "Xiànzài shí diǎnzhōng le.",
      "vi": "Bây giờ là 10 giờ rồi."
    }
  },
  {
    "id": 64,
    "hanzi": "从",
    "pinyin": "cóng",
    "pinyinPlain": "cong",
    "tone": 2,
    "meaning": "từ, theo",
    "hanViet": "Tòng",
    "group": 2,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "从来",
        "py": "cónglái",
        "vi": "từ trước tới nay"
      },
      {
        "zh": "从前",
        "py": "cóngqián",
        "vi": "ngày xưa"
      }
    ],
    "example": {
      "zh": "我从家里走到学校。",
      "py": "Wǒ cóng jiā lǐ zǒu dào xuéxiào.",
      "vi": "Tôi đi bộ từ nhà đến trường."
    }
  },
  {
    "id": 65,
    "hanzi": "自",
    "pinyin": "zì",
    "pinyinPlain": "zi",
    "tone": 4,
    "meaning": "tự, bản thân",
    "hanViet": "Tự",
    "group": 2,
    "hsk": 2,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "自己",
        "py": "zìjǐ",
        "vi": "bản thân"
      },
      {
        "zh": "自然",
        "py": "zìrán",
        "vi": "tự nhiên"
      }
    ],
    "example": {
      "zh": "我自己做饭。",
      "py": "Wǒ zìjǐ zuòfàn.",
      "vi": "Tôi tự nấu cơm."
    }
  },
  {
    "id": 66,
    "hanzi": "面",
    "pinyin": "miàn",
    "pinyinPlain": "mian",
    "tone": 4,
    "meaning": "bề mặt, phía",
    "hanViet": "Diện",
    "group": 2,
    "hsk": 1,
    "topic": "places",
    "strokes": 9,
    "words": [
      {
        "zh": "前面",
        "py": "qiánmiàn",
        "vi": "phía trước"
      },
      {
        "zh": "面包",
        "py": "miànbāo",
        "vi": "bánh mì"
      }
    ],
    "example": {
      "zh": "学校前面有一条河。",
      "py": "Xuéxiào qiánmiàn yǒu yì tiáo hé.",
      "vi": "Phía trước trường có một con sông."
    }
  },
  {
    "id": 67,
    "hanzi": "前",
    "pinyin": "qián",
    "pinyinPlain": "qian",
    "tone": 2,
    "meaning": "phía trước",
    "hanViet": "Tiền",
    "group": 2,
    "hsk": 1,
    "topic": "places",
    "strokes": 9,
    "words": [
      {
        "zh": "前面",
        "py": "qiánmiàn",
        "vi": "phía trước"
      },
      {
        "zh": "以前",
        "py": "yǐqián",
        "vi": "trước đây"
      }
    ],
    "example": {
      "zh": "请往前走。",
      "py": "Qǐng wǎng qián zǒu.",
      "vi": "Xin hãy đi thẳng về phía trước."
    }
  },
  {
    "id": 68,
    "hanzi": "头",
    "pinyin": "tóu",
    "pinyinPlain": "tou",
    "tone": 2,
    "meaning": "đầu",
    "hanViet": "Đầu",
    "group": 2,
    "hsk": 2,
    "topic": "body",
    "strokes": 5,
    "words": [
      {
        "zh": "头发",
        "py": "tóufa",
        "vi": "tóc"
      },
      {
        "zh": "里头",
        "py": "lǐtou",
        "vi": "bên trong"
      }
    ],
    "example": {
      "zh": "我今天有点头疼。",
      "py": "Wǒ jīntiān yǒudiǎn tóuténg.",
      "vi": "Hôm nay tôi hơi đau đầu."
    }
  },
  {
    "id": 69,
    "hanzi": "道",
    "pinyin": "dào",
    "pinyinPlain": "dao",
    "tone": 4,
    "meaning": "đường, đạo",
    "hanViet": "Đạo",
    "group": 2,
    "hsk": 2,
    "topic": "places",
    "strokes": 12,
    "words": [
      {
        "zh": "知道",
        "py": "zhīdào",
        "vi": "biết"
      },
      {
        "zh": "道路",
        "py": "dàolù",
        "vi": "con đường"
      }
    ],
    "example": {
      "zh": "我知道他的名字。",
      "py": "Wǒ zhīdào tā de míngzi.",
      "vi": "Tôi biết tên của anh ấy."
    }
  },
  {
    "id": 70,
    "hanzi": "它",
    "pinyin": "tā",
    "pinyinPlain": "ta",
    "tone": 1,
    "meaning": "nó",
    "hanViet": "Tha",
    "group": 2,
    "hsk": 2,
    "topic": "animals",
    "strokes": 5,
    "words": [
      {
        "zh": "它们",
        "py": "tāmen",
        "vi": "chúng nó"
      }
    ],
    "example": {
      "zh": "这只猫很乖，我喜欢它。",
      "py": "Zhè zhī māo hěn guāi, wǒ xǐhuan tā.",
      "vi": "Con mèo này rất ngoan, tôi thích nó."
    }
  },
  {
    "id": 71,
    "hanzi": "后",
    "pinyin": "hòu",
    "pinyinPlain": "hou",
    "tone": 4,
    "meaning": "phía sau",
    "hanViet": "Hậu",
    "group": 3,
    "hsk": 1,
    "topic": "places",
    "strokes": 6,
    "words": [
      {
        "zh": "后面",
        "py": "hòumiàn",
        "vi": "phía sau"
      },
      {
        "zh": "以后",
        "py": "yǐhòu",
        "vi": "sau này"
      }
    ],
    "example": {
      "zh": "房子后面有棵大树。",
      "py": "Fángzi hòumiàn yǒu kē dà shù.",
      "vi": "Sau nhà có một cái cây to."
    }
  },
  {
    "id": 72,
    "hanzi": "然",
    "pinyin": "rán",
    "pinyinPlain": "ran",
    "tone": 2,
    "meaning": "nhiên (hậu tố)",
    "hanViet": "Nhiên",
    "group": 3,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 12,
    "words": [
      {
        "zh": "然后",
        "py": "ránhòu",
        "vi": "sau đó"
      },
      {
        "zh": "当然",
        "py": "dāngrán",
        "vi": "đương nhiên"
      }
    ],
    "example": {
      "zh": "先吃饭，然后再去玩。",
      "py": "Xiān chīfàn, ránhòu zài qù wán.",
      "vi": "Ăn cơm trước, sau đó mới đi chơi."
    }
  },
  {
    "id": 73,
    "hanzi": "走",
    "pinyin": "zǒu",
    "pinyinPlain": "zou",
    "tone": 3,
    "meaning": "đi, đi bộ",
    "hanViet": "Tẩu",
    "group": 3,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "走路",
        "py": "zǒulù",
        "vi": "đi bộ"
      },
      {
        "zh": "走开",
        "py": "zǒukāi",
        "vi": "đi chỗ khác"
      }
    ],
    "example": {
      "zh": "我们走路去吧。",
      "py": "Wǒmen zǒulù qù ba.",
      "vi": "Chúng ta đi bộ đến đó nhé."
    }
  },
  {
    "id": 74,
    "hanzi": "很",
    "pinyin": "hěn",
    "pinyinPlain": "hen",
    "tone": 3,
    "meaning": "rất",
    "hanViet": "Ngận",
    "group": 3,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 9,
    "words": [
      {
        "zh": "很好",
        "py": "hěn hǎo",
        "vi": "rất tốt"
      },
      {
        "zh": "很多",
        "py": "hěn duō",
        "vi": "rất nhiều"
      }
    ],
    "example": {
      "zh": "她今天很高兴。",
      "py": "Tā jīntiān hěn gāoxìng.",
      "vi": "Hôm nay cô ấy rất vui."
    }
  },
  {
    "id": 75,
    "hanzi": "像",
    "pinyin": "xiàng",
    "pinyinPlain": "xiang",
    "tone": 4,
    "meaning": "giống",
    "hanViet": "Tượng",
    "group": 3,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 13,
    "words": [
      {
        "zh": "好像",
        "py": "hǎoxiàng",
        "vi": "hình như"
      },
      {
        "zh": "照像",
        "py": "zhàoxiàng",
        "vi": "chụp ảnh"
      }
    ],
    "example": {
      "zh": "天阴了，好像要下雨。",
      "py": "Tiān yīn le, hǎoxiàng yào xià yǔ.",
      "vi": "Trời âm u rồi, hình như sắp mưa."
    }
  },
  {
    "id": 76,
    "hanzi": "见",
    "pinyin": "jiàn",
    "pinyinPlain": "jian",
    "tone": 4,
    "meaning": "thấy, gặp",
    "hanViet": "Kiến",
    "group": 3,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "看见",
        "py": "kànjiàn",
        "vi": "nhìn thấy"
      },
      {
        "zh": "再见",
        "py": "zàijiàn",
        "vi": "tạm biệt"
      }
    ],
    "example": {
      "zh": "明天见！",
      "py": "Míngtiān jiàn!",
      "vi": "Hẹn gặp lại ngày mai!"
    }
  },
  {
    "id": 77,
    "hanzi": "两",
    "pinyin": "liǎng",
    "pinyinPlain": "liang",
    "tone": 3,
    "meaning": "hai (số lượng)",
    "hanViet": "Lưỡng",
    "group": 3,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 7,
    "words": [
      {
        "zh": "两个",
        "py": "liǎng gè",
        "vi": "hai cái"
      },
      {
        "zh": "两天",
        "py": "liǎng tiān",
        "vi": "hai ngày"
      }
    ],
    "example": {
      "zh": "我买了两个苹果。",
      "py": "Wǒ mǎi le liǎng gè píngguǒ.",
      "vi": "Tôi đã mua hai quả táo."
    }
  },
  {
    "id": 78,
    "hanzi": "用",
    "pinyin": "yòng",
    "pinyinPlain": "yong",
    "tone": 4,
    "meaning": "dùng",
    "hanViet": "Dụng",
    "group": 3,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "不用",
        "py": "búyòng",
        "vi": "không cần"
      },
      {
        "zh": "有用",
        "py": "yǒuyòng",
        "vi": "hữu ích"
      }
    ],
    "example": {
      "zh": "我用笔写汉字。",
      "py": "Wǒ yòng bǐ xiě Hànzì.",
      "vi": "Tôi dùng bút viết chữ Hán."
    }
  },
  {
    "id": 79,
    "hanzi": "国",
    "pinyin": "guó",
    "pinyinPlain": "guo",
    "tone": 2,
    "meaning": "nước, quốc gia",
    "hanViet": "Quốc",
    "group": 3,
    "hsk": 1,
    "topic": "places",
    "strokes": 8,
    "words": [
      {
        "zh": "中国",
        "py": "Zhōngguó",
        "vi": "Trung Quốc"
      },
      {
        "zh": "国家",
        "py": "guójiā",
        "vi": "quốc gia"
      }
    ],
    "example": {
      "zh": "中国有很多名山。",
      "py": "Zhōngguó yǒu hěn duō míngshān.",
      "vi": "Trung Quốc có rất nhiều núi nổi tiếng."
    }
  },
  {
    "id": 80,
    "hanzi": "动",
    "pinyin": "dòng",
    "pinyinPlain": "dong",
    "tone": 4,
    "meaning": "động, chuyển động",
    "hanViet": "Động",
    "group": 3,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "运动",
        "py": "yùndòng",
        "vi": "vận động"
      },
      {
        "zh": "动物",
        "py": "dòngwù",
        "vi": "động vật"
      }
    ],
    "example": {
      "zh": "我每天都做运动。",
      "py": "Wǒ měitiān dōu zuò yùndòng.",
      "vi": "Mỗi ngày tôi đều tập thể dục."
    }
  },
  {
    "id": 81,
    "hanzi": "进",
    "pinyin": "jìn",
    "pinyinPlain": "jin",
    "tone": 4,
    "meaning": "vào, tiến vào",
    "hanViet": "Tiến",
    "group": 3,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "进来",
        "py": "jìnlái",
        "vi": "đi vào"
      },
      {
        "zh": "进步",
        "py": "jìnbù",
        "vi": "tiến bộ"
      }
    ],
    "example": {
      "zh": "请进，请坐！",
      "py": "Qǐng jìn, qǐng zuò!",
      "vi": "Mời vào, mời ngồi!"
    }
  },
  {
    "id": 82,
    "hanzi": "成",
    "pinyin": "chéng",
    "pinyinPlain": "cheng",
    "tone": 2,
    "meaning": "hoàn thành, thành",
    "hanViet": "Thành",
    "group": 3,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "完成",
        "py": "wánchéng",
        "vi": "hoàn thành"
      },
      {
        "zh": "成功",
        "py": "chénggōng",
        "vi": "thành công"
      }
    ],
    "example": {
      "zh": "我完成了作业。",
      "py": "Wǒ wánchéng le zuòyè.",
      "vi": "Tôi đã hoàn thành bài tập."
    }
  },
  {
    "id": 83,
    "hanzi": "回",
    "pinyin": "huí",
    "pinyinPlain": "hui",
    "tone": 2,
    "meaning": "trở về",
    "hanViet": "Hồi",
    "group": 3,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "回家",
        "py": "huíjiā",
        "vi": "về nhà"
      },
      {
        "zh": "回答",
        "py": "huídá",
        "vi": "trả lời"
      }
    ],
    "example": {
      "zh": "我五点半回家。",
      "py": "Wǒ wǔ diǎn bàn huíjiā.",
      "vi": "Tôi về nhà lúc 5 giờ rưỡi."
    }
  },
  {
    "id": 84,
    "hanzi": "什",
    "pinyin": "shén",
    "pinyinPlain": "shen",
    "tone": 2,
    "meaning": "cái gì (什么)",
    "hanViet": "Thập",
    "group": 3,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "什么",
        "py": "shénme",
        "vi": "cái gì"
      },
      {
        "zh": "为什么",
        "py": "wèishénme",
        "vi": "tại sao"
      }
    ],
    "example": {
      "zh": "你想喝什么？",
      "py": "Nǐ xiǎng hē shénme?",
      "vi": "Bạn muốn uống gì?"
    }
  },
  {
    "id": 85,
    "hanzi": "边",
    "pinyin": "biān",
    "pinyinPlain": "bian",
    "tone": 1,
    "meaning": "bên, phía",
    "hanViet": "Biên",
    "group": 3,
    "hsk": 1,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "左边",
        "py": "zuǒbiān",
        "vi": "bên trái"
      },
      {
        "zh": "旁边",
        "py": "pángbiān",
        "vi": "bên cạnh"
      }
    ],
    "example": {
      "zh": "右边是我的学校。",
      "py": "Yòubiān shì wǒ de xuéxiào.",
      "vi": "Bên phải là trường học của tôi."
    }
  },
  {
    "id": 86,
    "hanzi": "作",
    "pinyin": "zuò",
    "pinyinPlain": "zuo",
    "tone": 4,
    "meaning": "làm",
    "hanViet": "Tác",
    "group": 3,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "工作",
        "py": "gōngzuò",
        "vi": "công việc"
      },
      {
        "zh": "作业",
        "py": "zuòyè",
        "vi": "bài tập"
      }
    ],
    "example": {
      "zh": "爸爸在医院工作。",
      "py": "Bàba zài yīyuàn gōngzuò.",
      "vi": "Bố làm việc ở bệnh viện."
    }
  },
  {
    "id": 87,
    "hanzi": "对",
    "pinyin": "duì",
    "pinyinPlain": "dui",
    "tone": 4,
    "meaning": "đúng, đối với",
    "hanViet": "Đối",
    "group": 3,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 5,
    "words": [
      {
        "zh": "对不起",
        "py": "duìbuqǐ",
        "vi": "xin lỗi"
      },
      {
        "zh": "不对",
        "py": "bú duì",
        "vi": "không đúng"
      }
    ],
    "example": {
      "zh": "你答对了！",
      "py": "Nǐ dá duì le!",
      "vi": "Bạn trả lời đúng rồi!"
    }
  },
  {
    "id": 88,
    "hanzi": "开",
    "pinyin": "kāi",
    "pinyinPlain": "kai",
    "tone": 1,
    "meaning": "mở, bắt đầu",
    "hanViet": "Khai",
    "group": 3,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "开心",
        "py": "kāixīn",
        "vi": "vui vẻ"
      },
      {
        "zh": "开车",
        "py": "kāichē",
        "vi": "lái xe"
      }
    ],
    "example": {
      "zh": "请打开窗户。",
      "py": "Qǐng dǎkāi chuānghu.",
      "vi": "Làm ơn mở cửa sổ ra."
    }
  },
  {
    "id": 89,
    "hanzi": "而",
    "pinyin": "ér",
    "pinyinPlain": "er",
    "tone": 2,
    "meaning": "mà, còn",
    "hanViet": "Nhi",
    "group": 3,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "而且",
        "py": "érqiě",
        "vi": "hơn nữa"
      },
      {
        "zh": "然而",
        "py": "rán'ér",
        "vi": "tuy nhiên"
      }
    ],
    "example": {
      "zh": "这件衣服好看而且便宜。",
      "py": "Zhè jiàn yīfu hǎokàn érqiě piányi.",
      "vi": "Chiếc áo này vừa đẹp lại vừa rẻ."
    }
  },
  {
    "id": 90,
    "hanzi": "己",
    "pinyin": "jǐ",
    "pinyinPlain": "ji",
    "tone": 3,
    "meaning": "tự mình, bản thân",
    "hanViet": "Kỷ",
    "group": 3,
    "hsk": 2,
    "topic": "people",
    "strokes": 3,
    "words": [
      {
        "zh": "自己",
        "py": "zìjǐ",
        "vi": "bản thân mình"
      },
      {
        "zh": "知己",
        "py": "zhījǐ",
        "vi": "tri kỷ"
      }
    ],
    "example": {
      "zh": "自己的事情自己做。",
      "py": "Zìjǐ de shìqing zìjǐ zuò.",
      "vi": "Việc của bản thân thì tự mình làm."
    }
  },
  {
    "id": 91,
    "hanzi": "些",
    "pinyin": "xiē",
    "pinyinPlain": "xie",
    "tone": 1,
    "meaning": "một vài",
    "hanViet": "Ta",
    "group": 3,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 8,
    "words": [
      {
        "zh": "一些",
        "py": "yìxiē",
        "vi": "một ít"
      },
      {
        "zh": "这些",
        "py": "zhèxiē",
        "vi": "những cái này"
      }
    ],
    "example": {
      "zh": "我买了一些水果。",
      "py": "Wǒ mǎi le yìxiē shuǐguǒ.",
      "vi": "Tôi mua một ít hoa quả."
    }
  },
  {
    "id": 92,
    "hanzi": "现",
    "pinyin": "xiàn",
    "pinyinPlain": "xian",
    "tone": 4,
    "meaning": "xuất hiện, hiện tại",
    "hanViet": "Hiện",
    "group": 3,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 8,
    "words": [
      {
        "zh": "现在",
        "py": "xiànzài",
        "vi": "bây giờ"
      },
      {
        "zh": "发现",
        "py": "fāxiàn",
        "vi": "phát hiện"
      }
    ],
    "example": {
      "zh": "现在几点了？",
      "py": "Xiànzài jǐ diǎn le?",
      "vi": "Bây giờ là mấy giờ rồi?"
    }
  },
  {
    "id": 93,
    "hanzi": "山",
    "pinyin": "shān",
    "pinyinPlain": "shan",
    "tone": 1,
    "meaning": "núi",
    "hanViet": "Sơn",
    "group": 3,
    "hsk": 1,
    "topic": "nature",
    "strokes": 3,
    "words": [
      {
        "zh": "爬山",
        "py": "páshān",
        "vi": "leo núi"
      },
      {
        "zh": "高山",
        "py": "gāoshān",
        "vi": "núi cao"
      }
    ],
    "example": {
      "zh": "周末我们去爬山吧。",
      "py": "Zhōumò wǒmen qù páshān ba.",
      "vi": "Cuối tuần chúng ta đi leo núi nhé."
    }
  },
  {
    "id": 94,
    "hanzi": "民",
    "pinyin": "mín",
    "pinyinPlain": "min",
    "tone": 2,
    "meaning": "người dân",
    "hanViet": "Dân",
    "group": 3,
    "hsk": 3,
    "topic": "people",
    "strokes": 5,
    "words": [
      {
        "zh": "人民",
        "py": "rénmín",
        "vi": "nhân dân"
      },
      {
        "zh": "农民",
        "py": "nóngmín",
        "vi": "nông dân"
      }
    ],
    "example": {
      "zh": "这里的人民很友好。",
      "py": "Zhèlǐ de rénmín hěn yǒuhǎo.",
      "vi": "Người dân ở đây rất thân thiện."
    }
  },
  {
    "id": 95,
    "hanzi": "候",
    "pinyin": "hòu",
    "pinyinPlain": "hou",
    "tone": 4,
    "meaning": "chờ, thời gian",
    "hanViet": "Hậu",
    "group": 3,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 10,
    "words": [
      {
        "zh": "时候",
        "py": "shíhou",
        "vi": "lúc, khi"
      },
      {
        "zh": "气候",
        "py": "qìhòu",
        "vi": "khí hậu"
      }
    ],
    "example": {
      "zh": "小的时候我住在乡下。",
      "py": "Xiǎo de shíhou wǒ zhù zài xiāngxià.",
      "vi": "Hồi nhỏ tôi sống ở quê."
    }
  },
  {
    "id": 96,
    "hanzi": "经",
    "pinyin": "jīng",
    "pinyinPlain": "jing",
    "tone": 1,
    "meaning": "trải qua, đã",
    "hanViet": "Kinh",
    "group": 3,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "已经",
        "py": "yǐjīng",
        "vi": "đã"
      },
      {
        "zh": "经常",
        "py": "jīngcháng",
        "vi": "thường xuyên"
      }
    ],
    "example": {
      "zh": "我经常去公园跑步。",
      "py": "Wǒ jīngcháng qù gōngyuán pǎobù.",
      "vi": "Tôi thường xuyên ra công viên chạy bộ."
    }
  },
  {
    "id": 97,
    "hanzi": "发",
    "pinyin": "fā",
    "pinyinPlain": "fa",
    "tone": 1,
    "meaning": "nảy mầm, mọc, phát",
    "hanViet": "Phát",
    "group": 3,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "发现",
        "py": "fāxiàn",
        "vi": "phát hiện"
      },
      {
        "zh": "出发",
        "py": "chūfā",
        "vi": "xuất phát"
      }
    ],
    "example": {
      "zh": "我们明天早上出发。",
      "py": "Wǒmen míngtiān zǎoshang chūfā.",
      "vi": "Sáng mai chúng ta xuất phát."
    }
  },
  {
    "id": 98,
    "hanzi": "工",
    "pinyin": "gōng",
    "pinyinPlain": "gong",
    "tone": 1,
    "meaning": "công việc",
    "hanViet": "Công",
    "group": 3,
    "hsk": 1,
    "topic": "people",
    "strokes": 3,
    "words": [
      {
        "zh": "工作",
        "py": "gōngzuò",
        "vi": "công việc"
      },
      {
        "zh": "工人",
        "py": "gōngrén",
        "vi": "công nhân"
      }
    ],
    "example": {
      "zh": "你的工作忙吗？",
      "py": "Nǐ de gōngzuò máng ma?",
      "vi": "Công việc của bạn có bận không?"
    }
  },
  {
    "id": 99,
    "hanzi": "向",
    "pinyin": "xiàng",
    "pinyinPlain": "xiang",
    "tone": 4,
    "meaning": "hướng về",
    "hanViet": "Hướng",
    "group": 3,
    "hsk": 2,
    "topic": "places",
    "strokes": 6,
    "words": [
      {
        "zh": "方向",
        "py": "fāngxiàng",
        "vi": "phương hướng"
      },
      {
        "zh": "向前",
        "py": "xiàng qián",
        "vi": "hướng về trước"
      }
    ],
    "example": {
      "zh": "一直向前走就是银行。",
      "py": "Yìzhí xiàng qián zǒu jiùshì yínháng.",
      "vi": "Cứ đi thẳng về phía trước là ngân hàng."
    }
  },
  {
    "id": 100,
    "hanzi": "事",
    "pinyin": "shì",
    "pinyinPlain": "shi",
    "tone": 4,
    "meaning": "việc, sự việc",
    "hanViet": "Sự",
    "group": 3,
    "hsk": 2,
    "topic": "people",
    "strokes": 8,
    "words": [
      {
        "zh": "事情",
        "py": "shìqing",
        "vi": "sự việc"
      },
      {
        "zh": "故事",
        "py": "gùshi",
        "vi": "câu chuyện"
      }
    ],
    "example": {
      "zh": "今天我有很多事要做。",
      "py": "Jīntiān wǒ yǒu hěn duō shì yào zuò.",
      "vi": "Hôm nay tôi có rất nhiều việc phải làm."
    }
  },
  {
    "id": 101,
    "hanzi": "命",
    "pinyin": "mìng",
    "pinyinPlain": "ming",
    "tone": 4,
    "meaning": "sinh mệnh",
    "hanViet": "Mệnh",
    "group": 3,
    "hsk": 3,
    "topic": "people",
    "strokes": 8,
    "words": [
      {
        "zh": "生命",
        "py": "shēngmìng",
        "vi": "sinh mệnh"
      },
      {
        "zh": "命令",
        "py": "mìnglìng",
        "vi": "mệnh lệnh"
      }
    ],
    "example": {
      "zh": "水对生命很重要。",
      "py": "Shuǐ duì shēngmìng hěn zhòngyào.",
      "vi": "Nước rất quan trọng đối với sự sống."
    }
  },
  {
    "id": 102,
    "hanzi": "给",
    "pinyin": "gěi",
    "pinyinPlain": "gei",
    "tone": 3,
    "meaning": "cho, đưa cho",
    "hanViet": "Cấp",
    "group": 3,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "送给",
        "py": "sònggěi",
        "vi": "tặng cho"
      },
      {
        "zh": "交给",
        "py": "jiāogěi",
        "vi": "giao cho"
      }
    ],
    "example": {
      "zh": "请你给我一杯水。",
      "py": "Qǐng nǐ gěi wǒ yì bēi shuǐ.",
      "vi": "Làm ơn cho tôi một cốc nước."
    }
  },
  {
    "id": 103,
    "hanzi": "长",
    "pinyin": "zhǎng",
    "pinyinPlain": "zhang",
    "tone": 3,
    "meaning": "lớn lên / cháng: dài",
    "hanViet": "Trưởng / Trường",
    "group": 3,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 4,
    "words": [
      {
        "zh": "长大",
        "py": "zhǎngdà",
        "vi": "lớn lên"
      },
      {
        "zh": "很长",
        "py": "hěn cháng",
        "vi": "rất dài"
      }
    ],
    "example": {
      "zh": "这条河很长。",
      "py": "Zhè tiáo hé hěn cháng.",
      "vi": "Con sông này rất dài."
    }
  },
  {
    "id": 104,
    "hanzi": "水",
    "pinyin": "shuǐ",
    "pinyinPlain": "shui",
    "tone": 3,
    "meaning": "nước",
    "hanViet": "Thủy",
    "group": 3,
    "hsk": 1,
    "topic": "food",
    "strokes": 4,
    "words": [
      {
        "zh": "水果",
        "py": "shuǐguǒ",
        "vi": "hoa quả"
      },
      {
        "zh": "喝水",
        "py": "hē shuǐ",
        "vi": "uống nước"
      }
    ],
    "example": {
      "zh": "多喝热水对身体好。",
      "py": "Duō hē rèshuǐ duì shēntǐ hǎo.",
      "vi": "Uống nhiều nước ấm tốt cho sức khỏe."
    }
  },
  {
    "id": 105,
    "hanzi": "几",
    "pinyin": "jǐ",
    "pinyinPlain": "ji",
    "tone": 3,
    "meaning": "mấy, bao nhiêu",
    "hanViet": "Kỷ",
    "group": 3,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 2,
    "words": [
      {
        "zh": "几个",
        "py": "jǐ gè",
        "vi": "mấy cái"
      },
      {
        "zh": "几点",
        "py": "jǐ diǎn",
        "vi": "mấy giờ"
      }
    ],
    "example": {
      "zh": "你家有几口人？",
      "py": "Nǐ jiā yǒu jǐ kǒu rén?",
      "vi": "Nhà bạn có mấy người?"
    }
  },
  {
    "id": 106,
    "hanzi": "义",
    "pinyin": "yì",
    "pinyinPlain": "yi",
    "tone": 4,
    "meaning": "nghĩa",
    "hanViet": "Nghĩa",
    "group": 4,
    "hsk": 3,
    "topic": "people",
    "strokes": 3,
    "words": [
      {
        "zh": "意义",
        "py": "yìyì",
        "vi": "ý nghĩa"
      },
      {
        "zh": "正义",
        "py": "zhèngyì",
        "vi": "chính nghĩa"
      }
    ],
    "example": {
      "zh": "这件事很有意义。",
      "py": "Zhè jiàn shì hěn yǒu yìyì.",
      "vi": "Việc này rất có ý nghĩa."
    }
  },
  {
    "id": 107,
    "hanzi": "三",
    "pinyin": "sān",
    "pinyinPlain": "san",
    "tone": 1,
    "meaning": "ba",
    "hanViet": "Tam",
    "group": 4,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 3,
    "words": [
      {
        "zh": "三月",
        "py": "sānyuè",
        "vi": "tháng Ba"
      },
      {
        "zh": "三天",
        "py": "sān tiān",
        "vi": "ba ngày"
      }
    ],
    "example": {
      "zh": "我有三本中文书。",
      "py": "Wǒ yǒu sān běn Zhōngwén shū.",
      "vi": "Tôi có ba quyển sách tiếng Trung."
    }
  },
  {
    "id": 108,
    "hanzi": "声",
    "pinyin": "shēng",
    "pinyinPlain": "sheng",
    "tone": 1,
    "meaning": "âm thanh",
    "hanViet": "Thanh",
    "group": 4,
    "hsk": 2,
    "topic": "nature",
    "strokes": 7,
    "words": [
      {
        "zh": "声音",
        "py": "shēngyīn",
        "vi": "âm thanh"
      },
      {
        "zh": "大声",
        "py": "dàshēng",
        "vi": "to tiếng"
      }
    ],
    "example": {
      "zh": "请大家大声读。",
      "py": "Qǐng dàjiā dàshēng dú.",
      "vi": "Xin mọi người đọc to lên."
    }
  },
  {
    "id": 109,
    "hanzi": "于",
    "pinyin": "yú",
    "pinyinPlain": "yu",
    "tone": 2,
    "meaning": "ở, tại",
    "hanViet": "Vu",
    "group": 4,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "关于",
        "py": "guānyú",
        "vi": "về (chủ đề)"
      },
      {
        "zh": "终于",
        "py": "zhōngyú",
        "vi": "cuối cùng"
      }
    ],
    "example": {
      "zh": "这是一本关于历史的书。",
      "py": "Zhè shì yì běn guānyú lìshǐ de shū.",
      "vi": "Đây là một quyển sách về lịch sử."
    }
  },
  {
    "id": 110,
    "hanzi": "高",
    "pinyin": "gāo",
    "pinyinPlain": "gao",
    "tone": 1,
    "meaning": "cao",
    "hanViet": "Cao",
    "group": 4,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "高兴",
        "py": "gāoxìng",
        "vi": "vui vẻ"
      },
      {
        "zh": "很高",
        "py": "hěn gāo",
        "vi": "rất cao"
      }
    ],
    "example": {
      "zh": "这座山非常高。",
      "py": "Zhè zuò shān fēicháng gāo.",
      "vi": "Ngọn núi này vô cùng cao."
    }
  },
  {
    "id": 111,
    "hanzi": "正",
    "pinyin": "zhèng",
    "pinyinPlain": "zheng",
    "tone": 4,
    "meaning": "ngay ngắn, đang",
    "hanViet": "Chính",
    "group": 4,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "正在",
        "py": "zhèngzài",
        "vi": "đang"
      },
      {
        "zh": "正好",
        "py": "zhènghǎo",
        "vi": "vừa khéo"
      }
    ],
    "example": {
      "zh": "他正在写作业呢。",
      "py": "Tā zhèngzài xiě zuòyè ne.",
      "vi": "Cậu ấy đang làm bài tập."
    }
  },
  {
    "id": 112,
    "hanzi": "妈",
    "pinyin": "mā",
    "pinyinPlain": "ma",
    "tone": 1,
    "meaning": "mẹ",
    "hanViet": "Ma",
    "group": 4,
    "hsk": 1,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "妈妈",
        "py": "māma",
        "vi": "mẹ"
      }
    ],
    "example": {
      "zh": "妈妈做的饭最好吃。",
      "py": "Māma zuò de fàn zuì hǎochī.",
      "vi": "Cơm mẹ nấu là ngon nhất."
    }
  },
  {
    "id": 113,
    "hanzi": "手",
    "pinyin": "shǒu",
    "pinyinPlain": "shou",
    "tone": 3,
    "meaning": "tay",
    "hanViet": "Thủ",
    "group": 4,
    "hsk": 1,
    "topic": "body",
    "strokes": 4,
    "words": [
      {
        "zh": "手机",
        "py": "shǒujī",
        "vi": "điện thoại"
      },
      {
        "zh": "洗手",
        "py": "xǐshǒu",
        "vi": "rửa tay"
      }
    ],
    "example": {
      "zh": "饭前要洗手。",
      "py": "Fànqián yào xǐshǒu.",
      "vi": "Trước khi ăn phải rửa tay."
    }
  },
  {
    "id": 114,
    "hanzi": "知",
    "pinyin": "zhī",
    "pinyinPlain": "zhi",
    "tone": 1,
    "meaning": "biết, hiểu",
    "hanViet": "Tri",
    "group": 4,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "知道",
        "py": "zhīdào",
        "vi": "biết"
      },
      {
        "zh": "知识",
        "py": "zhīshi",
        "vi": "kiến thức"
      }
    ],
    "example": {
      "zh": "你知道怎么去车站吗？",
      "py": "Nǐ zhīdào zěnme qù chēzhàn ma?",
      "vi": "Bạn có biết làm sao đi đến bến xe không?"
    }
  },
  {
    "id": 115,
    "hanzi": "理",
    "pinyin": "lǐ",
    "pinyinPlain": "li",
    "tone": 3,
    "meaning": "sắp xếp, lý lẽ",
    "hanViet": "Lý",
    "group": 4,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 11,
    "words": [
      {
        "zh": "理解",
        "py": "lǐjiě",
        "vi": "hiểu rõ"
      },
      {
        "zh": "经理",
        "py": "jīnglǐ",
        "vi": "giám đốc"
      }
    ],
    "example": {
      "zh": "我完全理解你的意思。",
      "py": "Wǒ wánquán lǐjiě nǐ de yìsi.",
      "vi": "Tôi hoàn toàn hiểu ý của bạn."
    }
  },
  {
    "id": 116,
    "hanzi": "眼",
    "pinyin": "yǎn",
    "pinyinPlain": "yan",
    "tone": 3,
    "meaning": "mắt",
    "hanViet": "Nhãn",
    "group": 4,
    "hsk": 2,
    "topic": "body",
    "strokes": 11,
    "words": [
      {
        "zh": "眼睛",
        "py": "yǎnjing",
        "vi": "đôi mắt"
      },
      {
        "zh": "眼镜",
        "py": "yǎnjìng",
        "vi": "kính mắt"
      }
    ],
    "example": {
      "zh": "她的眼睛很大。",
      "py": "Tā de yǎnjing hěn dà.",
      "vi": "Đôi mắt của cô ấy rất to."
    }
  },
  {
    "id": 117,
    "hanzi": "志",
    "pinyin": "zhì",
    "pinyinPlain": "zhi",
    "tone": 4,
    "meaning": "ý chí",
    "hanViet": "Chí",
    "group": 4,
    "hsk": 3,
    "topic": "people",
    "strokes": 7,
    "words": [
      {
        "zh": "同志",
        "py": "tóngzhì",
        "vi": "đồng chí"
      },
      {
        "zh": "杂志",
        "py": "zázhì",
        "vi": "tạp chí"
      }
    ],
    "example": {
      "zh": "我喜欢看这本杂志。",
      "py": "Wǒ xǐhuan kàn zhè běn zázhì.",
      "vi": "Tôi thích đọc quyển tạp chí này."
    }
  },
  {
    "id": 118,
    "hanzi": "点",
    "pinyin": "diǎn",
    "pinyinPlain": "dian",
    "tone": 3,
    "meaning": "điểm, chấm, giờ",
    "hanViet": "Điểm",
    "group": 4,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 9,
    "words": [
      {
        "zh": "一点儿",
        "py": "yìdiǎnr",
        "vi": "một chút"
      },
      {
        "zh": "几点",
        "py": "jǐ diǎn",
        "vi": "mấy giờ"
      }
    ],
    "example": {
      "zh": "现在八点半。",
      "py": "Xiànzài bā diǎn bàn.",
      "vi": "Bây giờ là 8 giờ rưỡi."
    }
  },
  {
    "id": 119,
    "hanzi": "心",
    "pinyin": "xīn",
    "pinyinPlain": "xin",
    "tone": 1,
    "meaning": "tim, lòng",
    "hanViet": "Tâm",
    "group": 4,
    "hsk": 2,
    "topic": "body",
    "strokes": 4,
    "words": [
      {
        "zh": "开心",
        "py": "kāixīn",
        "vi": "vui vẻ"
      },
      {
        "zh": "小心",
        "py": "xiǎoxīn",
        "vi": "cẩn thận"
      }
    ],
    "example": {
      "zh": "路上小心！",
      "py": "Lùshang xiǎoxīn!",
      "vi": "Đi đường cẩn thận nhé!"
    }
  },
  {
    "id": 120,
    "hanzi": "战",
    "pinyin": "zhàn",
    "pinyinPlain": "zhan",
    "tone": 4,
    "meaning": "chiến đấu",
    "hanViet": "Chiến",
    "group": 4,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "挑战",
        "py": "tiǎozhàn",
        "vi": "thử thách"
      },
      {
        "zh": "战争",
        "py": "zhànzhēng",
        "vi": "chiến tranh"
      }
    ],
    "example": {
      "zh": "这是一个新的挑战。",
      "py": "Zhè shì yí gè xīn de tiǎozhàn.",
      "vi": "Đây là một thử thách mới."
    }
  },
  {
    "id": 121,
    "hanzi": "二",
    "pinyin": "èr",
    "pinyinPlain": "er",
    "tone": 4,
    "meaning": "hai",
    "hanViet": "Nhị",
    "group": 4,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 2,
    "words": [
      {
        "zh": "二月",
        "py": "èryuè",
        "vi": "tháng Hai"
      },
      {
        "zh": "十二",
        "py": "shí'èr",
        "vi": "mười hai"
      }
    ],
    "example": {
      "zh": "今天是二月十日。",
      "py": "Jīntiān shì èryuè shírì.",
      "vi": "Hôm nay là ngày 10 tháng 2."
    }
  },
  {
    "id": 122,
    "hanzi": "问",
    "pinyin": "wèn",
    "pinyinPlain": "wen",
    "tone": 4,
    "meaning": "hỏi",
    "hanViet": "Vấn",
    "group": 4,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "问题",
        "py": "wèntí",
        "vi": "câu hỏi, vấn đề"
      },
      {
        "zh": "请问",
        "py": "qǐngwèn",
        "vi": "xin hỏi"
      }
    ],
    "example": {
      "zh": "请问，洗手间在哪儿？",
      "py": "Qǐngwèn, xǐshǒujiān zài nǎr?",
      "vi": "Xin hỏi nhà vệ sinh ở đâu?"
    }
  },
  {
    "id": 123,
    "hanzi": "但",
    "pinyin": "dàn",
    "pinyinPlain": "dan",
    "tone": 4,
    "meaning": "nhưng, chỉ là",
    "hanViet": "Đãn",
    "group": 4,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "但是",
        "py": "dànshì",
        "vi": "nhưng mà"
      },
      {
        "zh": "不但",
        "py": "búdàn",
        "vi": "không những"
      }
    ],
    "example": {
      "zh": "虽然很累，但是很开心。",
      "py": "Suīrán hěn lèi, dànshì hěn kāixīn.",
      "vi": "Tuy rất mệt nhưng rất vui."
    }
  },
  {
    "id": 124,
    "hanzi": "身",
    "pinyin": "shēn",
    "pinyinPlain": "shen",
    "tone": 1,
    "meaning": "thân, cơ thể",
    "hanViet": "Thân",
    "group": 4,
    "hsk": 1,
    "topic": "body",
    "strokes": 7,
    "words": [
      {
        "zh": "身体",
        "py": "shēntǐ",
        "vi": "cơ thể, sức khỏe"
      },
      {
        "zh": "身边",
        "py": "shēnbiān",
        "vi": "bên cạnh"
      }
    ],
    "example": {
      "zh": "祝你身体健康！",
      "py": "Zhù nǐ shēntǐ jiànkāng!",
      "vi": "Chúc bạn mạnh khỏe!"
    }
  },
  {
    "id": 125,
    "hanzi": "方",
    "pinyin": "fāng",
    "pinyinPlain": "fang",
    "tone": 1,
    "meaning": "phương, phía",
    "hanViet": "Phương",
    "group": 4,
    "hsk": 2,
    "topic": "places",
    "strokes": 4,
    "words": [
      {
        "zh": "地方",
        "py": "dìfang",
        "vi": "nơi chốn"
      },
      {
        "zh": "方便",
        "py": "fāngbiàn",
        "vi": "thuận tiện"
      }
    ],
    "example": {
      "zh": "坐地铁很方便。",
      "py": "Zuò dìtiě hěn fāngbiàn.",
      "vi": "Đi tàu điện ngầm rất tiện lợi."
    }
  },
  {
    "id": 126,
    "hanzi": "实",
    "pinyin": "shí",
    "pinyinPlain": "shi",
    "tone": 2,
    "meaning": "quả, thật",
    "hanViet": "Thực",
    "group": 4,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 8,
    "words": [
      {
        "zh": "其实",
        "py": "qíshí",
        "vi": "thật ra"
      },
      {
        "zh": "实在",
        "py": "shízài",
        "vi": "thật sự"
      }
    ],
    "example": {
      "zh": "其实汉语不难学。",
      "py": "Qíshí Hànyǔ bù nán xué.",
      "vi": "Thật ra tiếng Hán không khó học đâu."
    }
  },
  {
    "id": 127,
    "hanzi": "吃",
    "pinyin": "chī",
    "pinyinPlain": "chi",
    "tone": 1,
    "meaning": "ăn",
    "hanViet": "Khiết",
    "group": 4,
    "hsk": 1,
    "topic": "food",
    "strokes": 6,
    "words": [
      {
        "zh": "吃饭",
        "py": "chīfàn",
        "vi": "ăn cơm"
      },
      {
        "zh": "好吃",
        "py": "hǎochī",
        "vi": "ngon"
      }
    ],
    "example": {
      "zh": "中午我们吃米饭和青菜。",
      "py": "Zhōngwǔ wǒmen chī mǐfàn hé qīngcài.",
      "vi": "Buổi trưa chúng tôi ăn cơm và rau xanh."
    }
  },
  {
    "id": 128,
    "hanzi": "做",
    "pinyin": "zuò",
    "pinyinPlain": "zuo",
    "tone": 4,
    "meaning": "làm",
    "hanViet": "Tố",
    "group": 4,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 11,
    "words": [
      {
        "zh": "做饭",
        "py": "zuòfàn",
        "vi": "nấu cơm"
      },
      {
        "zh": "做事",
        "py": "zuòshì",
        "vi": "làm việc"
      }
    ],
    "example": {
      "zh": "你在做什么呢？",
      "py": "Nǐ zài zuò shénme ne?",
      "vi": "Bạn đang làm gì thế?"
    }
  },
  {
    "id": 129,
    "hanzi": "叫",
    "pinyin": "jiào",
    "pinyinPlain": "jiao",
    "tone": 4,
    "meaning": "gọi, kêu",
    "hanViet": "Khiếu",
    "group": 4,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "叫做",
        "py": "jiàozuò",
        "vi": "gọi là"
      },
      {
        "zh": "大叫",
        "py": "dàjiào",
        "vi": "la to"
      }
    ],
    "example": {
      "zh": "我叫小明。",
      "py": "Wǒ jiào Xiǎomíng.",
      "vi": "Tôi tên là Tiểu Minh."
    }
  },
  {
    "id": 130,
    "hanzi": "当",
    "pinyin": "dāng",
    "pinyinPlain": "dang",
    "tone": 1,
    "meaning": "làm, đảm nhiệm",
    "hanViet": "Đương",
    "group": 4,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "当然",
        "py": "dāngrán",
        "vi": "đương nhiên"
      },
      {
        "zh": "当时",
        "py": "dāngshí",
        "vi": "lúc đó"
      }
    ],
    "example": {
      "zh": "我长大想当老师。",
      "py": "Wǒ zhǎngdà xiǎng dāng lǎoshī.",
      "vi": "Lớn lên tôi muốn làm giáo viên."
    }
  },
  {
    "id": 131,
    "hanzi": "住",
    "pinyin": "zhù",
    "pinyinPlain": "zhu",
    "tone": 4,
    "meaning": "ở, cư trú",
    "hanViet": "Trú",
    "group": 4,
    "hsk": 1,
    "topic": "home",
    "strokes": 7,
    "words": [
      {
        "zh": "记住",
        "py": "jìzhù",
        "vi": "nhớ kỹ"
      },
      {
        "zh": "住房",
        "py": "zhùfáng",
        "vi": "nhà ở"
      }
    ],
    "example": {
      "zh": "你住在哪里？",
      "py": "Nǐ zhù zài nǎlǐ?",
      "vi": "Bạn sống ở đâu?"
    }
  },
  {
    "id": 132,
    "hanzi": "听",
    "pinyin": "tīng",
    "pinyinPlain": "ting",
    "tone": 1,
    "meaning": "nghe",
    "hanViet": "Thính",
    "group": 4,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "听见",
        "py": "tīngjiàn",
        "vi": "nghe thấy"
      },
      {
        "zh": "听说",
        "py": "tīngshuō",
        "vi": "nghe nói"
      }
    ],
    "example": {
      "zh": "我喜欢听音乐。",
      "py": "Wǒ xǐhuan tīng yīnyuè.",
      "vi": "Tôi thích nghe nhạc."
    }
  },
  {
    "id": 133,
    "hanzi": "革",
    "pinyin": "gé",
    "pinyinPlain": "ge",
    "tone": 2,
    "meaning": "da, cải cách",
    "hanViet": "Cách",
    "group": 4,
    "hsk": 3,
    "topic": "home",
    "strokes": 9,
    "words": [
      {
        "zh": "改革",
        "py": "gǎigé",
        "vi": "cải cách"
      },
      {
        "zh": "皮革",
        "py": "pígé",
        "vi": "da thuộc"
      }
    ],
    "example": {
      "zh": "这双鞋是真皮的。",
      "py": "Zhè shuāng xié shì zhēnpí de.",
      "vi": "Đôi giày này làm bằng da thật."
    }
  },
  {
    "id": 134,
    "hanzi": "打",
    "pinyin": "dǎ",
    "pinyinPlain": "da",
    "tone": 3,
    "meaning": "đánh, làm",
    "hanViet": "Đả",
    "group": 4,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "打电话",
        "py": "dǎ diànhuà",
        "vi": "gọi điện thoại"
      },
      {
        "zh": "打球",
        "py": "dǎqiú",
        "vi": "chơi bóng"
      }
    ],
    "example": {
      "zh": "下午我们去打球吧。",
      "py": "Xiàwǔ wǒmen qù dǎqiú ba.",
      "vi": "Chiều nay chúng ta đi chơi bóng nhé."
    }
  },
  {
    "id": 135,
    "hanzi": "呢",
    "pinyin": "ne",
    "pinyinPlain": "ne",
    "tone": 0,
    "meaning": "trợ từ",
    "hanViet": "Ni",
    "group": 4,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "你呢",
        "py": "nǐ ne",
        "vi": "còn bạn thì sao?"
      },
      {
        "zh": "在哪儿呢",
        "py": "zài nǎr ne",
        "vi": "đang ở đâu thế?"
      }
    ],
    "example": {
      "zh": "我很好，你呢？",
      "py": "Wǒ hěn hǎo, nǐ ne?",
      "vi": "Tôi rất khỏe, còn bạn thì sao?"
    }
  },
  {
    "id": 136,
    "hanzi": "真",
    "pinyin": "zhēn",
    "pinyinPlain": "zhen",
    "tone": 1,
    "meaning": "thật, thật sự",
    "hanViet": "Chân",
    "group": 4,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "认真",
        "py": "rènzhēn",
        "vi": "chăm chỉ"
      },
      {
        "zh": "真的",
        "py": "zhēnde",
        "vi": "thật đấy"
      }
    ],
    "example": {
      "zh": "今天真热啊！",
      "py": "Jīntiān zhēn rè a!",
      "vi": "Hôm nay thật sự nóng quá!"
    }
  },
  {
    "id": 137,
    "hanzi": "党",
    "pinyin": "dǎng",
    "pinyinPlain": "dang",
    "tone": 3,
    "meaning": "phe, nhóm, đảng",
    "hanViet": "Đảng",
    "group": 4,
    "hsk": 3,
    "topic": "people",
    "strokes": 10,
    "words": [
      {
        "zh": "党员",
        "py": "dǎngyuán",
        "vi": "đảng viên"
      }
    ],
    "example": {
      "zh": "大家是一个团队。",
      "py": "Dàjiā shì yí gè tuánduì.",
      "vi": "Mọi người là một tập thể."
    }
  },
  {
    "id": 138,
    "hanzi": "全",
    "pinyin": "quán",
    "pinyinPlain": "quan",
    "tone": 2,
    "meaning": "toàn bộ",
    "hanViet": "Toàn",
    "group": 4,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "全部",
        "py": "quánbù",
        "vi": "toàn bộ"
      },
      {
        "zh": "安全",
        "py": "ānquán",
        "vi": "an toàn"
      }
    ],
    "example": {
      "zh": "全家人都很开心。",
      "py": "Quánjiā rén dōu hěn kāixīn.",
      "vi": "Cả nhà ai cũng rất vui."
    }
  },
  {
    "id": 139,
    "hanzi": "才",
    "pinyin": "cái",
    "pinyinPlain": "cai",
    "tone": 2,
    "meaning": "mới, chỉ mới",
    "hanViet": "Tài",
    "group": 4,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "刚才",
        "py": "gāngcái",
        "vi": "vừa nãy"
      },
      {
        "zh": "人才",
        "py": "réncái",
        "vi": "nhân tài"
      }
    ],
    "example": {
      "zh": "他十点才起床。",
      "py": "Tā shí diǎn cái qǐchuáng.",
      "vi": "Tận 10 giờ cậu ấy mới thức dậy."
    }
  },
  {
    "id": 140,
    "hanzi": "四",
    "pinyin": "sì",
    "pinyinPlain": "si",
    "tone": 4,
    "meaning": "bốn",
    "hanViet": "Tứ",
    "group": 4,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 5,
    "words": [
      {
        "zh": "四季",
        "py": "sìjì",
        "vi": "bốn mùa"
      },
      {
        "zh": "四月",
        "py": "sìyuè",
        "vi": "tháng Tư"
      }
    ],
    "example": {
      "zh": "一年有春夏秋冬四个季节。",
      "py": "Yì nián yǒu chūn xià qiū dōng sì gè jìjié.",
      "vi": "Một năm có bốn mùa xuân hạ thu đông."
    }
  },
  {
    "id": 141,
    "hanzi": "已",
    "pinyin": "yǐ",
    "pinyinPlain": "yi",
    "tone": 3,
    "meaning": "đã, rồi",
    "hanViet": "Dĩ",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "已经",
        "py": "yǐjīng",
        "vi": "đã, rồi"
      }
    ],
    "example": {
      "zh": "我已经学完第一课了。",
      "py": "Wǒ yǐjīng xuéwán dì-yī kè le.",
      "vi": "Tôi đã học xong bài 1 rồi."
    }
  },
  {
    "id": 142,
    "hanzi": "所",
    "pinyin": "suǒ",
    "pinyinPlain": "suo",
    "tone": 3,
    "meaning": "nơi, chỗ",
    "hanViet": "Sở",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "所以",
        "py": "suǒyǐ",
        "vi": "cho nên"
      },
      {
        "zh": "所有",
        "py": "suǒyǒu",
        "vi": "tất cả"
      }
    ],
    "example": {
      "zh": "因为下雨，所以我没去。",
      "py": "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.",
      "vi": "Vì trời mưa nên tôi không đi."
    }
  },
  {
    "id": 143,
    "hanzi": "敌",
    "pinyin": "dí",
    "pinyinPlain": "di",
    "tone": 2,
    "meaning": "kẻ thù, đối lập",
    "hanViet": "Địch",
    "group": 5,
    "hsk": 3,
    "topic": "people",
    "strokes": 10,
    "words": [
      {
        "zh": "敌人",
        "py": "dírén",
        "vi": "kẻ thù"
      },
      {
        "zh": "无敌",
        "py": "wúdí",
        "vi": "vô địch"
      }
    ],
    "example": {
      "zh": "他是一个很强的对手。",
      "py": "Tā shì yí gè hěn qiáng de duìshǒu.",
      "vi": "Anh ấy là một đối thủ rất mạnh."
    }
  },
  {
    "id": 144,
    "hanzi": "之",
    "pinyin": "zhī",
    "pinyinPlain": "zhi",
    "tone": 1,
    "meaning": "của, uốn lượn",
    "hanViet": "Chi",
    "group": 5,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 3,
    "words": [
      {
        "zh": "之前",
        "py": "zhīqián",
        "vi": "trước khi"
      },
      {
        "zh": "之后",
        "py": "zhīhòu",
        "vi": "sau khi"
      }
    ],
    "example": {
      "zh": "睡觉之前我喜欢看书。",
      "py": "Shuìjiào zhīqián wǒ xǐhuan kànshū.",
      "vi": "Trước khi ngủ tôi thích đọc sách."
    }
  },
  {
    "id": 145,
    "hanzi": "最",
    "pinyin": "zuì",
    "pinyinPlain": "zui",
    "tone": 4,
    "meaning": "nhất",
    "hanViet": "Tối",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 12,
    "words": [
      {
        "zh": "最好",
        "py": "zuìhǎo",
        "vi": "tốt nhất"
      },
      {
        "zh": "最近",
        "py": "zuìjìn",
        "vi": "gần đây"
      }
    ],
    "example": {
      "zh": "我最喜欢吃芒果。",
      "py": "Wǒ zuì xǐhuan chī mángguǒ.",
      "vi": "Tôi thích ăn xoài nhất."
    }
  },
  {
    "id": 146,
    "hanzi": "总",
    "pinyin": "zǒng",
    "pinyinPlain": "zong",
    "tone": 3,
    "meaning": "tổng, toàn bộ",
    "hanViet": "Tổng",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 9,
    "words": [
      {
        "zh": "总是",
        "py": "zǒngshì",
        "vi": "luôn luôn"
      },
      {
        "zh": "总结",
        "py": "zǒngjié",
        "vi": "tổng kết"
      }
    ],
    "example": {
      "zh": "他总是很早到学校。",
      "py": "Tā zǒngshì hěn zǎo dào xuéxiào.",
      "vi": "Cậu ấy luôn luôn đến trường rất sớm."
    }
  },
  {
    "id": 147,
    "hanzi": "条",
    "pinyin": "tiáo",
    "pinyinPlain": "tiao",
    "tone": 2,
    "meaning": "dải, sợi (lượng từ)",
    "hanViet": "Điều",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "一条鱼",
        "py": "yì tiáo yú",
        "vi": "một con cá"
      },
      {
        "zh": "一条路",
        "py": "yì tiáo lù",
        "vi": "một con đường"
      }
    ],
    "example": {
      "zh": "河里有一条小鱼。",
      "py": "Hé lǐ yǒu yì tiáo xiǎo yú.",
      "vi": "Dưới sông có một con cá nhỏ."
    }
  },
  {
    "id": 148,
    "hanzi": "白",
    "pinyin": "bái",
    "pinyinPlain": "bai",
    "tone": 2,
    "meaning": "trắng",
    "hanViet": "Bạch",
    "group": 5,
    "hsk": 1,
    "topic": "colors",
    "strokes": 5,
    "words": [
      {
        "zh": "白色",
        "py": "báisè",
        "vi": "màu trắng"
      },
      {
        "zh": "明白",
        "py": "míngbai",
        "vi": "hiểu rõ"
      }
    ],
    "example": {
      "zh": "天上有白色的云。",
      "py": "Tiānshàng yǒu báisè de yún.",
      "vi": "Trên trời có những đám mây trắng."
    }
  },
  {
    "id": 149,
    "hanzi": "话",
    "pinyin": "huà",
    "pinyinPlain": "hua",
    "tone": 4,
    "meaning": "lời nói",
    "hanViet": "Thoại",
    "group": 5,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "说话",
        "py": "shuōhuà",
        "vi": "nói chuyện"
      },
      {
        "zh": "电话",
        "py": "diànhuà",
        "vi": "điện thoại"
      }
    ],
    "example": {
      "zh": "请给我打个电话。",
      "py": "Qǐng gěi wǒ dǎ gè diànhuà.",
      "vi": "Hãy gọi điện thoại cho tôi nhé."
    }
  },
  {
    "id": 150,
    "hanzi": "东",
    "pinyin": "dōng",
    "pinyinPlain": "dong",
    "tone": 1,
    "meaning": "phía đông",
    "hanViet": "Đông",
    "group": 5,
    "hsk": 1,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "东西",
        "py": "dōngxi",
        "vi": "đồ vật"
      },
      {
        "zh": "东边",
        "py": "dōngbiān",
        "vi": "phía đông"
      }
    ],
    "example": {
      "zh": "太阳从东边升起。",
      "py": "Tàiyáng cóng dōngbiān shēngqǐ.",
      "vi": "Mặt trời mọc từ phía đông."
    }
  },
  {
    "id": 151,
    "hanzi": "席",
    "pinyin": "xí",
    "pinyinPlain": "xi",
    "tone": 2,
    "meaning": "chiếu, chỗ ngồi",
    "hanViet": "Tịch",
    "group": 5,
    "hsk": 3,
    "topic": "home",
    "strokes": 10,
    "words": [
      {
        "zh": "主席",
        "py": "zhǔxí",
        "vi": "chủ tịch"
      },
      {
        "zh": "出席",
        "py": "chūxí",
        "vi": "tham dự"
      }
    ],
    "example": {
      "zh": "他今天出席了会议。",
      "py": "Tā jīntiān chūxí le huìyì.",
      "vi": "Hôm nay ông ấy đã tham dự cuộc họp."
    }
  },
  {
    "id": 152,
    "hanzi": "次",
    "pinyin": "cì",
    "pinyinPlain": "ci",
    "tone": 4,
    "meaning": "lần, thứ",
    "hanViet": "Thứ",
    "group": 5,
    "hsk": 2,
    "topic": "numbers",
    "strokes": 6,
    "words": [
      {
        "zh": "一次",
        "py": "yí cì",
        "vi": "một lần"
      },
      {
        "zh": "下次",
        "py": "xià cì",
        "vi": "lần sau"
      }
    ],
    "example": {
      "zh": "我第一次来这里。",
      "py": "Wǒ dì-yī cì lái zhèlǐ.",
      "vi": "Đây là lần đầu tiên tôi đến đây."
    }
  },
  {
    "id": 153,
    "hanzi": "亲",
    "pinyin": "qīn",
    "pinyinPlain": "qin",
    "tone": 1,
    "meaning": "thân thiết",
    "hanViet": "Thân",
    "group": 5,
    "hsk": 3,
    "topic": "people",
    "strokes": 9,
    "words": [
      {
        "zh": "亲人",
        "py": "qīnrén",
        "vi": "người thân"
      },
      {
        "zh": "母亲",
        "py": "mǔqīn",
        "vi": "mẹ"
      }
    ],
    "example": {
      "zh": "春节是和亲人团聚的日子。",
      "py": "Chūnjié shì hé qīnrén tuánjù de rìzi.",
      "vi": "Tết là ngày đoàn tụ bên người thân."
    }
  },
  {
    "id": 154,
    "hanzi": "如",
    "pinyin": "rú",
    "pinyinPlain": "ru",
    "tone": 2,
    "meaning": "như, giống như",
    "hanViet": "Như",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "如果",
        "py": "rúguǒ",
        "vi": "nếu như"
      },
      {
        "zh": "比如",
        "py": "bǐrú",
        "vi": "ví dụ"
      }
    ],
    "example": {
      "zh": "如果明天晴天，我们就去爬山。",
      "py": "Rúguǒ míngtiān qíngtiān, wǒmen jiù qù páshān.",
      "vi": "Nếu ngày mai trời nắng, chúng ta sẽ đi leo núi."
    }
  },
  {
    "id": 155,
    "hanzi": "被",
    "pinyin": "bèi",
    "pinyinPlain": "bei",
    "tone": 4,
    "meaning": "bị, được",
    "hanViet": "Bị",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 10,
    "words": [
      {
        "zh": "被子",
        "py": "bèizi",
        "vi": "cái chăn"
      },
      {
        "zh": "被动",
        "py": "bèidòng",
        "vi": "bị động"
      }
    ],
    "example": {
      "zh": "我的苹果被弟弟吃了。",
      "py": "Wǒ de píngguǒ bèi dìdi chī le.",
      "vi": "Quả táo của tôi bị em trai ăn mất rồi."
    }
  },
  {
    "id": 156,
    "hanzi": "花",
    "pinyin": "huā",
    "pinyinPlain": "hua",
    "tone": 1,
    "meaning": "hoa",
    "hanViet": "Hoa",
    "group": 5,
    "hsk": 2,
    "topic": "nature",
    "strokes": 7,
    "words": [
      {
        "zh": "花园",
        "py": "huāyuán",
        "vi": "vườn hoa"
      },
      {
        "zh": "花钱",
        "py": "huāqián",
        "vi": "tiêu tiền"
      }
    ],
    "example": {
      "zh": "春天公园里开满了花。",
      "py": "Chūntiān gōngyuán lǐ kāimǎn le huā.",
      "vi": "Mùa xuân trong công viên nở đầy hoa."
    }
  },
  {
    "id": 157,
    "hanzi": "口",
    "pinyin": "kǒu",
    "pinyinPlain": "kou",
    "tone": 3,
    "meaning": "miệng",
    "hanViet": "Khẩu",
    "group": 5,
    "hsk": 1,
    "topic": "body",
    "strokes": 3,
    "words": [
      {
        "zh": "门口",
        "py": "ménkǒu",
        "vi": "cổng, cửa ra vào"
      },
      {
        "zh": "人口",
        "py": "rénkǒu",
        "vi": "dân số"
      }
    ],
    "example": {
      "zh": "我在学校门口等你。",
      "py": "Wǒ zài xuéxiào ménkǒu děng nǐ.",
      "vi": "Tôi đợi bạn ở cổng trường."
    }
  },
  {
    "id": 158,
    "hanzi": "放",
    "pinyin": "fàng",
    "pinyinPlain": "fang",
    "tone": 4,
    "meaning": "đặt, thả",
    "hanViet": "Phóng",
    "group": 5,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "放学",
        "py": "fàngxué",
        "vi": "tan học"
      },
      {
        "zh": "放心",
        "py": "fàngxīn",
        "vi": "yên tâm"
      }
    ],
    "example": {
      "zh": "请把书放在桌子上。",
      "py": "Qǐng bǎ shū fàng zài zhuōzi shàng.",
      "vi": "Xin hãy đặt sách lên bàn."
    }
  },
  {
    "id": 159,
    "hanzi": "儿",
    "pinyin": "ér",
    "pinyinPlain": "er",
    "tone": 2,
    "meaning": "trẻ em (hậu tố)",
    "hanViet": "Nhi",
    "group": 5,
    "hsk": 1,
    "topic": "people",
    "strokes": 2,
    "words": [
      {
        "zh": "儿子",
        "py": "érzi",
        "vi": "con trai"
      },
      {
        "zh": "女儿",
        "py": "nǚ'ér",
        "vi": "con gái"
      }
    ],
    "example": {
      "zh": "这儿的风景很美。",
      "py": "Zhèr de fēngjǐng hěn měi.",
      "vi": "Phong cảnh ở đây rất đẹp."
    }
  },
  {
    "id": 160,
    "hanzi": "常",
    "pinyin": "cháng",
    "pinyinPlain": "chang",
    "tone": 2,
    "meaning": "thường xuyên",
    "hanViet": "Thường",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 11,
    "words": [
      {
        "zh": "经常",
        "py": "jīngcháng",
        "vi": "thường xuyên"
      },
      {
        "zh": "非常",
        "py": "fēicháng",
        "vi": "vô cùng"
      }
    ],
    "example": {
      "zh": "我常常在晚上复习汉字。",
      "py": "Wǒ chángcháng zài wǎnshang fùxí Hànzì.",
      "vi": "Tôi thường ôn tập chữ Hán vào buổi tối."
    }
  },
  {
    "id": 161,
    "hanzi": "西",
    "pinyin": "xī",
    "pinyinPlain": "xi",
    "tone": 1,
    "meaning": "phía tây",
    "hanViet": "Tây",
    "group": 5,
    "hsk": 1,
    "topic": "places",
    "strokes": 6,
    "words": [
      {
        "zh": "西瓜",
        "py": "xīguā",
        "vi": "dưa hấu"
      },
      {
        "zh": "东西",
        "py": "dōngxi",
        "vi": "đồ vật"
      }
    ],
    "example": {
      "zh": "夏天吃西瓜真凉快。",
      "py": "Xiàtiān chī xīguā zhēn liángkuai.",
      "vi": "Mùa hè ăn dưa hấu thật mát mẻ."
    }
  },
  {
    "id": 162,
    "hanzi": "气",
    "pinyin": "qì",
    "pinyinPlain": "qi",
    "tone": 4,
    "meaning": "khí",
    "hanViet": "Khí",
    "group": 5,
    "hsk": 1,
    "topic": "nature",
    "strokes": 4,
    "words": [
      {
        "zh": "天气",
        "py": "tiānqì",
        "vi": "thời tiết"
      },
      {
        "zh": "生气",
        "py": "shēngqì",
        "vi": "tức giận"
      }
    ],
    "example": {
      "zh": "今天天气非常暖和。",
      "py": "Jīntiān tiānqì fēicháng nuǎnhuo.",
      "vi": "Thời tiết hôm nay rất ấm áp."
    }
  },
  {
    "id": 163,
    "hanzi": "五",
    "pinyin": "wǔ",
    "pinyinPlain": "wu",
    "tone": 3,
    "meaning": "năm",
    "hanViet": "Ngũ",
    "group": 5,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "五月",
        "py": "wǔyuè",
        "vi": "tháng Năm"
      },
      {
        "zh": "五点",
        "py": "wǔ diǎn",
        "vi": "5 giờ"
      }
    ],
    "example": {
      "zh": "我每天学五个新词。",
      "py": "Wǒ měitiān xué wǔ gè xīn cí.",
      "vi": "Mỗi ngày tôi học năm từ mới."
    }
  },
  {
    "id": 164,
    "hanzi": "第",
    "pinyin": "dì",
    "pinyinPlain": "di",
    "tone": 4,
    "meaning": "thứ (tiền tố)",
    "hanViet": "Đệ",
    "group": 5,
    "hsk": 2,
    "topic": "numbers",
    "strokes": 11,
    "words": [
      {
        "zh": "第一",
        "py": "dì-yī",
        "vi": "thứ nhất"
      },
      {
        "zh": "第二",
        "py": "dì-èr",
        "vi": "thứ hai"
      }
    ],
    "example": {
      "zh": "这是我第一次学中文。",
      "py": "Zhè shì wǒ dì-yī cì xué Zhōngwén.",
      "vi": "Đây là lần đầu tiên tôi học tiếng Trung."
    }
  },
  {
    "id": 165,
    "hanzi": "使",
    "pinyin": "shǐ",
    "pinyinPlain": "shi",
    "tone": 3,
    "meaning": "khiến, làm cho",
    "hanViet": "Sử",
    "group": 5,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "使用",
        "py": "shǐyòng",
        "vi": "sử dụng"
      },
      {
        "zh": "大使",
        "py": "dàshǐ",
        "vi": "đại sứ"
      }
    ],
    "example": {
      "zh": "请正确使用这个词语。",
      "py": "Qǐng zhèngquè shǐyòng zhège cíyǔ.",
      "vi": "Hãy sử dụng từ ngữ này thật chính xác."
    }
  },
  {
    "id": 166,
    "hanzi": "写",
    "pinyin": "xiě",
    "pinyinPlain": "xie",
    "tone": 3,
    "meaning": "viết",
    "hanViet": "Tả",
    "group": 5,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "写字",
        "py": "xiězì",
        "vi": "viết chữ"
      },
      {
        "zh": "听写",
        "py": "tīngxiě",
        "vi": "nghe viết"
      }
    ],
    "example": {
      "zh": "我每天练习写汉字。",
      "py": "Wǒ měitiān liànxí xiě Hànzì.",
      "vi": "Mỗi ngày tôi luyện viết chữ Hán."
    }
  },
  {
    "id": 167,
    "hanzi": "军",
    "pinyin": "jūn",
    "pinyinPlain": "jun",
    "tone": 1,
    "meaning": "quân đội",
    "hanViet": "Quân",
    "group": 5,
    "hsk": 3,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "军人",
        "py": "jūnrén",
        "vi": "quân nhân"
      },
      {
        "zh": "冠军",
        "py": "guànjūn",
        "vi": "quán quân"
      }
    ],
    "example": {
      "zh": "他们赢得了比赛冠军。",
      "py": "Tāmen yíngdé le bǐsài guànjūn.",
      "vi": "Họ đã giành chức vô địch cuộc thi."
    }
  },
  {
    "id": 168,
    "hanzi": "吧",
    "pinyin": "ba",
    "pinyinPlain": "ba",
    "tone": 0,
    "meaning": "nhé (trợ từ)",
    "hanViet": "Ba",
    "group": 5,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "好吧",
        "py": "hǎo ba",
        "vi": "được thôi"
      },
      {
        "zh": "走吧",
        "py": "zǒu ba",
        "vi": "đi thôi nào"
      }
    ],
    "example": {
      "zh": "我们一起回家吧！",
      "py": "Wǒmen yìqǐ huíjiā ba!",
      "vi": "Chúng ta cùng về nhà nhé!"
    }
  },
  {
    "id": 169,
    "hanzi": "文",
    "pinyin": "wén",
    "pinyinPlain": "wen",
    "tone": 2,
    "meaning": "chữ viết, văn",
    "hanViet": "Văn",
    "group": 5,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "中文",
        "py": "Zhōngwén",
        "vi": "tiếng Trung"
      },
      {
        "zh": "文化",
        "py": "wénhuà",
        "vi": "văn hóa"
      }
    ],
    "example": {
      "zh": "我很喜欢中国文化。",
      "py": "Wǒ hěn xǐhuan Zhōngguó wénhuà.",
      "vi": "Tôi rất thích văn hóa Trung Quốc."
    }
  },
  {
    "id": 170,
    "hanzi": "运",
    "pinyin": "yùn",
    "pinyinPlain": "yun",
    "tone": 4,
    "meaning": "vận chuyển, vận động",
    "hanViet": "Vận",
    "group": 5,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "运动",
        "py": "yùndòng",
        "vi": "thể thao"
      },
      {
        "zh": "运气",
        "py": "yùnqi",
        "vi": "vận may"
      }
    ],
    "example": {
      "zh": "今天我的运气真不错。",
      "py": "Jīntiān wǒ de yùnqi zhēn búcuò.",
      "vi": "Hôm nay vận may của tôi thật không tệ."
    }
  },
  {
    "id": 171,
    "hanzi": "再",
    "pinyin": "zài",
    "pinyinPlain": "zai",
    "tone": 4,
    "meaning": "lại, lần nữa",
    "hanViet": "Tái",
    "group": 5,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "再见",
        "py": "zàijiàn",
        "vi": "tạm biệt"
      },
      {
        "zh": "再一次",
        "py": "zài yí cì",
        "vi": "một lần nữa"
      }
    ],
    "example": {
      "zh": "请再说一遍，好吗？",
      "py": "Qǐng zài shuō yí biàn, hǎo ma?",
      "vi": "Làm ơn nói lại một lần nữa được không?"
    }
  },
  {
    "id": 172,
    "hanzi": "果",
    "pinyin": "guǒ",
    "pinyinPlain": "guo",
    "tone": 3,
    "meaning": "quả, trái",
    "hanViet": "Quả",
    "group": 5,
    "hsk": 1,
    "topic": "food",
    "strokes": 8,
    "words": [
      {
        "zh": "水果",
        "py": "shuǐguǒ",
        "vi": "hoa quả"
      },
      {
        "zh": "苹果",
        "py": "píngguǒ",
        "vi": "quả táo"
      }
    ],
    "example": {
      "zh": "你喜欢吃什么水果？",
      "py": "Nǐ xǐhuan chī shénme shuǐguǒ?",
      "vi": "Bạn thích ăn loại trái cây nào?"
    }
  },
  {
    "id": 173,
    "hanzi": "怎",
    "pinyin": "zěn",
    "pinyinPlain": "zen",
    "tone": 3,
    "meaning": "thế nào",
    "hanViet": "Chẩm",
    "group": 5,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 9,
    "words": [
      {
        "zh": "怎么",
        "py": "zěnme",
        "vi": "làm sao, thế nào"
      },
      {
        "zh": "怎么样",
        "py": "zěnmeyàng",
        "vi": "như thế nào"
      }
    ],
    "example": {
      "zh": "这个字怎么写？",
      "py": "Zhège zì zěnme xiě?",
      "vi": "Chữ này viết như thế nào?"
    }
  },
  {
    "id": 174,
    "hanzi": "定",
    "pinyin": "dìng",
    "pinyinPlain": "ding",
    "tone": 4,
    "meaning": "định, xác định",
    "hanViet": "Định",
    "group": 5,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "一定",
        "py": "yídìng",
        "vi": "nhất định"
      },
      {
        "zh": "决定",
        "py": "juédìng",
        "vi": "quyết định"
      }
    ],
    "example": {
      "zh": "我一定能通过HSK考试。",
      "py": "Wǒ yídìng néng tōngguò HSK kǎoshì.",
      "vi": "Tôi nhất định có thể vượt qua kỳ thi HSK."
    }
  },
  {
    "id": 175,
    "hanzi": "许",
    "pinyin": "xǔ",
    "pinyinPlain": "xu",
    "tone": 3,
    "meaning": "cho phép, hứa",
    "hanViet": "Hứa",
    "group": 5,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "许多",
        "py": "xǔduō",
        "vi": "rất nhiều"
      },
      {
        "zh": "也许",
        "py": "yěxǔ",
        "vi": "có lẽ"
      }
    ],
    "example": {
      "zh": "他也许明天会来。",
      "py": "Tā yěxǔ míngtiān huì lái.",
      "vi": "Có lẽ ngày mai anh ấy sẽ đến."
    }
  },
  {
    "id": 176,
    "hanzi": "快",
    "pinyin": "kuài",
    "pinyinPlain": "kuai",
    "tone": 4,
    "meaning": "nhanh",
    "hanViet": "Khoái",
    "group": 6,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 7,
    "words": [
      {
        "zh": "快乐",
        "py": "kuàilè",
        "vi": "vui vẻ"
      },
      {
        "zh": "快点",
        "py": "kuàidiǎn",
        "vi": "nhanh lên"
      }
    ],
    "example": {
      "zh": "时间过得真快！",
      "py": "Shíjiān guò de zhēn kuài!",
      "vi": "Thời gian trôi thật nhanh!"
    }
  },
  {
    "id": 177,
    "hanzi": "明",
    "pinyin": "míng",
    "pinyinPlain": "ming",
    "tone": 2,
    "meaning": "sáng",
    "hanViet": "Minh",
    "group": 6,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 8,
    "words": [
      {
        "zh": "明天",
        "py": "míngtiān",
        "vi": "ngày mai"
      },
      {
        "zh": "明白",
        "py": "míngbai",
        "vi": "hiểu rõ"
      }
    ],
    "example": {
      "zh": "你明白我的意思吗？",
      "py": "Nǐ míngbai wǒ de yìsi ma?",
      "vi": "Bạn có hiểu ý tôi không?"
    }
  },
  {
    "id": 178,
    "hanzi": "行",
    "pinyin": "xíng",
    "pinyinPlain": "xing",
    "tone": 2,
    "meaning": "đi lại, được",
    "hanViet": "Hành",
    "group": 6,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "银行",
        "py": "yínháng",
        "vi": "ngân hàng"
      },
      {
        "zh": "不行",
        "py": "bù xíng",
        "vi": "không được"
      }
    ],
    "example": {
      "zh": "明天上午九点，行吗？",
      "py": "Míngtiān shàngwǔ jiǔ diǎn, xíng ma?",
      "vi": "9 giờ sáng mai, được không?"
    }
  },
  {
    "id": 179,
    "hanzi": "因",
    "pinyin": "yīn",
    "pinyinPlain": "yin",
    "tone": 1,
    "meaning": "nguyên nhân, vì",
    "hanViet": "Nhân",
    "group": 6,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "因为",
        "py": "yīnwèi",
        "vi": "bởi vì"
      },
      {
        "zh": "原因",
        "py": "yuányīn",
        "vi": "nguyên nhân"
      }
    ],
    "example": {
      "zh": "因为生病，他今天没来。",
      "py": "Yīnwèi shēngbìng, tā jīntiān méi lái.",
      "vi": "Vì bị ốm nên hôm nay anh ấy không đến."
    }
  },
  {
    "id": 180,
    "hanzi": "别",
    "pinyin": "bié",
    "pinyinPlain": "bie",
    "tone": 2,
    "meaning": "đừng",
    "hanViet": "Biệt",
    "group": 6,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "别人",
        "py": "biérén",
        "vi": "người khác"
      },
      {
        "zh": "特别",
        "py": "tèbié",
        "vi": "đặc biệt"
      }
    ],
    "example": {
      "zh": "外面冷，别忘了穿外套。",
      "py": "Wàimiàn lěng, bié wàng le chuān wàitào.",
      "vi": "Ngoài trời lạnh, đừng quên mặc áo khoác."
    }
  },
  {
    "id": 181,
    "hanzi": "飞",
    "pinyin": "fēi",
    "pinyinPlain": "fei",
    "tone": 1,
    "meaning": "bay",
    "hanViet": "Phi",
    "group": 6,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 3,
    "words": [
      {
        "zh": "飞机",
        "py": "fēijī",
        "vi": "máy bay"
      },
      {
        "zh": "起飞",
        "py": "qǐfēi",
        "vi": "cất cánh"
      }
    ],
    "example": {
      "zh": "小鸟在天上飞。",
      "py": "Xiǎo niǎo zài tiānshàng fēi.",
      "vi": "Chú chim nhỏ đang bay trên trời."
    }
  },
  {
    "id": 182,
    "hanzi": "外",
    "pinyin": "wài",
    "pinyinPlain": "wai",
    "tone": 4,
    "meaning": "ngoài, bên ngoài",
    "hanViet": "Ngoại",
    "group": 6,
    "hsk": 1,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "外面",
        "py": "wàimiàn",
        "vi": "bên ngoài"
      },
      {
        "zh": "外国",
        "py": "wàiguó",
        "vi": "nước ngoài"
      }
    ],
    "example": {
      "zh": "外面正在下雪。",
      "py": "Wàimiàn zhèngzài xià xuě.",
      "vi": "Bên ngoài trời đang đổ tuyết."
    }
  },
  {
    "id": 183,
    "hanzi": "树",
    "pinyin": "shù",
    "pinyinPlain": "shu",
    "tone": 4,
    "meaning": "cây",
    "hanViet": "Thụ",
    "group": 6,
    "hsk": 2,
    "topic": "nature",
    "strokes": 9,
    "words": [
      {
        "zh": "大树",
        "py": "dàshù",
        "vi": "cây lớn"
      },
      {
        "zh": "树叶",
        "py": "shùyè",
        "vi": "lá cây"
      }
    ],
    "example": {
      "zh": "树下有一只小狗。",
      "py": "Shù xià yǒu yì zhī xiǎo gǒu.",
      "vi": "Dưới gốc cây có một chú chó nhỏ."
    }
  },
  {
    "id": 184,
    "hanzi": "物",
    "pinyin": "wù",
    "pinyinPlain": "wu",
    "tone": 4,
    "meaning": "vật, sự vật",
    "hanViet": "Vật",
    "group": 6,
    "hsk": 2,
    "topic": "nature",
    "strokes": 8,
    "words": [
      {
        "zh": "动物",
        "py": "dòngwù",
        "vi": "động vật"
      },
      {
        "zh": "礼物",
        "py": "lǐwù",
        "vi": "món quà"
      }
    ],
    "example": {
      "zh": "这是我送给你的礼物。",
      "py": "Zhè shì wǒ sònggěi nǐ de lǐwù.",
      "vi": "Đây là món quà tôi tặng bạn."
    }
  },
  {
    "id": 185,
    "hanzi": "活",
    "pinyin": "huó",
    "pinyinPlain": "huo",
    "tone": 2,
    "meaning": "sống, hoạt động",
    "hanViet": "Hoạt",
    "group": 6,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "生活",
        "py": "shēnghuó",
        "vi": "cuộc sống"
      },
      {
        "zh": "活动",
        "py": "huódòng",
        "vi": "hoạt động"
      }
    ],
    "example": {
      "zh": "这里的校园生活很丰富。",
      "py": "Zhèlǐ de xiàoyuán shēnghuó hěn fēngfù.",
      "vi": "Cuộc sống học đường ở đây rất phong phú."
    }
  },
  {
    "id": 186,
    "hanzi": "部",
    "pinyin": "bù",
    "pinyinPlain": "bu",
    "tone": 4,
    "meaning": "bộ, phần (lượng từ)",
    "hanViet": "Bộ",
    "group": 6,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 10,
    "words": [
      {
        "zh": "全部",
        "py": "quánbù",
        "vi": "toàn bộ"
      },
      {
        "zh": "一部分",
        "py": "yíbùfen",
        "vi": "một phần"
      }
    ],
    "example": {
      "zh": "我把全部汉字都记住了。",
      "py": "Wǒ bǎ quánbù Hànzì dōu jìzhù le.",
      "vi": "Tôi đã nhớ toàn bộ chữ Hán rồi."
    }
  },
  {
    "id": 187,
    "hanzi": "门",
    "pinyin": "mén",
    "pinyinPlain": "men",
    "tone": 2,
    "meaning": "cửa",
    "hanViet": "Môn",
    "group": 6,
    "hsk": 1,
    "topic": "home",
    "strokes": 3,
    "words": [
      {
        "zh": "门口",
        "py": "ménkǒu",
        "vi": "cổng, cửa"
      },
      {
        "zh": "关门",
        "py": "guānmén",
        "vi": "đóng cửa"
      }
    ],
    "example": {
      "zh": "出门记得关门。",
      "py": "Chūmén jìde guānmén.",
      "vi": "Ra khỏi nhà nhớ đóng cửa nhé."
    }
  },
  {
    "id": 188,
    "hanzi": "无",
    "pinyin": "wú",
    "pinyinPlain": "wu",
    "tone": 2,
    "meaning": "không có",
    "hanViet": "Vô",
    "group": 6,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "无法",
        "py": "wúfǎ",
        "vi": "không thể"
      },
      {
        "zh": "无聊",
        "py": "wúliáo",
        "vi": "nhàm chán"
      }
    ],
    "example": {
      "zh": "这个软件让学习不再无聊。",
      "py": "Zhège ruǎnjiàn ràng xuéxí bú zài wúliáo.",
      "vi": "Ứng dụng này giúp việc học không còn nhàm chán."
    }
  },
  {
    "id": 189,
    "hanzi": "往",
    "pinyin": "wǎng",
    "pinyinPlain": "wang",
    "tone": 3,
    "meaning": "hướng về",
    "hanViet": "Vãng",
    "group": 6,
    "hsk": 2,
    "topic": "places",
    "strokes": 8,
    "words": [
      {
        "zh": "往前",
        "py": "wǎng qián",
        "vi": "về phía trước"
      },
      {
        "zh": "往往",
        "py": "wǎngwǎng",
        "vi": "thường hay"
      }
    ],
    "example": {
      "zh": "往前走两百米就到了。",
      "py": "Wǎng qián zǒu liǎngbǎi mǐ jiù dào le.",
      "vi": "Đi thẳng về phía trước 200 mét là tới."
    }
  },
  {
    "id": 190,
    "hanzi": "船",
    "pinyin": "chuán",
    "pinyinPlain": "chuan",
    "tone": 2,
    "meaning": "thuyền, tàu",
    "hanViet": "Thuyền",
    "group": 6,
    "hsk": 2,
    "topic": "places",
    "strokes": 11,
    "words": [
      {
        "zh": "坐船",
        "py": "zuò chuán",
        "vi": "đi thuyền"
      },
      {
        "zh": "小船",
        "py": "xiǎochuán",
        "vi": "thuyền nhỏ"
      }
    ],
    "example": {
      "zh": "河上有一条小船。",
      "py": "Héshàng yǒu yì tiáo xiǎochuán.",
      "vi": "Trên sông có một chiếc thuyền nhỏ."
    }
  },
  {
    "id": 191,
    "hanzi": "望",
    "pinyin": "wàng",
    "pinyinPlain": "wang",
    "tone": 4,
    "meaning": "nhìn, ngắm, hy vọng",
    "hanViet": "Vọng",
    "group": 6,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 11,
    "words": [
      {
        "zh": "希望",
        "py": "xīwàng",
        "vi": "hy vọng"
      },
      {
        "zh": "看望",
        "py": "kànwàng",
        "vi": "thăm hỏi"
      }
    ],
    "example": {
      "zh": "我希望早日说一口流利的汉语。",
      "py": "Wǒ xīwàng zǎorì shuō yì kǒu liúlì de Hànyǔ.",
      "vi": "Tôi hy vọng sớm nói tiếng Hán lưu loát."
    }
  },
  {
    "id": 192,
    "hanzi": "新",
    "pinyin": "xīn",
    "pinyinPlain": "xin",
    "tone": 1,
    "meaning": "mới",
    "hanViet": "Tân",
    "group": 6,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 13,
    "words": [
      {
        "zh": "新年",
        "py": "xīnnián",
        "vi": "năm mới"
      },
      {
        "zh": "新闻",
        "py": "xīnwén",
        "vi": "tin tức"
      }
    ],
    "example": {
      "zh": "我买了一双新鞋。",
      "py": "Wǒ mǎi le yì shuāng xīn xié.",
      "vi": "Tôi vừa mua một đôi giày mới."
    }
  },
  {
    "id": 193,
    "hanzi": "带",
    "pinyin": "dài",
    "pinyinPlain": "dai",
    "tone": 4,
    "meaning": "mang, đem theo",
    "hanViet": "Đới",
    "group": 6,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "带来",
        "py": "dàilái",
        "vi": "mang đến"
      },
      {
        "zh": "带伞",
        "py": "dài sǎn",
        "vi": "mang ô"
      }
    ],
    "example": {
      "zh": "要下雨了，带上雨伞吧。",
      "py": "Yào xià yǔ le, dàishàng yǔsǎn ba.",
      "vi": "Sắp mưa rồi, mang theo ô đi nhé."
    }
  },
  {
    "id": 194,
    "hanzi": "队",
    "pinyin": "duì",
    "pinyinPlain": "dui",
    "tone": 4,
    "meaning": "đội, nhóm",
    "hanViet": "Đội",
    "group": 6,
    "hsk": 3,
    "topic": "people",
    "strokes": 4,
    "words": [
      {
        "zh": "排队",
        "py": "páiduì",
        "vi": "xếp hàng"
      },
      {
        "zh": "球队",
        "py": "qiúduì",
        "vi": "đội bóng"
      }
    ],
    "example": {
      "zh": "大家请排好队。",
      "py": "Dàjiā qǐng páihǎo duì.",
      "vi": "Mọi người vui lòng xếp hàng ngay ngắn."
    }
  },
  {
    "id": 195,
    "hanzi": "先",
    "pinyin": "xiān",
    "pinyinPlain": "xian",
    "tone": 1,
    "meaning": "trước tiên",
    "hanViet": "Tiên",
    "group": 6,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 6,
    "words": [
      {
        "zh": "先生",
        "py": "xiānsheng",
        "vi": "ông, ngài"
      },
      {
        "zh": "首先",
        "py": "shǒuxiān",
        "vi": "trước hết"
      }
    ],
    "example": {
      "zh": "你先走，我马上就来。",
      "py": "Nǐ xiān zǒu, wǒ mǎshàng jiù lái.",
      "vi": "Bạn đi trước đi, tôi đến ngay đây."
    }
  },
  {
    "id": 196,
    "hanzi": "力",
    "pinyin": "lì",
    "pinyinPlain": "li",
    "tone": 4,
    "meaning": "sức lực",
    "hanViet": "Lực",
    "group": 6,
    "hsk": 2,
    "topic": "body",
    "strokes": 2,
    "words": [
      {
        "zh": "努力",
        "py": "nǔlì",
        "vi": "cố gắng"
      },
      {
        "zh": "能力",
        "py": "nénglì",
        "vi": "năng lực"
      }
    ],
    "example": {
      "zh": "只要努力，就一定会成功。",
      "py": "Zhǐyào nǔlì, jiù yídìng huì chénggōng.",
      "vi": "Chỉ cần cố gắng thì nhất định sẽ thành công."
    }
  },
  {
    "id": 197,
    "hanzi": "完",
    "pinyin": "wán",
    "pinyinPlain": "wan",
    "tone": 2,
    "meaning": "xong, hoàn thành",
    "hanViet": "Hoàn",
    "group": 6,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "完成",
        "py": "wánchéng",
        "vi": "hoàn thành"
      },
      {
        "zh": "看完",
        "py": "kànwán",
        "vi": "xem xong"
      }
    ],
    "example": {
      "zh": "我把饭吃完了。",
      "py": "Wǒ bǎ fàn chīwán le.",
      "vi": "Tôi ăn hết cơm rồi."
    }
  },
  {
    "id": 198,
    "hanzi": "间",
    "pinyin": "jiān",
    "pinyinPlain": "jian",
    "tone": 1,
    "meaning": "gian, phòng",
    "hanViet": "Gian",
    "group": 6,
    "hsk": 1,
    "topic": "home",
    "strokes": 7,
    "words": [
      {
        "zh": "时间",
        "py": "shíjiān",
        "vi": "thời gian"
      },
      {
        "zh": "房间",
        "py": "fángjiān",
        "vi": "căn phòng"
      }
    ],
    "example": {
      "zh": "你的房间真干净！",
      "py": "Nǐ de fángjiān zhēn gānjìng!",
      "vi": "Phòng của bạn thật sạch sẽ!"
    }
  },
  {
    "id": 199,
    "hanzi": "却",
    "pinyin": "què",
    "pinyinPlain": "que",
    "tone": 4,
    "meaning": "nhưng, trái lại",
    "hanViet": "Khước",
    "group": 6,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "却是",
        "py": "què shì",
        "vi": "lại là"
      },
      {
        "zh": "忘却",
        "py": "wàngquè",
        "vi": "quên đi"
      }
    ],
    "example": {
      "zh": "他虽然很小，却非常懂事。",
      "py": "Tā suīrán hěn xiǎo, què fēicháng dǒngshì.",
      "vi": "Cậu bé tuy còn nhỏ nhưng rất hiểu chuyện."
    }
  },
  {
    "id": 200,
    "hanzi": "站",
    "pinyin": "zhàn",
    "pinyinPlain": "zhan",
    "tone": 4,
    "meaning": "đứng, trạm ga",
    "hanViet": "Trạm",
    "group": 6,
    "hsk": 1,
    "topic": "places",
    "strokes": 10,
    "words": [
      {
        "zh": "车站",
        "py": "chēzhàn",
        "vi": "bến xe, nhà ga"
      },
      {
        "zh": "站起来",
        "py": "zhàn qǐlái",
        "vi": "đứng lên"
      }
    ],
    "example": {
      "zh": "地铁站离我家很近。",
      "py": "Dìtiězhàn lí wǒ jiā hěn jìn.",
      "vi": "Ga tàu điện ngầm rất gần nhà tôi."
    }
  },
  {
    "id": 201,
    "hanzi": "代",
    "pinyin": "dài",
    "pinyinPlain": "dai",
    "tone": 4,
    "meaning": "thay thế, thời đại",
    "hanViet": "Đại",
    "group": 6,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 5,
    "words": [
      {
        "zh": "时代",
        "py": "shídài",
        "vi": "thời đại"
      },
      {
        "zh": "代表",
        "py": "dàibiǎo",
        "vi": "đại diện"
      }
    ],
    "example": {
      "zh": "他代表全班同学发言。",
      "py": "Tā dàibiǎo quánbān tóngxué fāyán.",
      "vi": "Cậu ấy đại diện cả lớp phát biểu."
    }
  },
  {
    "id": 202,
    "hanzi": "员",
    "pinyin": "yuán",
    "pinyinPlain": "yuan",
    "tone": 2,
    "meaning": "nhân viên",
    "hanViet": "Viên",
    "group": 6,
    "hsk": 2,
    "topic": "people",
    "strokes": 7,
    "words": [
      {
        "zh": "服务员",
        "py": "fúwùyuán",
        "vi": "nhân viên phục vụ"
      },
      {
        "zh": "运动员",
        "py": "yùndòngyuán",
        "vi": "vận động viên"
      }
    ],
    "example": {
      "zh": "服务员，来一壶热茶。",
      "py": "Fúwùyuán, lái yì hú rè chá.",
      "vi": "Phục vụ ơi, cho một ấm trà nóng."
    }
  },
  {
    "id": 203,
    "hanzi": "机",
    "pinyin": "jī",
    "pinyinPlain": "ji",
    "tone": 1,
    "meaning": "máy",
    "hanViet": "Cơ",
    "group": 6,
    "hsk": 1,
    "topic": "home",
    "strokes": 6,
    "words": [
      {
        "zh": "手机",
        "py": "shǒujī",
        "vi": "điện thoại"
      },
      {
        "zh": "飞机",
        "py": "fēijī",
        "vi": "máy bay"
      }
    ],
    "example": {
      "zh": "请把手机关机。",
      "py": "Qǐng bǎ shǒujī guānjī.",
      "vi": "Vui lòng tắt điện thoại."
    }
  },
  {
    "id": 204,
    "hanzi": "更",
    "pinyin": "gèng",
    "pinyinPlain": "geng",
    "tone": 4,
    "meaning": "càng, hơn nữa",
    "hanViet": "Cánh",
    "group": 6,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "更好",
        "py": "gèng hǎo",
        "vi": "tốt hơn"
      },
      {
        "zh": "更加",
        "py": "gèngjiā",
        "vi": "càng thêm"
      }
    ],
    "example": {
      "zh": "今天的天气比昨天更冷。",
      "py": "Jīntiān de tiānqì bǐ zuótiān gèng lěng.",
      "vi": "Thời tiết hôm nay lạnh hơn hôm qua."
    }
  },
  {
    "id": 205,
    "hanzi": "九",
    "pinyin": "jiǔ",
    "pinyinPlain": "jiu",
    "tone": 3,
    "meaning": "chín",
    "hanViet": "Cửu",
    "group": 6,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 2,
    "words": [
      {
        "zh": "九月",
        "py": "jiǔyuè",
        "vi": "tháng Chín"
      },
      {
        "zh": "九点",
        "py": "jiǔ diǎn",
        "vi": "9 giờ"
      }
    ],
    "example": {
      "zh": "商店九点开门。",
      "py": "Shāngdiàn jiǔ diǎn kāimén.",
      "vi": "Cửa hàng mở cửa lúc 9 giờ."
    }
  },
  {
    "id": 206,
    "hanzi": "您",
    "pinyin": "nín",
    "pinyinPlain": "nin",
    "tone": 2,
    "meaning": "ngài (kính trọng)",
    "hanViet": "Nâm",
    "group": 6,
    "hsk": 1,
    "topic": "people",
    "strokes": 11,
    "words": [
      {
        "zh": "您好",
        "py": "nín hǎo",
        "vi": "chào ngài"
      }
    ],
    "example": {
      "zh": "老师，您好！",
      "py": "Lǎoshī, nín hǎo!",
      "vi": "Em chào thầy/cô ạ!"
    }
  },
  {
    "id": 207,
    "hanzi": "每",
    "pinyin": "měi",
    "pinyinPlain": "mei",
    "tone": 3,
    "meaning": "mỗi",
    "hanViet": "Mỗi",
    "group": 6,
    "hsk": 2,
    "topic": "numbers",
    "strokes": 7,
    "words": [
      {
        "zh": "每天",
        "py": "měitiān",
        "vi": "mỗi ngày"
      },
      {
        "zh": "每年",
        "py": "měinián",
        "vi": "mỗi năm"
      }
    ],
    "example": {
      "zh": "我每天都喝一杯牛奶。",
      "py": "Wǒ měitiān dōu hē yì bēi niúnǎi.",
      "vi": "Mỗi ngày tôi đều uống một ly sữa."
    }
  },
  {
    "id": 208,
    "hanzi": "风",
    "pinyin": "fēng",
    "pinyinPlain": "feng",
    "tone": 1,
    "meaning": "gió",
    "hanViet": "Phong",
    "group": 6,
    "hsk": 2,
    "topic": "nature",
    "strokes": 4,
    "words": [
      {
        "zh": "大风",
        "py": "dàfēng",
        "vi": "gió lớn"
      },
      {
        "zh": "风景",
        "py": "fēngjǐng",
        "vi": "phong cảnh"
      }
    ],
    "example": {
      "zh": "今天刮大风，很凉快。",
      "py": "Jīntiān guā dàfēng, hěn liángkuai.",
      "vi": "Hôm nay có gió lớn, rất mát mẻ."
    }
  },
  {
    "id": 209,
    "hanzi": "级",
    "pinyin": "jí",
    "pinyinPlain": "ji",
    "tone": 2,
    "meaning": "cấp, bậc",
    "hanViet": "Cấp",
    "group": 6,
    "hsk": 2,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "年级",
        "py": "niánjí",
        "vi": "khối lớp"
      },
      {
        "zh": "高级",
        "py": "gāojí",
        "vi": "cao cấp"
      }
    ],
    "example": {
      "zh": "我正在准备HSK三级考试。",
      "py": "Wǒ zhèngzài zhǔnbèi HSK sānjí kǎoshì.",
      "vi": "Tôi đang chuẩn bị cho kỳ thi HSK cấp 3."
    }
  },
  {
    "id": 210,
    "hanzi": "跟",
    "pinyin": "gēn",
    "pinyinPlain": "gen",
    "tone": 1,
    "meaning": "với, cùng",
    "hanViet": "Cân",
    "group": 6,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 13,
    "words": [
      {
        "zh": "跟我来",
        "py": "gēn wǒ lái",
        "vi": "đi theo tôi"
      },
      {
        "zh": "跟...一样",
        "py": "gēn...yíyàng",
        "vi": "giống như..."
      }
    ],
    "example": {
      "zh": "请跟我一起读。",
      "py": "Qǐng gēn wǒ yìqǐ dú.",
      "vi": "Xin hãy đọc cùng tôi."
    }
  },
  {
    "id": 211,
    "hanzi": "笑",
    "pinyin": "xiào",
    "pinyinPlain": "xiao",
    "tone": 4,
    "meaning": "cười",
    "hanViet": "Tiếu",
    "group": 7,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "微笑",
        "py": "wēixiào",
        "vi": "mỉm cười"
      },
      {
        "zh": "笑话",
        "py": "xiàohua",
        "vi": "chuyện cười"
      }
    ],
    "example": {
      "zh": "她笑着对我说谢谢。",
      "py": "Tā xiàozhe duì wǒ shuō xièxie.",
      "vi": "Cô ấy mỉm cười nói cảm ơn tôi."
    }
  },
  {
    "id": 212,
    "hanzi": "啊",
    "pinyin": "a",
    "pinyinPlain": "a",
    "tone": 0,
    "meaning": "à, nhé (thán từ)",
    "hanViet": "A",
    "group": 7,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 10,
    "words": [
      {
        "zh": "好啊",
        "py": "hǎo a",
        "vi": "được đấy"
      },
      {
        "zh": "真美啊",
        "py": "zhēn měi a",
        "vi": "đẹp quá đi"
      }
    ],
    "example": {
      "zh": "这朵花真香啊！",
      "py": "Zhè duǒ huā zhēn xiāng a!",
      "vi": "Bông hoa này thơm quá đi!"
    }
  },
  {
    "id": 213,
    "hanzi": "孩",
    "pinyin": "hái",
    "pinyinPlain": "hai",
    "tone": 2,
    "meaning": "trẻ nhỏ",
    "hanViet": "Hài",
    "group": 7,
    "hsk": 1,
    "topic": "people",
    "strokes": 9,
    "words": [
      {
        "zh": "孩子",
        "py": "háizi",
        "vi": "đứa trẻ"
      },
      {
        "zh": "男孩",
        "py": "nánhái",
        "vi": "bé trai"
      }
    ],
    "example": {
      "zh": "孩子们在公园里玩球。",
      "py": "Háizimen zài gōngyuán lǐ wánqiú.",
      "vi": "Bọn trẻ đang chơi bóng trong công viên."
    }
  },
  {
    "id": 214,
    "hanzi": "万",
    "pinyin": "wàn",
    "pinyinPlain": "wan",
    "tone": 4,
    "meaning": "vạn (mười nghìn)",
    "hanViet": "Vạn",
    "group": 7,
    "hsk": 2,
    "topic": "numbers",
    "strokes": 3,
    "words": [
      {
        "zh": "一万",
        "py": "yíwàn",
        "vi": "mười nghìn"
      },
      {
        "zh": "千万",
        "py": "qiānwàn",
        "vi": "nhất định"
      }
    ],
    "example": {
      "zh": "出门千万要小心。",
      "py": "Chūmén qiānwàn yào xiǎoxīn.",
      "vi": "Ra ngoài nhất định phải cẩn thận nhé."
    }
  },
  {
    "id": 215,
    "hanzi": "少",
    "pinyin": "shǎo",
    "pinyinPlain": "shao",
    "tone": 3,
    "meaning": "ít",
    "hanViet": "Thiểu",
    "group": 7,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 4,
    "words": [
      {
        "zh": "多少",
        "py": "duōshao",
        "vi": "bao nhiêu"
      },
      {
        "zh": "不少",
        "py": "bùshǎo",
        "vi": "không ít"
      }
    ],
    "example": {
      "zh": "这本书多少钱？",
      "py": "Zhè běn shū duōshao qián?",
      "vi": "Quyển sách này bao nhiêu tiền?"
    }
  },
  {
    "id": 216,
    "hanzi": "直",
    "pinyin": "zhí",
    "pinyinPlain": "zhi",
    "tone": 2,
    "meaning": "thẳng",
    "hanViet": "Trực",
    "group": 7,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 8,
    "words": [
      {
        "zh": "一直",
        "py": "yìzhí",
        "vi": "luôn luôn, đi thẳng"
      },
      {
        "zh": "直接",
        "py": "zhíjiē",
        "vi": "trực tiếp"
      }
    ],
    "example": {
      "zh": "从这里一直往前走。",
      "py": "Cóng zhèlǐ yìzhí wǎng qián zǒu.",
      "vi": "Từ đây cứ đi thẳng về phía trước."
    }
  },
  {
    "id": 217,
    "hanzi": "意",
    "pinyin": "yì",
    "pinyinPlain": "yi",
    "tone": 4,
    "meaning": "ý nghĩa",
    "hanViet": "Ý",
    "group": 7,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 13,
    "words": [
      {
        "zh": "意思",
        "py": "yìsi",
        "vi": "ý nghĩa"
      },
      {
        "zh": "同意",
        "py": "tóngyì",
        "vi": "đồng ý"
      }
    ],
    "example": {
      "zh": "这个词是什么意思？",
      "py": "Zhège cí shì shénme yìsi?",
      "vi": "Từ này có nghĩa là gì?"
    }
  },
  {
    "id": 218,
    "hanzi": "夜",
    "pinyin": "yè",
    "pinyinPlain": "ye",
    "tone": 4,
    "meaning": "đêm",
    "hanViet": "Dạ",
    "group": 7,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 8,
    "words": [
      {
        "zh": "夜晚",
        "py": "yèwǎn",
        "vi": "ban đêm"
      },
      {
        "zh": "半夜",
        "py": "bànyè",
        "vi": "nửa đêm"
      }
    ],
    "example": {
      "zh": "夜晚的星星很亮。",
      "py": "Yèwǎn de xīngxing hěn liàng.",
      "vi": "Những ngôi sao ban đêm rất sáng."
    }
  },
  {
    "id": 219,
    "hanzi": "比",
    "pinyin": "bǐ",
    "pinyinPlain": "bi",
    "tone": 3,
    "meaning": "so sánh",
    "hanViet": "Tỷ",
    "group": 7,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "比较",
        "py": "bǐjiào",
        "vi": "tương đối"
      },
      {
        "zh": "比赛",
        "py": "bǐsài",
        "vi": "cuộc thi"
      }
    ],
    "example": {
      "zh": "我比弟弟高一点。",
      "py": "Wǒ bǐ dìdi gāo yìdiǎn.",
      "vi": "Tôi cao hơn em trai một chút."
    }
  },
  {
    "id": 220,
    "hanzi": "阶",
    "pinyin": "jiē",
    "pinyinPlain": "jie",
    "tone": 1,
    "meaning": "bậc, cấp",
    "hanViet": "Giai",
    "group": 7,
    "hsk": 3,
    "topic": "places",
    "strokes": 6,
    "words": [
      {
        "zh": "台阶",
        "py": "táijiē",
        "vi": "bậc thang"
      },
      {
        "zh": "阶段",
        "py": "jiēduàn",
        "vi": "giai đoạn"
      }
    ],
    "example": {
      "zh": "我们正在入门阶段。",
      "py": "Wǒmen zhèngzài rùmén jiēduàn.",
      "vi": "Chúng ta đang ở giai đoạn nhập môn."
    }
  },
  {
    "id": 221,
    "hanzi": "连",
    "pinyin": "lián",
    "pinyinPlain": "lian",
    "tone": 2,
    "meaning": "liền, nối",
    "hanViet": "Liên",
    "group": 7,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "连忙",
        "py": "liánmáng",
        "vi": "vội vàng"
      },
      {
        "zh": "连...都...",
        "py": "lián...dōu...",
        "vi": "đến cả...cũng..."
      }
    ],
    "example": {
      "zh": "他连汉字也会写了！",
      "py": "Tā lián Hànzì yě huì xiě le!",
      "vi": "Cậu ấy đến cả chữ Hán cũng biết viết rồi!"
    }
  },
  {
    "id": 222,
    "hanzi": "车",
    "pinyin": "chē",
    "pinyinPlain": "che",
    "tone": 1,
    "meaning": "xe",
    "hanViet": "Xa",
    "group": 7,
    "hsk": 1,
    "topic": "places",
    "strokes": 4,
    "words": [
      {
        "zh": "汽车",
        "py": "qìchē",
        "vi": "ô tô"
      },
      {
        "zh": "火车",
        "py": "huǒchē",
        "vi": "tàu hỏa"
      }
    ],
    "example": {
      "zh": "我每天骑车去学校。",
      "py": "Wǒ měitiān qíchē qù xuéxiào.",
      "vi": "Mỗi ngày tôi đạp xe đến trường."
    }
  },
  {
    "id": 223,
    "hanzi": "重",
    "pinyin": "zhòng",
    "pinyinPlain": "zhong",
    "tone": 4,
    "meaning": "nặng, quan trọng",
    "hanViet": "Trọng",
    "group": 7,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 9,
    "words": [
      {
        "zh": "重要",
        "py": "zhòngyào",
        "vi": "quan trọng"
      },
      {
        "zh": "很重",
        "py": "hěn zhòng",
        "vi": "rất nặng"
      }
    ],
    "example": {
      "zh": "这个箱子太重了。",
      "py": "Zhège xiāngzi tài zhòng le.",
      "vi": "Cái vali này nặng quá."
    }
  },
  {
    "id": 224,
    "hanzi": "便",
    "pinyin": "biàn",
    "pinyinPlain": "bian",
    "tone": 4,
    "meaning": "tiện lợi",
    "hanViet": "Tiện",
    "group": 7,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 9,
    "words": [
      {
        "zh": "方便",
        "py": "fāngbiàn",
        "vi": "thuận tiện"
      },
      {
        "zh": "便宜",
        "py": "piányi",
        "vi": "rẻ"
      }
    ],
    "example": {
      "zh": "这里买东西非常方便。",
      "py": "Zhèlǐ mǎi dōngxi fēicháng fāngbiàn.",
      "vi": "Ở đây mua sắm rất thuận tiện."
    }
  },
  {
    "id": 225,
    "hanzi": "斗",
    "pinyin": "dǒu",
    "pinyinPlain": "dou",
    "tone": 3,
    "meaning": "cái phễu / dòu: đấu",
    "hanViet": "Đấu",
    "group": 7,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "奋斗",
        "py": "fèndòu",
        "vi": "phấn đấu"
      },
      {
        "zh": "战斗",
        "py": "zhàndòu",
        "vi": "chiến đấu"
      }
    ],
    "example": {
      "zh": "为了梦想而努力奋斗。",
      "py": "Wèile mèngxiǎng ér nǔlì fèndòu.",
      "vi": "Nỗ lực phấn đấu vì ước mơ."
    }
  },
  {
    "id": 226,
    "hanzi": "马",
    "pinyin": "mǎ",
    "pinyinPlain": "ma",
    "tone": 3,
    "meaning": "ngựa",
    "hanViet": "Mã",
    "group": 7,
    "hsk": 2,
    "topic": "animals",
    "strokes": 3,
    "words": [
      {
        "zh": "马上",
        "py": "mǎshàng",
        "vi": "ngay lập tức"
      },
      {
        "zh": "马路",
        "py": "mǎlù",
        "vi": "đường cái"
      }
    ],
    "example": {
      "zh": "等一下，我马上就到。",
      "py": "Děng yíxià, wǒ mǎshàng jiù dào.",
      "vi": "Đợi một lát, tôi đến ngay đây."
    }
  },
  {
    "id": 227,
    "hanzi": "哪",
    "pinyin": "nǎ",
    "pinyinPlain": "na",
    "tone": 3,
    "meaning": "nào, đâu",
    "hanViet": "Na",
    "group": 7,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 9,
    "words": [
      {
        "zh": "哪里",
        "py": "nǎlǐ",
        "vi": "ở đâu"
      },
      {
        "zh": "哪个",
        "py": "nǎ gè",
        "vi": "cái nào"
      }
    ],
    "example": {
      "zh": "你是哪国人？",
      "py": "Nǐ shì nǎ guó rén?",
      "vi": "Bạn là người nước nào?"
    }
  },
  {
    "id": 228,
    "hanzi": "化",
    "pinyin": "huà",
    "pinyinPlain": "hua",
    "tone": 4,
    "meaning": "biến thành",
    "hanViet": "Hóa",
    "group": 7,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "文化",
        "py": "wénhuà",
        "vi": "văn hóa"
      },
      {
        "zh": "变化",
        "py": "biànhuà",
        "vi": "thay đổi"
      }
    ],
    "example": {
      "zh": "几年不见，这里变化真大。",
      "py": "Jǐ nián bú jiàn, zhèlǐ biànhuà zhēn dà.",
      "vi": "Vài năm không gặp, nơi này thay đổi lớn quá."
    }
  },
  {
    "id": 229,
    "hanzi": "太",
    "pinyin": "tài",
    "pinyinPlain": "tai",
    "tone": 4,
    "meaning": "quá, rất",
    "hanViet": "Thái",
    "group": 7,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "太阳",
        "py": "tàiyáng",
        "vi": "mặt trời"
      },
      {
        "zh": "太好了",
        "py": "tài hǎo le",
        "vi": "tốt quá rồi"
      }
    ],
    "example": {
      "zh": "这首歌太好听了！",
      "py": "Zhè shǒu gē tài hǎotīng le!",
      "vi": "Bài hát này hay quá đi!"
    }
  },
  {
    "id": 230,
    "hanzi": "指",
    "pinyin": "zhǐ",
    "pinyinPlain": "zhi",
    "tone": 3,
    "meaning": "chỉ, ngón tay",
    "hanViet": "Chỉ",
    "group": 7,
    "hsk": 3,
    "topic": "body",
    "strokes": 9,
    "words": [
      {
        "zh": "手指",
        "py": "shǒuzhǐ",
        "vi": "ngón tay"
      },
      {
        "zh": "指南针",
        "py": "zhǐnánzhēn",
        "vi": "la bàn"
      }
    ],
    "example": {
      "zh": "请看我指的方向。",
      "py": "Qǐng kàn wǒ zhǐ de fāngxiàng.",
      "vi": "Hãy nhìn theo hướng tôi chỉ."
    }
  },
  {
    "id": 231,
    "hanzi": "变",
    "pinyin": "biàn",
    "pinyinPlain": "bian",
    "tone": 4,
    "meaning": "thay đổi",
    "hanViet": "Biến",
    "group": 7,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "变化",
        "py": "biànhuà",
        "vi": "biến hóa"
      },
      {
        "zh": "变成",
        "py": "biànchéng",
        "vi": "biến thành"
      }
    ],
    "example": {
      "zh": "天气变得越来越暖和了。",
      "py": "Tiānqì biànde yuèláiyuè nuǎnhuo le.",
      "vi": "Thời tiết trở nên ngày càng ấm áp."
    }
  },
  {
    "id": 232,
    "hanzi": "社",
    "pinyin": "shè",
    "pinyinPlain": "she",
    "tone": 4,
    "meaning": "xã hội, tổ chức",
    "hanViet": "Xã",
    "group": 7,
    "hsk": 3,
    "topic": "places",
    "strokes": 7,
    "words": [
      {
        "zh": "社会",
        "py": "shèhuì",
        "vi": "xã hội"
      },
      {
        "zh": "社区",
        "py": "shèqū",
        "vi": "khu dân cư"
      }
    ],
    "example": {
      "zh": "大学生要多了解社会。",
      "py": "Dàxuésheng yào duō liǎojiě shèhuì.",
      "vi": "Sinh viên cần tìm hiểu thêm về xã hội."
    }
  },
  {
    "id": 233,
    "hanzi": "似",
    "pinyin": "sì",
    "pinyinPlain": "si",
    "tone": 4,
    "meaning": "giống",
    "hanViet": "Tự",
    "group": 7,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "似乎",
        "py": "sìhū",
        "vi": "dường như"
      },
      {
        "zh": "相似",
        "py": "xiāngsì",
        "vi": "tương tự"
      }
    ],
    "example": {
      "zh": "这两个字长得非常相似。",
      "py": "Zhè liǎng gè zì zhǎng de fēicháng xiāngsì.",
      "vi": "Hai chữ này trông rất giống nhau."
    }
  },
  {
    "id": 234,
    "hanzi": "士",
    "pinyin": "shì",
    "pinyinPlain": "shi",
    "tone": 4,
    "meaning": "binh sĩ, học giả",
    "hanViet": "Sĩ",
    "group": 7,
    "hsk": 3,
    "topic": "people",
    "strokes": 3,
    "words": [
      {
        "zh": "护士",
        "py": "hùshi",
        "vi": "y tá"
      },
      {
        "zh": "博士",
        "py": "bóshì",
        "vi": "tiến sĩ"
      }
    ],
    "example": {
      "zh": "姐姐在医院当护士。",
      "py": "Jiějie zài yīyuàn dāng hùshi.",
      "vi": "Chị gái làm y tá ở bệnh viện."
    }
  },
  {
    "id": 235,
    "hanzi": "者",
    "pinyin": "zhě",
    "pinyinPlain": "zhe",
    "tone": 3,
    "meaning": "người làm gì đó",
    "hanViet": "Giả",
    "group": 7,
    "hsk": 2,
    "topic": "people",
    "strokes": 8,
    "words": [
      {
        "zh": "记者",
        "py": "jìzhě",
        "vi": "phóng viên"
      },
      {
        "zh": "或者",
        "py": "huòzhě",
        "vi": "hoặc là"
      }
    ],
    "example": {
      "zh": "喝茶或者喝咖啡都可以。",
      "py": "Hē chá huòzhě hē kāfēi dōu kěyǐ.",
      "vi": "Uống trà hoặc uống cà phê đều được."
    }
  },
  {
    "id": 236,
    "hanzi": "干",
    "pinyin": "gān",
    "pinyinPlain": "gan",
    "tone": 1,
    "meaning": "khô / gàn: làm",
    "hanViet": "Can",
    "group": 7,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 3,
    "words": [
      {
        "zh": "干净",
        "py": "gānjìng",
        "vi": "sạch sẽ"
      },
      {
        "zh": "饼干",
        "py": "bǐnggān",
        "vi": "bánh quy"
      }
    ],
    "example": {
      "zh": "衣服已经干了。",
      "py": "Yīfu yǐjīng gān le.",
      "vi": "Quần áo đã khô rồi."
    }
  },
  {
    "id": 237,
    "hanzi": "石",
    "pinyin": "shí",
    "pinyinPlain": "shi",
    "tone": 2,
    "meaning": "đá",
    "hanViet": "Thạch",
    "group": 7,
    "hsk": 3,
    "topic": "nature",
    "strokes": 5,
    "words": [
      {
        "zh": "石头",
        "py": "shítou",
        "vi": "hòn đá"
      },
      {
        "zh": "宝石",
        "py": "bǎoshí",
        "vi": "đá quý"
      }
    ],
    "example": {
      "zh": "路边有一块大石头。",
      "py": "Lùbiān yǒu yí kuài dà shítou.",
      "vi": "Bên đường có một tảng đá lớn."
    }
  },
  {
    "id": 238,
    "hanzi": "满",
    "pinyin": "mǎn",
    "pinyinPlain": "man",
    "tone": 3,
    "meaning": "đầy, đủ",
    "hanViet": "Mãn",
    "group": 7,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 13,
    "words": [
      {
        "zh": "满意",
        "py": "mǎnyì",
        "vi": "hài lòng"
      },
      {
        "zh": "满了",
        "py": "mǎn le",
        "vi": "đầy rồi"
      }
    ],
    "example": {
      "zh": "杯子里的水倒满了。",
      "py": "Bēizi lǐ de shuǐ dàomǎn le.",
      "vi": "Nước trong cốc đã rót đầy rồi."
    }
  },
  {
    "id": 239,
    "hanzi": "日",
    "pinyin": "rì",
    "pinyinPlain": "ri",
    "tone": 4,
    "meaning": "ngày, mặt trời",
    "hanViet": "Nhật",
    "group": 7,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "生日",
        "py": "shēngrì",
        "vi": "sinh nhật"
      },
      {
        "zh": "节日",
        "py": "jiérì",
        "vi": "ngày lễ"
      }
    ],
    "example": {
      "zh": "祝你生日快乐！",
      "py": "Zhù nǐ shēngrì kuàilè!",
      "vi": "Chúc bạn sinh nhật vui vẻ!"
    }
  },
  {
    "id": 240,
    "hanzi": "决",
    "pinyin": "jué",
    "pinyinPlain": "jue",
    "tone": 2,
    "meaning": "vỡ, dứt khoát",
    "hanViet": "Quyết",
    "group": 7,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "决定",
        "py": "juédìng",
        "vi": "quyết định"
      },
      {
        "zh": "解决",
        "py": "jiějué",
        "vi": "giải quyết"
      }
    ],
    "example": {
      "zh": "我决定每天学二十个字。",
      "py": "Wǒ juédìng měitiān xué èrshí gè zì.",
      "vi": "Tôi quyết định mỗi ngày học 20 chữ."
    }
  },
  {
    "id": 241,
    "hanzi": "百",
    "pinyin": "bǎi",
    "pinyinPlain": "bai",
    "tone": 3,
    "meaning": "một trăm",
    "hanViet": "Bách",
    "group": 7,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 6,
    "words": [
      {
        "zh": "一百",
        "py": "yìbǎi",
        "vi": "một trăm"
      },
      {
        "zh": "百分之百",
        "py": "bǎifēnzhī bǎi",
        "vi": "100%"
      }
    ],
    "example": {
      "zh": "这件外套两百块。",
      "py": "Zhè jiàn wàitào liǎngbǎi kuài.",
      "vi": "Chiếc áo khoác này giá 200 tệ."
    }
  },
  {
    "id": 242,
    "hanzi": "原",
    "pinyin": "yuán",
    "pinyinPlain": "yuan",
    "tone": 2,
    "meaning": "thảo nguyên, nguyên bản",
    "hanViet": "Nguyên",
    "group": 7,
    "hsk": 2,
    "topic": "nature",
    "strokes": 10,
    "words": [
      {
        "zh": "原来",
        "py": "yuánlái",
        "vi": "hóa ra, vốn dĩ"
      },
      {
        "zh": "原因",
        "py": "yuányīn",
        "vi": "nguyên nhân"
      }
    ],
    "example": {
      "zh": "原来你也是学生！",
      "py": "Yuánlái nǐ yě shì xuésheng!",
      "vi": "Hóa ra bạn cũng là học sinh!"
    }
  },
  {
    "id": 243,
    "hanzi": "拿",
    "pinyin": "ná",
    "pinyinPlain": "na",
    "tone": 2,
    "meaning": "cầm, lấy",
    "hanViet": "Nã",
    "group": 7,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "拿来",
        "py": "nálái",
        "vi": "lấy lại đây"
      },
      {
        "zh": "拿着",
        "py": "názhe",
        "vi": "đang cầm"
      }
    ],
    "example": {
      "zh": "他手里拿着一本书。",
      "py": "Tā shǒulǐ názhe yì běn shū.",
      "vi": "Trên tay anh ấy đang cầm một quyển sách."
    }
  },
  {
    "id": 244,
    "hanzi": "群",
    "pinyin": "qún",
    "pinyinPlain": "qun",
    "tone": 2,
    "meaning": "nhóm, bầy",
    "hanViet": "Quần",
    "group": 7,
    "hsk": 3,
    "topic": "animals",
    "strokes": 13,
    "words": [
      {
        "zh": "一群羊",
        "py": "yì qún yáng",
        "vi": "một đàn cừu"
      },
      {
        "zh": "群众",
        "py": "qúnzhòng",
        "vi": "quần chúng"
      }
    ],
    "example": {
      "zh": "草地上有一群白羊。",
      "py": "Cǎodì shàng yǒu yì qún bái yáng.",
      "vi": "Trên đồng cỏ có một đàn cừu trắng."
    }
  },
  {
    "id": 245,
    "hanzi": "究",
    "pinyin": "jiū",
    "pinyinPlain": "jiu",
    "tone": 1,
    "meaning": "nghiên cứu",
    "hanViet": "Cứu",
    "group": 7,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "研究",
        "py": "yánjiū",
        "vi": "nghiên cứu"
      },
      {
        "zh": "究竟",
        "py": "jiūjìng",
        "vi": "rốt cuộc"
      }
    ],
    "example": {
      "zh": "哥哥在大学研究历史。",
      "py": "Gēge zài dàxué yánjiū lìshǐ.",
      "vi": "Anh trai nghiên cứu lịch sử ở trường đại học."
    }
  },
  {
    "id": 246,
    "hanzi": "各",
    "pinyin": "gè",
    "pinyinPlain": "ge",
    "tone": 4,
    "meaning": "mỗi, từng",
    "hanViet": "Các",
    "group": 8,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "各位",
        "py": "gèwèi",
        "vi": "các vị"
      },
      {
        "zh": "各种",
        "py": "gèzhǒng",
        "vi": "các loại"
      }
    ],
    "example": {
      "zh": "各位同学，早上好！",
      "py": "Gèwèi tóngxué, zǎoshang hǎo!",
      "vi": "Chào buổi sáng các bạn học sinh!"
    }
  },
  {
    "id": 247,
    "hanzi": "六",
    "pinyin": "liù",
    "pinyinPlain": "liu",
    "tone": 4,
    "meaning": "sáu",
    "hanViet": "Lục",
    "group": 8,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "六月",
        "py": "liùyuè",
        "vi": "tháng Sáu"
      },
      {
        "zh": "星期六",
        "py": "xīngqīliù",
        "vi": "thứ Bảy"
      }
    ],
    "example": {
      "zh": "星期六我们去爬山。",
      "py": "Xīngqīliù wǒmen qù páshān.",
      "vi": "Thứ Bảy chúng ta đi leo núi."
    }
  },
  {
    "id": 248,
    "hanzi": "本",
    "pinyin": "běn",
    "pinyinPlain": "ben",
    "tone": 3,
    "meaning": "quyển (lượng từ)",
    "hanViet": "Bản",
    "group": 8,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "一本书",
        "py": "yì běn shū",
        "vi": "một quyển sách"
      },
      {
        "zh": "本来",
        "py": "běnlái",
        "vi": "vốn dĩ"
      }
    ],
    "example": {
      "zh": "桌上有三本汉语书。",
      "py": "Zhuōshàng yǒu sān běn Hànyǔ shū.",
      "vi": "Trên bàn có ba quyển sách tiếng Hán."
    }
  },
  {
    "id": 249,
    "hanzi": "思",
    "pinyin": "sī",
    "pinyinPlain": "si",
    "tone": 1,
    "meaning": "nghĩ",
    "hanViet": "Tư",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "意思",
        "py": "yìsi",
        "vi": "ý nghĩa"
      },
      {
        "zh": "思考",
        "py": "sīkǎo",
        "vi": "suy nghĩ"
      }
    ],
    "example": {
      "zh": "这个问题值得思考。",
      "py": "Zhège wèntí zhídé sīkǎo.",
      "vi": "Vấn đề này đáng để suy nghĩ."
    }
  },
  {
    "id": 250,
    "hanzi": "解",
    "pinyin": "jiě",
    "pinyinPlain": "jie",
    "tone": 3,
    "meaning": "tháo, cởi, giải",
    "hanViet": "Giải",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 13,
    "words": [
      {
        "zh": "了解",
        "py": "liǎojiě",
        "vi": "tìm hiểu"
      },
      {
        "zh": "解决",
        "py": "jiějué",
        "vi": "giải quyết"
      }
    ],
    "example": {
      "zh": "问题已经解决了。",
      "py": "Wèntí yǐjīng jiějué le.",
      "vi": "Vấn đề đã được giải quyết rồi."
    }
  },
  {
    "id": 251,
    "hanzi": "立",
    "pinyin": "lì",
    "pinyinPlain": "li",
    "tone": 4,
    "meaning": "đứng, lập nên",
    "hanViet": "Lập",
    "group": 8,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "立刻",
        "py": "lìkè",
        "vi": "lập tức"
      },
      {
        "zh": "建立",
        "py": "jiànlì",
        "vi": "xây dựng"
      }
    ],
    "example": {
      "zh": "听到消息，他立刻跑回来了。",
      "py": "Tīngdào xiāoxi, tā lìkè pǎo huílái le.",
      "vi": "Nghe tin, anh ấy lập tức chạy về."
    }
  },
  {
    "id": 252,
    "hanzi": "河",
    "pinyin": "hé",
    "pinyinPlain": "he",
    "tone": 2,
    "meaning": "sông",
    "hanViet": "Hà",
    "group": 8,
    "hsk": 2,
    "topic": "nature",
    "strokes": 8,
    "words": [
      {
        "zh": "小河",
        "py": "xiǎohé",
        "vi": "con sông nhỏ"
      },
      {
        "zh": "河边",
        "py": "hébiān",
        "vi": "bờ sông"
      }
    ],
    "example": {
      "zh": "河水非常清澈。",
      "py": "Héshuǐ fēicháng qīngchè.",
      "vi": "Nước sông vô cùng trong vắt."
    }
  },
  {
    "id": 253,
    "hanzi": "爸",
    "pinyin": "bà",
    "pinyinPlain": "ba",
    "tone": 4,
    "meaning": "ba, bố",
    "hanViet": "Ba",
    "group": 8,
    "hsk": 1,
    "topic": "people",
    "strokes": 8,
    "words": [
      {
        "zh": "爸爸",
        "py": "bàba",
        "vi": "bố, ba"
      }
    ],
    "example": {
      "zh": "我爸爸非常喜欢喝茶。",
      "py": "Wǒ bàba fēicháng xǐhuan hē chá.",
      "vi": "Bố tôi rất thích uống trà."
    }
  },
  {
    "id": 254,
    "hanzi": "村",
    "pinyin": "cūn",
    "pinyinPlain": "cun",
    "tone": 1,
    "meaning": "làng, thôn",
    "hanViet": "Thôn",
    "group": 8,
    "hsk": 3,
    "topic": "places",
    "strokes": 7,
    "words": [
      {
        "zh": "农村",
        "py": "nóngcūn",
        "vi": "nông thôn"
      },
      {
        "zh": "村子",
        "py": "cūnzi",
        "vi": "ngôi làng"
      }
    ],
    "example": {
      "zh": "爷爷奶奶住在农村。",
      "py": "Yéye nǎinai zhù zài nóngcūn.",
      "vi": "Ông bà nội sống ở nông thôn."
    }
  },
  {
    "id": 255,
    "hanzi": "八",
    "pinyin": "bā",
    "pinyinPlain": "ba",
    "tone": 1,
    "meaning": "tám",
    "hanViet": "Bát",
    "group": 8,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 2,
    "words": [
      {
        "zh": "八点",
        "py": "bā diǎn",
        "vi": "8 giờ"
      },
      {
        "zh": "八月",
        "py": "bāyuè",
        "vi": "tháng Tám"
      }
    ],
    "example": {
      "zh": "我们八点开始上课。",
      "py": "Wǒmen bā diǎn kāishǐ shàngkè.",
      "vi": "Chúng tôi bắt đầu vào học lúc 8 giờ."
    }
  },
  {
    "id": 256,
    "hanzi": "难",
    "pinyin": "nán",
    "pinyinPlain": "nan",
    "tone": 2,
    "meaning": "khó",
    "hanViet": "Nan",
    "group": 8,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "难过",
        "py": "nánguò",
        "vi": "buồn bã"
      },
      {
        "zh": "困难",
        "py": "kùnnan",
        "vi": "khó khăn"
      }
    ],
    "example": {
      "zh": "这道题一点儿也不难。",
      "py": "Zhè dào tí yìdiǎnr yě bù nán.",
      "vi": "Câu hỏi này chẳng khó chút nào."
    }
  },
  {
    "id": 257,
    "hanzi": "早",
    "pinyin": "zǎo",
    "pinyinPlain": "zao",
    "tone": 3,
    "meaning": "sớm",
    "hanViet": "Tảo",
    "group": 8,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 6,
    "words": [
      {
        "zh": "早上",
        "py": "zǎoshang",
        "vi": "buổi sáng"
      },
      {
        "zh": "早饭",
        "py": "zǎofàn",
        "vi": "bữa sáng"
      }
    ],
    "example": {
      "zh": "你今天起得真早！",
      "py": "Nǐ jīntiān qǐ de zhēn zǎo!",
      "vi": "Hôm nay bạn dậy thật sớm!"
    }
  },
  {
    "id": 258,
    "hanzi": "论",
    "pinyin": "lùn",
    "pinyinPlain": "lun",
    "tone": 4,
    "meaning": "bàn luận",
    "hanViet": "Luận",
    "group": 8,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "讨论",
        "py": "tǎolùn",
        "vi": "thảo luận"
      },
      {
        "zh": "无论",
        "py": "wúlùn",
        "vi": "bất kể"
      }
    ],
    "example": {
      "zh": "大家一起讨论一下吧。",
      "py": "Dàjiā yìqǐ tǎolùn yíxià ba.",
      "vi": "Mọi người cùng thảo luận một chút nhé."
    }
  },
  {
    "id": 259,
    "hanzi": "吗",
    "pinyin": "ma",
    "pinyinPlain": "ma",
    "tone": 0,
    "meaning": "phải không, à",
    "hanViet": "Ma",
    "group": 8,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "好吗",
        "py": "hǎo ma",
        "vi": "được không?"
      },
      {
        "zh": "是吗",
        "py": "shì ma",
        "vi": "thật vậy sao?"
      }
    ],
    "example": {
      "zh": "你喜欢吃中国菜吗？",
      "py": "Nǐ xǐhuan chī Zhōngguó cài ma?",
      "vi": "Bạn có thích ăn món Trung Quốc không?"
    }
  },
  {
    "id": 260,
    "hanzi": "根",
    "pinyin": "gēn",
    "pinyinPlain": "gen",
    "tone": 1,
    "meaning": "rễ, gốc",
    "hanViet": "Căn",
    "group": 8,
    "hsk": 3,
    "topic": "nature",
    "strokes": 10,
    "words": [
      {
        "zh": "根据",
        "py": "gēnjù",
        "vi": "dựa theo"
      },
      {
        "zh": "树根",
        "py": "shùgēn",
        "vi": "rễ cây"
      }
    ],
    "example": {
      "zh": "请根据课文回答问题。",
      "py": "Qǐng gēnjù kèwén huídá wèntí.",
      "vi": "Hãy trả lời câu hỏi dựa theo bài khóa."
    }
  },
  {
    "id": 261,
    "hanzi": "共",
    "pinyin": "gòng",
    "pinyinPlain": "gong",
    "tone": 4,
    "meaning": "cùng, chung",
    "hanViet": "Cộng",
    "group": 8,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "一共",
        "py": "yígòng",
        "vi": "tổng cộng"
      },
      {
        "zh": "公共汽车",
        "py": "gōnggòng qìchē",
        "vi": "xe buýt"
      }
    ],
    "example": {
      "zh": "这些苹果一共二十块。",
      "py": "Zhèxiē píngguǒ yígòng èrshí kuài.",
      "vi": "Chỗ táo này tổng cộng 20 tệ."
    }
  },
  {
    "id": 262,
    "hanzi": "让",
    "pinyin": "ràng",
    "pinyinPlain": "rang",
    "tone": 4,
    "meaning": "nhường, để",
    "hanViet": "Nhượng",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "让我",
        "py": "ràng wǒ",
        "vi": "để tôi"
      },
      {
        "zh": "礼让",
        "py": "lǐràng",
        "vi": "nhường nhịn"
      }
    ],
    "example": {
      "zh": "老师让我们多读课文。",
      "py": "Lǎoshī ràng wǒmen duō dú kèwén.",
      "vi": "Thầy giáo bảo chúng tôi đọc bài khóa nhiều hơn."
    }
  },
  {
    "id": 263,
    "hanzi": "相",
    "pinyin": "xiāng",
    "pinyinPlain": "xiang",
    "tone": 1,
    "meaning": "lẫn nhau",
    "hanViet": "Tương",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "相信",
        "py": "xiāngxìn",
        "vi": "tin tưởng"
      },
      {
        "zh": "互相",
        "py": "hùxiāng",
        "vi": "lẫn nhau"
      }
    ],
    "example": {
      "zh": "同学之间要互相帮助。",
      "py": "Tóngxué zhījiān yào hùxiāng bāngzhù.",
      "vi": "Bạn học với nhau phải giúp đỡ lẫn nhau."
    }
  },
  {
    "id": 264,
    "hanzi": "研",
    "pinyin": "yán",
    "pinyinPlain": "yan",
    "tone": 2,
    "meaning": "nghiên cứu",
    "hanViet": "Nghiên",
    "group": 8,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "研究",
        "py": "yánjiū",
        "vi": "nghiên cứu"
      },
      {
        "zh": "研究生",
        "py": "yánjiūshēng",
        "vi": "nghiên cứu sinh"
      }
    ],
    "example": {
      "zh": "我们一起研究这个语法。",
      "py": "Wǒmen yìqǐ yánjiū zhège yǔfǎ.",
      "vi": "Chúng ta cùng nghiên cứu điểm ngữ pháp này."
    }
  },
  {
    "id": 265,
    "hanzi": "今",
    "pinyin": "jīn",
    "pinyinPlain": "jin",
    "tone": 1,
    "meaning": "nay, hiện nay",
    "hanViet": "Kim",
    "group": 8,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "今天",
        "py": "jīntiān",
        "vi": "hôm nay"
      },
      {
        "zh": "今年",
        "py": "jīnnián",
        "vi": "năm nay"
      }
    ],
    "example": {
      "zh": "今天是星期几？",
      "py": "Jīntiān shì xīngqījǐ?",
      "vi": "Hôm nay là thứ mấy?"
    }
  },
  {
    "id": 266,
    "hanzi": "其",
    "pinyin": "qí",
    "pinyinPlain": "qi",
    "tone": 2,
    "meaning": "của nó, họ",
    "hanViet": "Kỳ",
    "group": 8,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "其实",
        "py": "qíshí",
        "vi": "thật ra"
      },
      {
        "zh": "其他",
        "py": "qítā",
        "vi": "khác"
      }
    ],
    "example": {
      "zh": "你还有其他问题吗？",
      "py": "Nǐ hái yǒu qítā wèntí ma?",
      "vi": "Bạn còn câu hỏi nào khác không?"
    }
  },
  {
    "id": 267,
    "hanzi": "书",
    "pinyin": "shū",
    "pinyinPlain": "shu",
    "tone": 1,
    "meaning": "sách",
    "hanViet": "Thư",
    "group": 8,
    "hsk": 1,
    "topic": "home",
    "strokes": 4,
    "words": [
      {
        "zh": "看书",
        "py": "kànshū",
        "vi": "đọc sách"
      },
      {
        "zh": "书包",
        "py": "shūbāo",
        "vi": "cặp sách"
      }
    ],
    "example": {
      "zh": "我的书包里有三本书。",
      "py": "Wǒ de shūbāo lǐ yǒu sān běn shū.",
      "vi": "Trong cặp sách của tôi có ba quyển sách."
    }
  },
  {
    "id": 268,
    "hanzi": "坐",
    "pinyin": "zuò",
    "pinyinPlain": "zuo",
    "tone": 4,
    "meaning": "ngồi",
    "hanViet": "Tọa",
    "group": 8,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "请坐",
        "py": "qǐng zuò",
        "vi": "mời ngồi"
      },
      {
        "zh": "坐车",
        "py": "zuòchē",
        "vi": "đi xe"
      }
    ],
    "example": {
      "zh": "请坐，喝杯茶吧。",
      "py": "Qǐng zuò, hē bēi chá ba.",
      "vi": "Mời ngồi, uống tách trà nhé."
    }
  },
  {
    "id": 269,
    "hanzi": "接",
    "pinyin": "jiē",
    "pinyinPlain": "jie",
    "tone": 1,
    "meaning": "nhận, đón",
    "hanViet": "Tiếp",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 11,
    "words": [
      {
        "zh": "接电话",
        "py": "jiē diànhuà",
        "vi": "nghe điện thoại"
      },
      {
        "zh": "直接",
        "py": "zhíjiē",
        "vi": "trực tiếp"
      }
    ],
    "example": {
      "zh": "我去车站接朋友。",
      "py": "Wǒ qù chēzhàn jiē péngyou.",
      "vi": "Tôi ra nhà ga đón bạn."
    }
  },
  {
    "id": 270,
    "hanzi": "应",
    "pinyin": "yīng",
    "pinyinPlain": "ying",
    "tone": 1,
    "meaning": "nên, cần",
    "hanViet": "Ưng",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "应该",
        "py": "yīnggāi",
        "vi": "nên"
      },
      {
        "zh": "答应",
        "py": "dāying",
        "vi": "đồng ý"
      }
    ],
    "example": {
      "zh": "我们应该早睡早起。",
      "py": "Wǒmen yīnggāi zǎoshuì zǎoqǐ.",
      "vi": "Chúng ta nên ngủ sớm dậy sớm."
    }
  },
  {
    "id": 271,
    "hanzi": "关",
    "pinyin": "guān",
    "pinyinPlain": "guan",
    "tone": 1,
    "meaning": "đóng, liên quan",
    "hanViet": "Quan",
    "group": 8,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "关门",
        "py": "guānmén",
        "vi": "đóng cửa"
      },
      {
        "zh": "没关系",
        "py": "méi guānxi",
        "vi": "không sao đâu"
      }
    ],
    "example": {
      "zh": "风太大了，快关窗吧。",
      "py": "Fēng tài dà le, kuài guānchuāng ba.",
      "vi": "Gió to quá, mau đóng cửa sổ lại đi."
    }
  },
  {
    "id": 272,
    "hanzi": "信",
    "pinyin": "xìn",
    "pinyinPlain": "xin",
    "tone": 4,
    "meaning": "tin, thư",
    "hanViet": "Tín",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "相信",
        "py": "xiāngxìn",
        "vi": "tin tưởng"
      },
      {
        "zh": "写信",
        "py": "xiěxìn",
        "vi": "viết thư"
      }
    ],
    "example": {
      "zh": "我相信你一定行！",
      "py": "Wǒ xiāngxìn nǐ yídìng xíng!",
      "vi": "Tôi tin bạn nhất định làm được!"
    }
  },
  {
    "id": 273,
    "hanzi": "觉",
    "pinyin": "jué",
    "pinyinPlain": "jue",
    "tone": 2,
    "meaning": "cảm thấy / jiào: ngủ",
    "hanViet": "Giác",
    "group": 8,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "觉得",
        "py": "juéde",
        "vi": "cảm thấy"
      },
      {
        "zh": "睡觉",
        "py": "shuìjiào",
        "vi": "đi ngủ"
      }
    ],
    "example": {
      "zh": "我觉得汉字很有趣。",
      "py": "Wǒ juéde Hànzì hěn yǒuqù.",
      "vi": "Tôi cảm thấy chữ Hán rất thú vị."
    }
  },
  {
    "id": 274,
    "hanzi": "死",
    "pinyin": "sǐ",
    "pinyinPlain": "si",
    "tone": 3,
    "meaning": "chết",
    "hanViet": "Tử",
    "group": 8,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "累死了",
        "py": "lèisǐ le",
        "vi": "mệt chết mất"
      },
      {
        "zh": "热死了",
        "py": "rèsǐ le",
        "vi": "nóng chết đi được"
      }
    ],
    "example": {
      "zh": "今天真是热死了！",
      "py": "Jīntiān zhēnshi rèsǐ le!",
      "vi": "Hôm nay thật sự nóng chịu không nổi!"
    }
  },
  {
    "id": 275,
    "hanzi": "步",
    "pinyin": "bù",
    "pinyinPlain": "bu",
    "tone": 4,
    "meaning": "bước đi",
    "hanViet": "Bộ",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "跑步",
        "py": "pǎobù",
        "vi": "chạy bộ"
      },
      {
        "zh": "进步",
        "py": "jìnbù",
        "vi": "tiến bộ"
      }
    ],
    "example": {
      "zh": "你的中文进步真快！",
      "py": "Nǐ de Zhōngwén jìnbù zhēn kuài!",
      "vi": "Tiếng Trung của bạn tiến bộ thật nhanh!"
    }
  },
  {
    "id": 276,
    "hanzi": "反",
    "pinyin": "fǎn",
    "pinyinPlain": "fan",
    "tone": 3,
    "meaning": "ngược lại",
    "hanViet": "Phản",
    "group": 8,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 4,
    "words": [
      {
        "zh": "相反",
        "py": "xiāngfǎn",
        "vi": "trái ngược"
      },
      {
        "zh": "反对",
        "py": "fǎnduì",
        "vi": "phản đối"
      }
    ],
    "example": {
      "zh": "大和小是一对反义词。",
      "py": "Dà hé xiǎo shì yí duì fǎnyìcí.",
      "vi": "Lớn và nhỏ là một cặp từ trái nghĩa."
    }
  },
  {
    "id": 277,
    "hanzi": "处",
    "pinyin": "chù",
    "pinyinPlain": "chu",
    "tone": 4,
    "meaning": "nơi, chỗ",
    "hanViet": "Xứ",
    "group": 8,
    "hsk": 3,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "到处",
        "py": "dàochù",
        "vi": "khắp nơi"
      },
      {
        "zh": "好处",
        "py": "hǎochù",
        "vi": "lợi ích"
      }
    ],
    "example": {
      "zh": "多运动对身体有很多好处。",
      "py": "Duō yùndòng duì shēntǐ yǒu hěn duō hǎochù.",
      "vi": "Tập thể dục nhiều có rất nhiều lợi ích cho sức khỏe."
    }
  },
  {
    "id": 278,
    "hanzi": "记",
    "pinyin": "jì",
    "pinyinPlain": "ji",
    "tone": 4,
    "meaning": "ghi nhớ",
    "hanViet": "Ký",
    "group": 8,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "记得",
        "py": "jìde",
        "vi": "nhớ"
      },
      {
        "zh": "笔记本",
        "py": "bǐjìběn",
        "vi": "sổ ghi chép"
      }
    ],
    "example": {
      "zh": "我记住了这个新词。",
      "py": "Wǒ jìzhù le zhège xīn cí.",
      "vi": "Tôi đã nhớ kỹ từ mới này rồi."
    }
  },
  {
    "id": 279,
    "hanzi": "将",
    "pinyin": "jiāng",
    "pinyinPlain": "jiang",
    "tone": 1,
    "meaning": "sẽ, tương lai",
    "hanViet": "Tương",
    "group": 8,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 9,
    "words": [
      {
        "zh": "将来",
        "py": "jiānglái",
        "vi": "tương lai"
      },
      {
        "zh": "将要",
        "py": "jiāngyào",
        "vi": "sắp sửa"
      }
    ],
    "example": {
      "zh": "将来我想环游世界。",
      "py": "Jiānglái wǒ xiǎng huányóu shìjiè.",
      "vi": "Tương lai tôi muốn đi du lịch vòng quanh thế giới."
    }
  },
  {
    "id": 280,
    "hanzi": "千",
    "pinyin": "qiān",
    "pinyinPlain": "qian",
    "tone": 1,
    "meaning": "một nghìn",
    "hanViet": "Thiên",
    "group": 8,
    "hsk": 2,
    "topic": "numbers",
    "strokes": 3,
    "words": [
      {
        "zh": "一千",
        "py": "yìqiān",
        "vi": "một nghìn"
      },
      {
        "zh": "千万",
        "py": "qiānwàn",
        "vi": "nhất định"
      }
    ],
    "example": {
      "zh": "这座山有一千米高。",
      "py": "Zhè zuò shān yǒu yìqiān mǐ gāo.",
      "vi": "Ngọn núi này cao một nghìn mét."
    }
  },
  {
    "id": 281,
    "hanzi": "找",
    "pinyin": "zhǎo",
    "pinyinPlain": "zhao",
    "tone": 3,
    "meaning": "tìm",
    "hanViet": "Trảo",
    "group": 9,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "找到",
        "py": "zhǎodào",
        "vi": "tìm thấy"
      },
      {
        "zh": "寻找",
        "py": "xúnzhǎo",
        "vi": "tìm kiếm"
      }
    ],
    "example": {
      "zh": "我在找我的钥匙。",
      "py": "Wǒ zài zhǎo wǒ de yàoshi.",
      "vi": "Tôi đang tìm chìa khóa của mình."
    }
  },
  {
    "id": 282,
    "hanzi": "争",
    "pinyin": "zhēng",
    "pinyinPlain": "zheng",
    "tone": 1,
    "meaning": "tranh giành",
    "hanViet": "Tranh",
    "group": 9,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "竞争",
        "py": "jìngzhēng",
        "vi": "cạnh tranh"
      },
      {
        "zh": "争取",
        "py": "zhēngqǔ",
        "vi": "tranh thủ"
      }
    ],
    "example": {
      "zh": "我们要争取考出好成绩。",
      "py": "Wǒmen yào zhēngqǔ kǎochū hǎo chéngjì.",
      "vi": "Chúng ta hãy phấn đấu đạt điểm cao."
    }
  },
  {
    "id": 283,
    "hanzi": "领",
    "pinyin": "lǐng",
    "pinyinPlain": "ling",
    "tone": 3,
    "meaning": "lãnh, nhận",
    "hanViet": "Lĩnh",
    "group": 9,
    "hsk": 3,
    "topic": "people",
    "strokes": 11,
    "words": [
      {
        "zh": "领导",
        "py": "lǐngdǎo",
        "vi": "lãnh đạo"
      },
      {
        "zh": "领带",
        "py": "lǐngdài",
        "vi": "cà vạt"
      }
    ],
    "example": {
      "zh": "他是一位好领导。",
      "py": "Tā shì yí wèi hǎo lǐngdǎo.",
      "vi": "Ông ấy là một vị lãnh đạo tốt."
    }
  },
  {
    "id": 284,
    "hanzi": "或",
    "pinyin": "huò",
    "pinyinPlain": "huo",
    "tone": 4,
    "meaning": "hoặc",
    "hanViet": "Hoặc",
    "group": 9,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "或者",
        "py": "huòzhě",
        "vi": "hoặc là"
      },
      {
        "zh": "或许",
        "py": "huòxǔ",
        "vi": "có lẽ"
      }
    ],
    "example": {
      "zh": "我们坐地铁或者打车去吧。",
      "py": "Wǒmen zuò dìtiě huòzhě dǎchē qù ba.",
      "vi": "Chúng ta đi tàu điện ngầm hoặc bắt taxi nhé."
    }
  },
  {
    "id": 285,
    "hanzi": "师",
    "pinyin": "shī",
    "pinyinPlain": "shi",
    "tone": 1,
    "meaning": "thầy, sư",
    "hanViet": "Sư",
    "group": 9,
    "hsk": 1,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "老师",
        "py": "lǎoshī",
        "vi": "giáo viên"
      },
      {
        "zh": "厨师",
        "py": "chúshī",
        "vi": "đầu bếp"
      }
    ],
    "example": {
      "zh": "张老师教我们写汉字。",
      "py": "Zhāng lǎoshī jiāo wǒmen xiě Hànzì.",
      "vi": "Cô Trương dạy chúng tôi viết chữ Hán."
    }
  },
  {
    "id": 286,
    "hanzi": "结",
    "pinyin": "jié",
    "pinyinPlain": "jie",
    "tone": 2,
    "meaning": "kết, buộc",
    "hanViet": "Kết",
    "group": 9,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "结束",
        "py": "jiéshù",
        "vi": "kết thúc"
      },
      {
        "zh": "结果",
        "py": "jiéguǒ",
        "vi": "kết quả"
      }
    ],
    "example": {
      "zh": "考试下周结束。",
      "py": "Kǎoshì xiàzhōu jiéshù.",
      "vi": "Kỳ thi sẽ kết thúc vào tuần tới."
    }
  },
  {
    "id": 287,
    "hanzi": "块",
    "pinyin": "kuài",
    "pinyinPlain": "kuai",
    "tone": 4,
    "meaning": "miếng (lượng từ), tệ",
    "hanViet": "Khối",
    "group": 9,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "一块钱",
        "py": "yí kuài qián",
        "vi": "một tệ"
      },
      {
        "zh": "一块蛋糕",
        "py": "yí kuài dàngāo",
        "vi": "một miếng bánh"
      }
    ],
    "example": {
      "zh": "这碗面十五块钱。",
      "py": "Zhè wǎn miàn shíwǔ kuài qián.",
      "vi": "Bát mì này giá 15 tệ."
    }
  },
  {
    "id": 288,
    "hanzi": "跑",
    "pinyin": "pǎo",
    "pinyinPlain": "pao",
    "tone": 3,
    "meaning": "chạy",
    "hanViet": "Bào",
    "group": 9,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 12,
    "words": [
      {
        "zh": "跑步",
        "py": "pǎobù",
        "vi": "chạy bộ"
      },
      {
        "zh": "跑得快",
        "py": "pǎo de kuài",
        "vi": "chạy nhanh"
      }
    ],
    "example": {
      "zh": "他每天早上坚持跑步。",
      "py": "Tā měitiān zǎoshang jiānchí pǎobù.",
      "vi": "Mỗi sáng anh ấy đều kiên trì chạy bộ."
    }
  },
  {
    "id": 289,
    "hanzi": "谁",
    "pinyin": "shéi",
    "pinyinPlain": "shei",
    "tone": 2,
    "meaning": "ai",
    "hanViet": "Thùy",
    "group": 9,
    "hsk": 1,
    "topic": "grammar",
    "strokes": 10,
    "words": [
      {
        "zh": "谁的",
        "py": "shéi de",
        "vi": "của ai"
      }
    ],
    "example": {
      "zh": "请问，你是谁？",
      "py": "Qǐngwèn, nǐ shì shéi?",
      "vi": "Xin hỏi bạn là ai?"
    }
  },
  {
    "id": 290,
    "hanzi": "草",
    "pinyin": "cǎo",
    "pinyinPlain": "cao",
    "tone": 3,
    "meaning": "cỏ",
    "hanViet": "Thảo",
    "group": 9,
    "hsk": 2,
    "topic": "nature",
    "strokes": 9,
    "words": [
      {
        "zh": "草地",
        "py": "cǎodì",
        "vi": "bãi cỏ"
      },
      {
        "zh": "小草",
        "py": "xiǎocǎo",
        "vi": "cỏ non"
      }
    ],
    "example": {
      "zh": "春天来了，小草绿了。",
      "py": "Chūntiān lái le, xiǎocǎo lǜ le.",
      "vi": "Mùa xuân đến rồi, cỏ non đã xanh."
    }
  },
  {
    "id": 291,
    "hanzi": "越",
    "pinyin": "yuè",
    "pinyinPlain": "yue",
    "tone": 4,
    "meaning": "vượt qua, càng",
    "hanViet": "Việt",
    "group": 9,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 12,
    "words": [
      {
        "zh": "越来越",
        "py": "yuèláiyuè",
        "vi": "ngày càng"
      },
      {
        "zh": "越南",
        "py": "Yuènán",
        "vi": "Việt Nam"
      }
    ],
    "example": {
      "zh": "她的汉语越说越流利。",
      "py": "Tā de Hànyǔ yuè shuō yuè liúlì.",
      "vi": "Tiếng Hán của cô ấy càng nói càng lưu loát."
    }
  },
  {
    "id": 292,
    "hanzi": "字",
    "pinyin": "zì",
    "pinyinPlain": "zi",
    "tone": 4,
    "meaning": "chữ",
    "hanViet": "Tự",
    "group": 9,
    "hsk": 1,
    "topic": "home",
    "strokes": 6,
    "words": [
      {
        "zh": "汉字",
        "py": "Hànzì",
        "vi": "chữ Hán"
      },
      {
        "zh": "名字",
        "py": "míngzi",
        "vi": "tên"
      }
    ],
    "example": {
      "zh": "这个汉字一共有六画。",
      "py": "Zhège Hànzì yígòng yǒu liù huà.",
      "vi": "Chữ Hán này tổng cộng có 6 nét."
    }
  },
  {
    "id": 293,
    "hanzi": "加",
    "pinyin": "jiā",
    "pinyinPlain": "jia",
    "tone": 1,
    "meaning": "thêm, cộng",
    "hanViet": "Gia",
    "group": 9,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 5,
    "words": [
      {
        "zh": "参加",
        "py": "cānjiā",
        "vi": "tham gia"
      },
      {
        "zh": "加油",
        "py": "jiāyóu",
        "vi": "cố lên"
      }
    ],
    "example": {
      "zh": "二加三等于五。",
      "py": "Èr jiā sān děngyú wǔ.",
      "vi": "Hai cộng ba bằng năm."
    }
  },
  {
    "id": 294,
    "hanzi": "脚",
    "pinyin": "jiǎo",
    "pinyinPlain": "jiao",
    "tone": 3,
    "meaning": "chân, bàn chân",
    "hanViet": "Cước",
    "group": 9,
    "hsk": 2,
    "topic": "body",
    "strokes": 11,
    "words": [
      {
        "zh": "双脚",
        "py": "shuāngjiǎo",
        "vi": "đôi chân"
      },
      {
        "zh": "山脚",
        "py": "shānjiǎo",
        "vi": "chân núi"
      }
    ],
    "example": {
      "zh": "走了一天，我的脚很酸。",
      "py": "Zǒu le yì tiān, wǒ de jiǎo hěn suān.",
      "vi": "Đi bộ cả ngày nên chân tôi rất mỏi."
    }
  },
  {
    "id": 295,
    "hanzi": "紧",
    "pinyin": "jǐn",
    "pinyinPlain": "jin",
    "tone": 3,
    "meaning": "chặt chẽ, khít",
    "hanViet": "Khẩn",
    "group": 9,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "紧张",
        "py": "jǐnzhāng",
        "vi": "căng thẳng"
      },
      {
        "zh": "赶紧",
        "py": "gǎnjǐn",
        "vi": "mau chóng"
      }
    ],
    "example": {
      "zh": "考试前别紧张，放轻松。",
      "py": "Kǎoshì qián bié jǐnzhāng, fàng qīngsōng.",
      "vi": "Trước khi thi đừng căng thẳng, hãy thả lỏng."
    }
  },
  {
    "id": 296,
    "hanzi": "爱",
    "pinyin": "ài",
    "pinyinPlain": "ai",
    "tone": 4,
    "meaning": "yêu, thích",
    "hanViet": "Ái",
    "group": 9,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "可爱",
        "py": "kě'ài",
        "vi": "đáng yêu"
      },
      {
        "zh": "爱好",
        "py": "àihào",
        "vi": "sở thích"
      }
    ],
    "example": {
      "zh": "你的爱好是什么？",
      "py": "Nǐ de àihào shì shénme?",
      "vi": "Sở thích của bạn là gì?"
    }
  },
  {
    "id": 297,
    "hanzi": "等",
    "pinyin": "děng",
    "pinyinPlain": "deng",
    "tone": 3,
    "meaning": "đợi, chờ",
    "hanViet": "Đẳng",
    "group": 9,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 12,
    "words": [
      {
        "zh": "等一下",
        "py": "děng yíxià",
        "vi": "đợi một chút"
      },
      {
        "zh": "等等",
        "py": "děngděng",
        "vi": "vân vân"
      }
    ],
    "example": {
      "zh": "请在这里等我一会儿。",
      "py": "Qǐng zài zhèlǐ děng wǒ yíhuìr.",
      "vi": "Xin đợi tôi ở đây một lát nhé."
    }
  },
  {
    "id": 298,
    "hanzi": "习",
    "pinyin": "xí",
    "pinyinPlain": "xi",
    "tone": 2,
    "meaning": "học, luyện tập",
    "hanViet": "Tập",
    "group": 9,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 3,
    "words": [
      {
        "zh": "学习",
        "py": "xuéxí",
        "vi": "học tập"
      },
      {
        "zh": "练习",
        "py": "liànxí",
        "vi": "luyện tập"
      }
    ],
    "example": {
      "zh": "每天复习十分钟效果很好。",
      "py": "Měitiān fùxí shí fēnzhōng xiàoguǒ hěn hǎo.",
      "vi": "Mỗi ngày ôn tập 10 phút hiệu quả rất tốt."
    }
  },
  {
    "id": 299,
    "hanzi": "阵",
    "pinyin": "zhèn",
    "pinyinPlain": "zhen",
    "tone": 4,
    "meaning": "trận, đợt",
    "hanViet": "Trận",
    "group": 9,
    "hsk": 3,
    "topic": "nature",
    "strokes": 6,
    "words": [
      {
        "zh": "一阵风",
        "py": "yí zhèn fēng",
        "vi": "một cơn gió"
      },
      {
        "zh": "一阵雨",
        "py": "yí zhèn yǔ",
        "vi": "một trận mưa"
      }
    ],
    "example": {
      "zh": "刚刚吹过一阵凉风。",
      "py": "Gānggāng chuīguò yí zhèn liángfēng.",
      "vi": "Vừa mới thổi qua một cơn gió mát."
    }
  },
  {
    "id": 300,
    "hanzi": "怕",
    "pinyin": "pà",
    "pinyinPlain": "pa",
    "tone": 4,
    "meaning": "sợ",
    "hanViet": "Phạ",
    "group": 9,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "害怕",
        "py": "hàipà",
        "vi": "sợ hãi"
      },
      {
        "zh": "别怕",
        "py": "bié pà",
        "vi": "đừng sợ"
      }
    ],
    "example": {
      "zh": "学外语别怕犯错。",
      "py": "Xué wàiyǔ bié pà fàncuò.",
      "vi": "Học ngoại ngữ đừng sợ mắc lỗi."
    }
  },
  {
    "id": 301,
    "hanzi": "月",
    "pinyin": "yuè",
    "pinyinPlain": "yue",
    "tone": 4,
    "meaning": "tháng, mặt trăng",
    "hanViet": "Nguyệt",
    "group": 9,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "月亮",
        "py": "yuèliang",
        "vi": "mặt trăng"
      },
      {
        "zh": "一月",
        "py": "yīyuè",
        "vi": "tháng Một"
      }
    ],
    "example": {
      "zh": "今晚的月亮又大又圆。",
      "py": "Jīnwǎn de yuèliang yòu dà yòu yuán.",
      "vi": "Mặt trăng tối nay vừa to vừa tròn."
    }
  },
  {
    "id": 302,
    "hanzi": "青",
    "pinyin": "qīng",
    "pinyinPlain": "qing",
    "tone": 1,
    "meaning": "xanh, trẻ",
    "hanViet": "Thanh",
    "group": 9,
    "hsk": 2,
    "topic": "colors",
    "strokes": 8,
    "words": [
      {
        "zh": "青菜",
        "py": "qīngcài",
        "vi": "rau xanh"
      },
      {
        "zh": "青年",
        "py": "qīngnián",
        "vi": "thanh niên"
      }
    ],
    "example": {
      "zh": "妈妈炒了一盘青菜。",
      "py": "Māma chǎo le yì pán qīngcài.",
      "vi": "Mẹ xào một đĩa rau xanh."
    }
  },
  {
    "id": 303,
    "hanzi": "半",
    "pinyin": "bàn",
    "pinyinPlain": "ban",
    "tone": 4,
    "meaning": "một nửa",
    "hanViet": "Bán",
    "group": 9,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 5,
    "words": [
      {
        "zh": "一半",
        "py": "yíbàn",
        "vi": "một nửa"
      },
      {
        "zh": "半个小时",
        "py": "bàn gè xiǎoshí",
        "vi": "nửa tiếng"
      }
    ],
    "example": {
      "zh": "我只吃了一半米饭。",
      "py": "Wǒ zhǐ chī le yíbàn mǐfàn.",
      "vi": "Tôi chỉ ăn một nửa bát cơm."
    }
  },
  {
    "id": 304,
    "hanzi": "火",
    "pinyin": "huǒ",
    "pinyinPlain": "huo",
    "tone": 3,
    "meaning": "lửa",
    "hanViet": "Hỏa",
    "group": 9,
    "hsk": 2,
    "topic": "nature",
    "strokes": 4,
    "words": [
      {
        "zh": "火车",
        "py": "huǒchē",
        "vi": "tàu hỏa"
      },
      {
        "zh": "火锅",
        "py": "huǒguō",
        "vi": "lẩu"
      }
    ],
    "example": {
      "zh": "冬天吃火锅最暖和了。",
      "py": "Dōngtiān chī huǒguō zuì nuǎnhuo le.",
      "vi": "Mùa đông ăn lẩu là ấm áp nhất."
    }
  },
  {
    "id": 305,
    "hanzi": "法",
    "pinyin": "fǎ",
    "pinyinPlain": "fa",
    "tone": 3,
    "meaning": "pháp luật, phương pháp",
    "hanViet": "Pháp",
    "group": 9,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "办法",
        "py": "bànfǎ",
        "vi": "biện pháp"
      },
      {
        "zh": "语法",
        "py": "yǔfǎ",
        "vi": "ngữ pháp"
      }
    ],
    "example": {
      "zh": "这个语法点很容易理解。",
      "py": "Zhège yǔfǎdiǎn hěn róngyì lǐjiě.",
      "vi": "Điểm ngữ pháp này rất dễ hiểu."
    }
  },
  {
    "id": 306,
    "hanzi": "题",
    "pinyin": "tí",
    "pinyinPlain": "ti",
    "tone": 2,
    "meaning": "đề, câu hỏi",
    "hanViet": "Đề",
    "group": 9,
    "hsk": 2,
    "topic": "home",
    "strokes": 15,
    "words": [
      {
        "zh": "问题",
        "py": "wèntí",
        "vi": "vấn đề, câu hỏi"
      },
      {
        "zh": "题目",
        "py": "tímù",
        "vi": "đề bài"
      }
    ],
    "example": {
      "zh": "这道选择题你会做吗？",
      "py": "Zhè dào xuǎnzétí nǐ huì zuò ma?",
      "vi": "Bạn biết làm câu trắc nghiệm này không?"
    }
  },
  {
    "id": 307,
    "hanzi": "建",
    "pinyin": "jiàn",
    "pinyinPlain": "jian",
    "tone": 4,
    "meaning": "xây dựng",
    "hanViet": "Kiến",
    "group": 9,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "建议",
        "py": "jiànyì",
        "vi": "kiến nghị, gợi ý"
      },
      {
        "zh": "建设",
        "py": "jiànshè",
        "vi": "xây dựng"
      }
    ],
    "example": {
      "zh": "谢谢你的好建议。",
      "py": "Xièxie nǐ de hǎo jiànyì.",
      "vi": "Cảm ơn gợi ý hay của bạn."
    }
  },
  {
    "id": 308,
    "hanzi": "赶",
    "pinyin": "gǎn",
    "pinyinPlain": "gan",
    "tone": 3,
    "meaning": "đuổi theo, kịp",
    "hanViet": "Cản",
    "group": 9,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "赶紧",
        "py": "gǎnjǐn",
        "vi": "mau chóng"
      },
      {
        "zh": "赶车",
        "py": "gǎnchē",
        "vi": "chạy cho kịp xe"
      }
    ],
    "example": {
      "zh": "快迟到了，我们赶紧走吧。",
      "py": "Kuài chídào le, wǒmen gǎnjǐn zǒu ba.",
      "vi": "Sắp muộn rồi, chúng ta mau đi thôi."
    }
  },
  {
    "id": 309,
    "hanzi": "位",
    "pinyin": "wèi",
    "pinyinPlain": "wei",
    "tone": 4,
    "meaning": "vị trí, vị (lượng từ)",
    "hanViet": "Vị",
    "group": 9,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "一位老师",
        "py": "yí wèi lǎoshī",
        "vi": "một vị giáo viên"
      },
      {
        "zh": "座位",
        "py": "zuòwèi",
        "vi": "chỗ ngồi"
      }
    ],
    "example": {
      "zh": "请问，这里有空座位吗？",
      "py": "Qǐngwèn, zhèlǐ yǒu kōng zuòwèi ma?",
      "vi": "Xin hỏi ở đây còn chỗ ngồi trống không?"
    }
  },
  {
    "id": 310,
    "hanzi": "唱",
    "pinyin": "chàng",
    "pinyinPlain": "chang",
    "tone": 4,
    "meaning": "hát",
    "hanViet": "Xướng",
    "group": 9,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 11,
    "words": [
      {
        "zh": "唱歌",
        "py": "chànggē",
        "vi": "ca hát"
      },
      {
        "zh": "合唱",
        "py": "héchàng",
        "vi": "hợp xướng"
      }
    ],
    "example": {
      "zh": "她唱中文歌唱得真好听。",
      "py": "Tā chàng Zhōngwén gē chàng de zhēn hǎotīng.",
      "vi": "Cô ấy hát nhạc Hoa hay thật đấy."
    }
  },
  {
    "id": 311,
    "hanzi": "海",
    "pinyin": "hǎi",
    "pinyinPlain": "hai",
    "tone": 3,
    "meaning": "biển",
    "hanViet": "Hải",
    "group": 9,
    "hsk": 2,
    "topic": "nature",
    "strokes": 10,
    "words": [
      {
        "zh": "大海",
        "py": "dàhǎi",
        "vi": "biển lớn"
      },
      {
        "zh": "海边",
        "py": "hǎibiān",
        "vi": "bờ biển"
      }
    ],
    "example": {
      "zh": "夏天我喜欢去海边游泳。",
      "py": "Xiàtiān wǒ xǐhuan qù hǎibiān yóuyǒng.",
      "vi": "Mùa hè tôi thích ra biển bơi lội."
    }
  },
  {
    "id": 312,
    "hanzi": "七",
    "pinyin": "qī",
    "pinyinPlain": "qi",
    "tone": 1,
    "meaning": "bảy",
    "hanViet": "Thất",
    "group": 9,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 2,
    "words": [
      {
        "zh": "七天",
        "py": "qī tiān",
        "vi": "bảy ngày"
      },
      {
        "zh": "七点",
        "py": "qī diǎn",
        "vi": "7 giờ"
      }
    ],
    "example": {
      "zh": "一个星期有七天。",
      "py": "Yí gè xīngqī yǒu qī tiān.",
      "vi": "Một tuần có bảy ngày."
    }
  },
  {
    "id": 313,
    "hanzi": "女",
    "pinyin": "nǚ",
    "pinyinPlain": "nv",
    "tone": 3,
    "meaning": "nữ, phụ nữ",
    "hanViet": "Nữ",
    "group": 9,
    "hsk": 1,
    "topic": "people",
    "strokes": 3,
    "words": [
      {
        "zh": "女儿",
        "py": "nǚ'ér",
        "vi": "con gái"
      },
      {
        "zh": "女生",
        "py": "nǚshēng",
        "vi": "nữ sinh"
      }
    ],
    "example": {
      "zh": "我的女儿今年六岁了。",
      "py": "Wǒ de nǚ'ér jīnnián liù suì le.",
      "vi": "Con gái tôi năm nay 6 tuổi rồi."
    }
  },
  {
    "id": 314,
    "hanzi": "任",
    "pinyin": "rèn",
    "pinyinPlain": "ren",
    "tone": 4,
    "meaning": "đảm nhiệm",
    "hanViet": "Nhiệm",
    "group": 9,
    "hsk": 3,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "任何",
        "py": "rènhé",
        "vi": "bất kỳ"
      },
      {
        "zh": "任务",
        "py": "rènwu",
        "vi": "nhiệm vụ"
      }
    ],
    "example": {
      "zh": "今天的每日任务完成了！",
      "py": "Jīntiān de měirì rènwu wánchéng le!",
      "vi": "Nhiệm vụ hàng ngày hôm nay đã hoàn thành!"
    }
  },
  {
    "id": 315,
    "hanzi": "件",
    "pinyin": "jiàn",
    "pinyinPlain": "jian",
    "tone": 4,
    "meaning": "chiếc (lượng từ)",
    "hanViet": "Kiện",
    "group": 9,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "一件衣服",
        "py": "yí jiàn yīfu",
        "vi": "một chiếc áo"
      },
      {
        "zh": "一件事",
        "py": "yí jiàn shì",
        "vi": "một sự việc"
      }
    ],
    "example": {
      "zh": "这件蓝色的衣服很适合你。",
      "py": "Zhè jiàn lánsè de yīfu hěn shìhé nǐ.",
      "vi": "Chiếc áo màu xanh dương này rất hợp với bạn."
    }
  },
  {
    "id": 316,
    "hanzi": "感",
    "pinyin": "gǎn",
    "pinyinPlain": "gan",
    "tone": 3,
    "meaning": "cảm xúc",
    "hanViet": "Cảm",
    "group": 10,
    "hsk": 2,
    "topic": "body",
    "strokes": 13,
    "words": [
      {
        "zh": "感冒",
        "py": "gǎnmào",
        "vi": "cảm cúm"
      },
      {
        "zh": "感觉",
        "py": "gǎnjué",
        "vi": "cảm giác"
      }
    ],
    "example": {
      "zh": "我今天有点感冒。",
      "py": "Wǒ jīntiān yǒudiǎn gǎnmào.",
      "vi": "Hôm nay tôi hơi bị cảm."
    }
  },
  {
    "id": 317,
    "hanzi": "准",
    "pinyin": "zhǔn",
    "pinyinPlain": "zhun",
    "tone": 3,
    "meaning": "chuẩn, chính xác",
    "hanViet": "Chuẩn",
    "group": 10,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "准备",
        "py": "zhǔnbèi",
        "vi": "chuẩn bị"
      },
      {
        "zh": "准时",
        "py": "zhǔnshí",
        "vi": "đúng giờ"
      }
    ],
    "example": {
      "zh": "我已经准备好了。",
      "py": "Wǒ yǐjīng zhǔnbèi hǎo le.",
      "vi": "Tôi đã chuẩn bị sẵn sàng rồi."
    }
  },
  {
    "id": 318,
    "hanzi": "张",
    "pinyin": "zhāng",
    "pinyinPlain": "zhang",
    "tone": 1,
    "meaning": "tờ (lượng từ)",
    "hanViet": "Trương",
    "group": 10,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "一张纸",
        "py": "yì zhāng zhǐ",
        "vi": "một tờ giấy"
      },
      {
        "zh": "一张桌子",
        "py": "yì zhāng zhuōzi",
        "vi": "một cái bàn"
      }
    ],
    "example": {
      "zh": "请给我一张白纸。",
      "py": "Qǐng gěi wǒ yì zhāng báizhǐ.",
      "vi": "Làm ơn cho tôi một tờ giấy trắng."
    }
  },
  {
    "id": 319,
    "hanzi": "团",
    "pinyin": "tuán",
    "pinyinPlain": "tuan",
    "tone": 2,
    "meaning": "nhóm, cục",
    "hanViet": "Đoàn",
    "group": 10,
    "hsk": 3,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "团队",
        "py": "tuánduì",
        "vi": "đội ngũ"
      },
      {
        "zh": "团圆",
        "py": "tuányuán",
        "vi": "đoàn viên"
      }
    ],
    "example": {
      "zh": "中秋节是团圆的节日。",
      "py": "Zhōngqiūjié shì tuányuán de jiérì.",
      "vi": "Tết Trung thu là ngày lễ đoàn viên."
    }
  },
  {
    "id": 320,
    "hanzi": "屋",
    "pinyin": "wū",
    "pinyinPlain": "wu",
    "tone": 1,
    "meaning": "nhà, phòng",
    "hanViet": "Ốc",
    "group": 10,
    "hsk": 3,
    "topic": "home",
    "strokes": 9,
    "words": [
      {
        "zh": "屋子",
        "py": "wūzi",
        "vi": "căn phòng"
      },
      {
        "zh": "房屋",
        "py": "fángwū",
        "vi": "nhà cửa"
      }
    ],
    "example": {
      "zh": "屋子里非常暖和。",
      "py": "Wūzi lǐ fēicháng nuǎnhuo.",
      "vi": "Trong phòng vô cùng ấm áp."
    }
  },
  {
    "id": 321,
    "hanzi": "爷",
    "pinyin": "yé",
    "pinyinPlain": "ye",
    "tone": 2,
    "meaning": "ông nội",
    "hanViet": "Gia",
    "group": 10,
    "hsk": 2,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "爷爷",
        "py": "yéye",
        "vi": "ông nội"
      }
    ],
    "example": {
      "zh": "爷爷喜欢在院子里种花。",
      "py": "Yéye xǐhuan zài yuànzi lǐ zhònghuā.",
      "vi": "Ông nội thích trồng hoa trong sân."
    }
  },
  {
    "id": 322,
    "hanzi": "离",
    "pinyin": "lí",
    "pinyinPlain": "li",
    "tone": 2,
    "meaning": "rời, cách xa",
    "hanViet": "Ly",
    "group": 10,
    "hsk": 2,
    "topic": "places",
    "strokes": 10,
    "words": [
      {
        "zh": "离开",
        "py": "líkāi",
        "vi": "rời khỏi"
      },
      {
        "zh": "离...很近",
        "py": "lí...hěn jìn",
        "vi": "rất gần..."
      }
    ],
    "example": {
      "zh": "我家离公园很近。",
      "py": "Wǒ jiā lí gōngyuán hěn jìn.",
      "vi": "Nhà tôi rất gần công viên."
    }
  },
  {
    "id": 323,
    "hanzi": "色",
    "pinyin": "sè",
    "pinyinPlain": "se",
    "tone": 4,
    "meaning": "màu sắc",
    "hanViet": "Sắc",
    "group": 10,
    "hsk": 2,
    "topic": "colors",
    "strokes": 6,
    "words": [
      {
        "zh": "颜色",
        "py": "yánsè",
        "vi": "màu sắc"
      },
      {
        "zh": "红色",
        "py": "hóngsè",
        "vi": "màu đỏ"
      }
    ],
    "example": {
      "zh": "你最喜欢什么颜色？",
      "py": "Nǐ zuì xǐhuan shénme yánsè?",
      "vi": "Bạn thích màu gì nhất?"
    }
  },
  {
    "id": 324,
    "hanzi": "脸",
    "pinyin": "liǎn",
    "pinyinPlain": "lian",
    "tone": 3,
    "meaning": "mặt",
    "hanViet": "Kiểm",
    "group": 10,
    "hsk": 2,
    "topic": "body",
    "strokes": 11,
    "words": [
      {
        "zh": "洗脸",
        "py": "xǐliǎn",
        "vi": "rửa mặt"
      },
      {
        "zh": "笑脸",
        "py": "xiàoliǎn",
        "vi": "khuôn mặt tươi cười"
      }
    ],
    "example": {
      "zh": "起床后先刷牙洗脸。",
      "py": "Qǐchuáng hòu xiān shuāyá xǐliǎn.",
      "vi": "Sau khi thức dậy đánh răng rửa mặt trước."
    }
  },
  {
    "id": 325,
    "hanzi": "片",
    "pinyin": "piàn",
    "pinyinPlain": "pian",
    "tone": 4,
    "meaning": "miếng, chiếc (lượng từ)",
    "hanViet": "Phiến",
    "group": 10,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "照片",
        "py": "zhàopiàn",
        "vi": "bức ảnh"
      },
      {
        "zh": "一片树叶",
        "py": "yí piàn shùyè",
        "vi": "một chiếc lá"
      }
    ],
    "example": {
      "zh": "这张照片拍得真好看。",
      "py": "Zhè zhāng zhàopiàn pāi de zhēn hǎokàn.",
      "vi": "Bức ảnh này chụp đẹp thật đấy."
    }
  },
  {
    "id": 326,
    "hanzi": "科",
    "pinyin": "kē",
    "pinyinPlain": "ke",
    "tone": 1,
    "meaning": "khoa, môn",
    "hanViet": "Khoa",
    "group": 10,
    "hsk": 3,
    "topic": "home",
    "strokes": 9,
    "words": [
      {
        "zh": "科学",
        "py": "kēxué",
        "vi": "khoa học"
      },
      {
        "zh": "科目",
        "py": "kēmù",
        "vi": "môn học"
      }
    ],
    "example": {
      "zh": "他对科学非常感兴趣。",
      "py": "Tā duì kēxué fēicháng gǎn xìngqù.",
      "vi": "Cậu ấy rất hứng thú với khoa học."
    }
  },
  {
    "id": 327,
    "hanzi": "倒",
    "pinyin": "dào",
    "pinyinPlain": "dao",
    "tone": 4,
    "meaning": "ngã, đổ, rót",
    "hanViet": "Đảo",
    "group": 10,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "倒茶",
        "py": "dào chá",
        "vi": "rót trà"
      },
      {
        "zh": "摔倒",
        "py": "shuāidǎo",
        "vi": "té ngã"
      }
    ],
    "example": {
      "zh": "我给您倒一杯茶。",
      "py": "Wǒ gěi nín dào yì bēi chá.",
      "vi": "Để cháu rót cho ông/bà một tách trà."
    }
  },
  {
    "id": 328,
    "hanzi": "晴",
    "pinyin": "qíng",
    "pinyinPlain": "qing",
    "tone": 2,
    "meaning": "trời quang",
    "hanViet": "Tình",
    "group": 10,
    "hsk": 2,
    "topic": "nature",
    "strokes": 12,
    "words": [
      {
        "zh": "晴天",
        "py": "qíngtiān",
        "vi": "ngày nắng đẹp"
      },
      {
        "zh": "晴朗",
        "py": "qínglǎng",
        "vi": "quang đãng"
      }
    ],
    "example": {
      "zh": "明天是个大晴天。",
      "py": "Míngtiān shì gè dà qíngtiān.",
      "vi": "Ngày mai là một ngày nắng đẹp."
    }
  },
  {
    "id": 329,
    "hanzi": "利",
    "pinyin": "lì",
    "pinyinPlain": "li",
    "tone": 4,
    "meaning": "sắc bén, lợi ích",
    "hanViet": "Lợi",
    "group": 10,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 7,
    "words": [
      {
        "zh": "流利",
        "py": "liúlì",
        "vi": "lưu loát"
      },
      {
        "zh": "顺利",
        "py": "shùnlì",
        "vi": "thuận lợi"
      }
    ],
    "example": {
      "zh": "祝你一切顺利！",
      "py": "Zhù nǐ yíqiè shùnlì!",
      "vi": "Chúc bạn mọi việc thuận lợi!"
    }
  },
  {
    "id": 330,
    "hanzi": "世",
    "pinyin": "shì",
    "pinyinPlain": "shi",
    "tone": 4,
    "meaning": "thế giới",
    "hanViet": "Thế",
    "group": 10,
    "hsk": 2,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "世界",
        "py": "shìjiè",
        "vi": "thế giới"
      },
      {
        "zh": "世纪",
        "py": "shìjì",
        "vi": "thế kỷ"
      }
    ],
    "example": {
      "zh": "世界那么大，我想去看看。",
      "py": "Shìjiè nàme dà, wǒ xiǎng qù kànkan.",
      "vi": "Thế giới rộng lớn như vậy, tôi muốn đi ngắm nhìn."
    }
  },
  {
    "id": 331,
    "hanzi": "病",
    "pinyin": "bìng",
    "pinyinPlain": "bing",
    "tone": 4,
    "meaning": "bệnh, ốm",
    "hanViet": "Bệnh",
    "group": 10,
    "hsk": 1,
    "topic": "body",
    "strokes": 10,
    "words": [
      {
        "zh": "生病",
        "py": "shēngbìng",
        "vi": "bị ốm"
      },
      {
        "zh": "看病",
        "py": "kànbìng",
        "vi": "khám bệnh"
      }
    ],
    "example": {
      "zh": "你生病了，多休息吧。",
      "py": "Nǐ shēngbìng le, duō xiūxi ba.",
      "vi": "Bạn ốm rồi, hãy nghỉ ngơi nhiều vào nhé."
    }
  },
  {
    "id": 332,
    "hanzi": "刚",
    "pinyin": "gāng",
    "pinyinPlain": "gang",
    "tone": 1,
    "meaning": "vừa mới, cứng",
    "hanViet": "Cương",
    "group": 10,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "刚才",
        "py": "gāngcái",
        "vi": "vừa nãy"
      },
      {
        "zh": "刚刚",
        "py": "gānggāng",
        "vi": "vừa mới"
      }
    ],
    "example": {
      "zh": "我刚回到家。",
      "py": "Wǒ gāng huídào jiā.",
      "vi": "Tôi vừa mới về đến nhà."
    }
  },
  {
    "id": 333,
    "hanzi": "且",
    "pinyin": "qiě",
    "pinyinPlain": "qie",
    "tone": 3,
    "meaning": "và, lại còn",
    "hanViet": "Thả",
    "group": 10,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "而且",
        "py": "érqiě",
        "vi": "hơn nữa"
      },
      {
        "zh": "并且",
        "py": "bìngqiě",
        "vi": "đồng thời"
      }
    ],
    "example": {
      "zh": "他会说英语，而且会说汉语。",
      "py": "Tā huì shuō Yīngyǔ, érqiě huì shuō Hànyǔ.",
      "vi": "Anh ấy biết nói tiếng Anh, hơn nữa còn biết tiếng Hán."
    }
  },
  {
    "id": 334,
    "hanzi": "由",
    "pinyin": "yóu",
    "pinyinPlain": "you",
    "tone": 2,
    "meaning": "do, bởi",
    "hanViet": "Do",
    "group": 10,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "自由",
        "py": "zìyóu",
        "vi": "tự do"
      },
      {
        "zh": "理由",
        "py": "lǐyóu",
        "vi": "lý do"
      }
    ],
    "example": {
      "zh": "小鸟在天空自由地飞翔。",
      "py": "Xiǎo niǎo zài tiānkōng zìyóu de fēixiáng.",
      "vi": "Chú chim nhỏ tự do bay lượn trên bầu trời."
    }
  },
  {
    "id": 335,
    "hanzi": "送",
    "pinyin": "sòng",
    "pinyinPlain": "song",
    "tone": 4,
    "meaning": "tặng, đưa",
    "hanViet": "Tống",
    "group": 10,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "送给",
        "py": "sònggěi",
        "vi": "tặng cho"
      },
      {
        "zh": "送礼物",
        "py": "sòng lǐwù",
        "vi": "tặng quà"
      }
    ],
    "example": {
      "zh": "妈妈送给我一只新手表。",
      "py": "Māma sònggěi wǒ yì zhī xīn shǒubiǎo.",
      "vi": "Mẹ tặng cho tôi một chiếc đồng hồ mới."
    }
  },
  {
    "id": 336,
    "hanzi": "切",
    "pinyin": "qiē",
    "pinyinPlain": "qie",
    "tone": 1,
    "meaning": "cắt, thiết tha",
    "hanViet": "Thiết",
    "group": 10,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "一切",
        "py": "yíqiè",
        "vi": "tất cả"
      },
      {
        "zh": "切菜",
        "py": "qiēcài",
        "vi": "thái rau"
      }
    ],
    "example": {
      "zh": "请小心用刀切水果。",
      "py": "Qǐng xiǎoxīn yòng dāo qiē shuǐguǒ.",
      "vi": "Hãy cẩn thận khi dùng dao gọt hoa quả."
    }
  },
  {
    "id": 337,
    "hanzi": "星",
    "pinyin": "xīng",
    "pinyinPlain": "xing",
    "tone": 1,
    "meaning": "ngôi sao",
    "hanViet": "Tinh",
    "group": 10,
    "hsk": 1,
    "topic": "nature",
    "strokes": 9,
    "words": [
      {
        "zh": "星期",
        "py": "xīngqī",
        "vi": "tuần lễ"
      },
      {
        "zh": "星星",
        "py": "xīngxing",
        "vi": "ngôi sao"
      }
    ],
    "example": {
      "zh": "天上的星星一闪一闪的。",
      "py": "Tiānshàng de xīngxing yìshǎn yìshǎn de.",
      "vi": "Những ngôi sao trên trời lấp lánh."
    }
  },
  {
    "id": 338,
    "hanzi": "导",
    "pinyin": "dǎo",
    "pinyinPlain": "dao",
    "tone": 3,
    "meaning": "dẫn, hướng dẫn",
    "hanViet": "Đạo",
    "group": 10,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "导游",
        "py": "dǎoyóu",
        "vi": "hướng dẫn viên"
      },
      {
        "zh": "辅导",
        "py": "fǔdǎo",
        "vi": "phụ đạo, kèm cặp"
      }
    ],
    "example": {
      "zh": "这位导游讲解得很清楚。",
      "py": "Zhè wèi dǎoyóu jiǎngjiě de hěn qīngchu.",
      "vi": "Hướng dẫn viên này thuyết minh rất rõ ràng."
    }
  },
  {
    "id": 339,
    "hanzi": "晚",
    "pinyin": "wǎn",
    "pinyinPlain": "wan",
    "tone": 3,
    "meaning": "tối, muộn",
    "hanViet": "Vãn",
    "group": 10,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 11,
    "words": [
      {
        "zh": "晚上",
        "py": "wǎnshang",
        "vi": "buổi tối"
      },
      {
        "zh": "晚安",
        "py": "wǎn'ān",
        "vi": "chúc ngủ ngon"
      }
    ],
    "example": {
      "zh": "晚上好！晚安！",
      "py": "Wǎnshang hǎo! Wǎn'ān!",
      "vi": "Chào buổi tối! Chúc ngủ ngon!"
    }
  },
  {
    "id": 340,
    "hanzi": "表",
    "pinyin": "biǎo",
    "pinyinPlain": "biao",
    "tone": 3,
    "meaning": "biểu, đồng hồ",
    "hanViet": "Biểu",
    "group": 10,
    "hsk": 2,
    "topic": "home",
    "strokes": 8,
    "words": [
      {
        "zh": "手表",
        "py": "shǒubiǎo",
        "vi": "đồng hồ đeo tay"
      },
      {
        "zh": "表示",
        "py": "biǎoshì",
        "vi": "biểu thị"
      }
    ],
    "example": {
      "zh": "我的手表非常准。",
      "py": "Wǒ de shǒubiǎo fēicháng zhǔn.",
      "vi": "Đồng hồ đeo tay của tôi chạy rất chuẩn."
    }
  },
  {
    "id": 341,
    "hanzi": "够",
    "pinyin": "gòu",
    "pinyinPlain": "gou",
    "tone": 4,
    "meaning": "đủ",
    "hanViet": "Cấu",
    "group": 10,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 11,
    "words": [
      {
        "zh": "足够",
        "py": "zúgòu",
        "vi": "đầy đủ"
      },
      {
        "zh": "不够",
        "py": "bú gòu",
        "vi": "không đủ"
      }
    ],
    "example": {
      "zh": "时间已经够了。",
      "py": "Shíjiān yǐjīng gòu le.",
      "vi": "Thời gian đã đủ rồi."
    }
  },
  {
    "id": 342,
    "hanzi": "整",
    "pinyin": "zhěng",
    "pinyinPlain": "zheng",
    "tone": 3,
    "meaning": "toàn bộ, chỉnh tề",
    "hanViet": "Chỉnh",
    "group": 10,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 16,
    "words": [
      {
        "zh": "整齐",
        "py": "zhěngqí",
        "vi": "gọn gàng"
      },
      {
        "zh": "整天",
        "py": "zhěngtiān",
        "vi": "cả ngày"
      }
    ],
    "example": {
      "zh": "桌子收拾得很整齐。",
      "py": "Zhuōzi shōushi de hěn zhěngqí.",
      "vi": "Cái bàn được dọn dẹp rất gọn gàng."
    }
  },
  {
    "id": 343,
    "hanzi": "认",
    "pinyin": "rèn",
    "pinyinPlain": "ren",
    "tone": 4,
    "meaning": "nhận, nhận biết",
    "hanViet": "Nhận",
    "group": 10,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "认识",
        "py": "rènshi",
        "vi": "quen biết"
      },
      {
        "zh": "认真",
        "py": "rènzhēn",
        "vi": "chăm chỉ"
      }
    ],
    "example": {
      "zh": "他学习非常认真。",
      "py": "Tā xuéxí fēicháng rènzhēn.",
      "vi": "Cậu ấy học tập vô cùng chăm chỉ."
    }
  },
  {
    "id": 344,
    "hanzi": "响",
    "pinyin": "xiǎng",
    "pinyinPlain": "xiang",
    "tone": 3,
    "meaning": "vang, kêu",
    "hanViet": "Hưởng",
    "group": 10,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "影响",
        "py": "yǐngxiǎng",
        "vi": "ảnh hưởng"
      },
      {
        "zh": "响亮",
        "py": "xiǎngliàng",
        "vi": "vang dội"
      }
    ],
    "example": {
      "zh": "电话响了，快去接吧。",
      "py": "Diànhuà xiǎng le, kuài qù jiē ba.",
      "vi": "Điện thoại reo rồi, mau ra nghe đi."
    }
  },
  {
    "id": 345,
    "hanzi": "雪",
    "pinyin": "xuě",
    "pinyinPlain": "xue",
    "tone": 3,
    "meaning": "tuyết",
    "hanViet": "Tuyết",
    "group": 10,
    "hsk": 1,
    "topic": "nature",
    "strokes": 11,
    "words": [
      {
        "zh": "下雪",
        "py": "xià xuě",
        "vi": "tuyết rơi"
      },
      {
        "zh": "雪人",
        "py": "xuěrén",
        "vi": "người tuyết"
      }
    ],
    "example": {
      "zh": "冬天这里常常下大雪。",
      "py": "Dōngtiān zhèlǐ chángcháng xià dàxuě.",
      "vi": "Mùa đông ở đây thường xuyên có tuyết rơi dày."
    }
  },
  {
    "id": 346,
    "hanzi": "流",
    "pinyin": "liú",
    "pinyinPlain": "liu",
    "tone": 2,
    "meaning": "chảy, dòng",
    "hanViet": "Lưu",
    "group": 10,
    "hsk": 2,
    "topic": "nature",
    "strokes": 10,
    "words": [
      {
        "zh": "流利",
        "py": "liúlì",
        "vi": "lưu loát"
      },
      {
        "zh": "交流",
        "py": "jiāoliú",
        "vi": "giao lưu"
      }
    ],
    "example": {
      "zh": "河水静静地向东流去。",
      "py": "Héshuǐ jìngjìng de xiàng dōng liúqù.",
      "vi": "Nước sông lặng lẽ chảy về phía đông."
    }
  },
  {
    "id": 347,
    "hanzi": "未",
    "pinyin": "wèi",
    "pinyinPlain": "wei",
    "tone": 4,
    "meaning": "chưa",
    "hanViet": "Vị",
    "group": 10,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 5,
    "words": [
      {
        "zh": "未来",
        "py": "wèilái",
        "vi": "tương lai"
      },
      {
        "zh": "从未",
        "py": "cóngwèi",
        "vi": "chưa từng"
      }
    ],
    "example": {
      "zh": "未来充满希望。",
      "py": "Wèilái chōngmǎn xīwàng.",
      "vi": "Tương lai tràn đầy hy vọng."
    }
  },
  {
    "id": 348,
    "hanzi": "场",
    "pinyin": "chǎng",
    "pinyinPlain": "chang",
    "tone": 3,
    "meaning": "sân, bãi (lượng từ)",
    "hanViet": "Trường",
    "group": 10,
    "hsk": 2,
    "topic": "places",
    "strokes": 6,
    "words": [
      {
        "zh": "机场",
        "py": "jīchǎng",
        "vi": "sân bay"
      },
      {
        "zh": "广场",
        "py": "guǎngchǎng",
        "vi": "quảng trường"
      }
    ],
    "example": {
      "zh": "我们去机场接朋友。",
      "py": "Wǒmen qù jīchǎng jiē péngyou.",
      "vi": "Chúng tôi ra sân bay đón bạn."
    }
  },
  {
    "id": 349,
    "hanzi": "该",
    "pinyin": "gāi",
    "pinyinPlain": "gai",
    "tone": 1,
    "meaning": "nên, phải",
    "hanViet": "Cai",
    "group": 10,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "应该",
        "py": "yīnggāi",
        "vi": "nên"
      },
      {
        "zh": "该走了",
        "py": "gāi zǒu le",
        "vi": "nên đi thôi"
      }
    ],
    "example": {
      "zh": "时间不早了，我们该回家了。",
      "py": "Shíjiān bù zǎo le, wǒmen gāi huíjiā le.",
      "vi": "Muộn rồi, chúng ta nên về nhà thôi."
    }
  },
  {
    "id": 350,
    "hanzi": "并",
    "pinyin": "bìng",
    "pinyinPlain": "bing",
    "tone": 4,
    "meaning": "và, đồng thời",
    "hanViet": "Tịnh",
    "group": 10,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "并且",
        "py": "bìngqiě",
        "vi": "đồng thời"
      },
      {
        "zh": "并不",
        "py": "bìng bù",
        "vi": "hoàn toàn không"
      }
    ],
    "example": {
      "zh": "学写汉字其实并不难。",
      "py": "Xué xiě Hànzì qíshí bìng bù nán.",
      "vi": "Học viết chữ Hán thật ra hoàn toàn không khó."
    }
  },
  {
    "id": 351,
    "hanzi": "底",
    "pinyin": "dǐ",
    "pinyinPlain": "di",
    "tone": 3,
    "meaning": "đáy, phía dưới",
    "hanViet": "Đế",
    "group": 11,
    "hsk": 3,
    "topic": "places",
    "strokes": 8,
    "words": [
      {
        "zh": "到底",
        "py": "dàodǐ",
        "vi": "rốt cuộc"
      },
      {
        "zh": "年底",
        "py": "niándǐ",
        "vi": "cuối năm"
      }
    ],
    "example": {
      "zh": "杯子底还有一点糖。",
      "py": "Bēizi dǐ hái yǒu yìdiǎn táng.",
      "vi": "Dưới đáy cốc vẫn còn một chút đường."
    }
  },
  {
    "id": 352,
    "hanzi": "深",
    "pinyin": "shēn",
    "pinyinPlain": "shen",
    "tone": 1,
    "meaning": "sâu",
    "hanViet": "Thâm",
    "group": 11,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 11,
    "words": [
      {
        "zh": "深蓝",
        "py": "shēnlán",
        "vi": "xanh đậm"
      },
      {
        "zh": "加深",
        "py": "jiāshēn",
        "vi": "làm sâu thêm"
      }
    ],
    "example": {
      "zh": "这条河的水非常深。",
      "py": "Zhè tiáo hé de shuǐ fēicháng shēn.",
      "vi": "Nước của con sông này rất sâu."
    }
  },
  {
    "id": 353,
    "hanzi": "刻",
    "pinyin": "kè",
    "pinyinPlain": "ke",
    "tone": 4,
    "meaning": "khắc (15 phút)",
    "hanViet": "Khắc",
    "group": 11,
    "hsk": 2,
    "topic": "numbers",
    "strokes": 8,
    "words": [
      {
        "zh": "一刻",
        "py": "yí kè",
        "vi": "15 phút"
      },
      {
        "zh": "立刻",
        "py": "lìkè",
        "vi": "lập tức"
      }
    ],
    "example": {
      "zh": "现在是三点一刻。",
      "py": "Xiànzài shì sān diǎn yí kè.",
      "vi": "Bây giờ là 3 giờ 15 phút."
    }
  },
  {
    "id": 354,
    "hanzi": "平",
    "pinyin": "píng",
    "pinyinPlain": "ping",
    "tone": 2,
    "meaning": "công bằng, phẳng",
    "hanViet": "Bình",
    "group": 11,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 5,
    "words": [
      {
        "zh": "平时",
        "py": "píngshí",
        "vi": "ngày thường"
      },
      {
        "zh": "水平",
        "py": "shuǐpíng",
        "vi": "trình độ"
      }
    ],
    "example": {
      "zh": "你平时周末做什么？",
      "py": "Nǐ píngshí zhōumò zuò shénme?",
      "vi": "Cuối tuần ngày thường bạn hay làm gì?"
    }
  },
  {
    "id": 355,
    "hanzi": "伟",
    "pinyin": "wěi",
    "pinyinPlain": "wei",
    "tone": 3,
    "meaning": "đại, lớn lao",
    "hanViet": "Vĩ",
    "group": 11,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "伟大",
        "py": "wěidà",
        "vi": "vĩ đại"
      }
    ],
    "example": {
      "zh": "母爱是最伟大的。",
      "py": "Mǔ'ài shì zuì wěidà de.",
      "vi": "Tình mẫu tử là vĩ đại nhất."
    }
  },
  {
    "id": 356,
    "hanzi": "忙",
    "pinyin": "máng",
    "pinyinPlain": "mang",
    "tone": 2,
    "meaning": "bận",
    "hanViet": "Mang",
    "group": 11,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 6,
    "words": [
      {
        "zh": "帮忙",
        "py": "bāngmáng",
        "vi": "giúp đỡ"
      },
      {
        "zh": "很忙",
        "py": "hěn máng",
        "vi": "rất bận"
      }
    ],
    "example": {
      "zh": "最近工作比较忙。",
      "py": "Zuìjìn gōngzuò bǐjiào máng.",
      "vi": "Gần đây công việc khá bận."
    }
  },
  {
    "id": 357,
    "hanzi": "提",
    "pinyin": "tí",
    "pinyinPlain": "ti",
    "tone": 2,
    "meaning": "nhấc, xách, nêu ra",
    "hanViet": "Đề",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 12,
    "words": [
      {
        "zh": "提高",
        "py": "tígāo",
        "vi": "nâng cao"
      },
      {
        "zh": "问题",
        "py": "wèntí",
        "vi": "vấn đề"
      }
    ],
    "example": {
      "zh": "多听多说能提高汉语水平。",
      "py": "Duō tīng duō shuō néng tígāo Hànyǔ shuǐpíng.",
      "vi": "Nghe nói nhiều có thể nâng cao trình độ tiếng Hán."
    }
  },
  {
    "id": 358,
    "hanzi": "确",
    "pinyin": "què",
    "pinyinPlain": "que",
    "tone": 4,
    "meaning": "chính xác",
    "hanViet": "Xác",
    "group": 11,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 12,
    "words": [
      {
        "zh": "正确",
        "py": "zhèngquè",
        "vi": "chính xác"
      },
      {
        "zh": "确实",
        "py": "quèshí",
        "vi": "quả thực"
      }
    ],
    "example": {
      "zh": "你的答案完全正确！",
      "py": "Nǐ de dá'àn wánquán zhèngquè!",
      "vi": "Đáp án của bạn hoàn toàn chính xác!"
    }
  },
  {
    "id": 359,
    "hanzi": "近",
    "pinyin": "jìn",
    "pinyinPlain": "jin",
    "tone": 4,
    "meaning": "gần",
    "hanViet": "Cận",
    "group": 11,
    "hsk": 2,
    "topic": "places",
    "strokes": 7,
    "words": [
      {
        "zh": "最近",
        "py": "zuìjìn",
        "vi": "gần đây"
      },
      {
        "zh": "附近",
        "py": "fùjìn",
        "vi": "xung quanh"
      }
    ],
    "example": {
      "zh": "学校附近有一家书店。",
      "py": "Xuéxiào fùjìn yǒu yì jiā shūdiàn.",
      "vi": "Gần trường học có một hiệu sách."
    }
  },
  {
    "id": 360,
    "hanzi": "亮",
    "pinyin": "liàng",
    "pinyinPlain": "liang",
    "tone": 4,
    "meaning": "sáng",
    "hanViet": "Lượng",
    "group": 11,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 9,
    "words": [
      {
        "zh": "漂亮",
        "py": "piàoliang",
        "vi": "xinh đẹp"
      },
      {
        "zh": "月亮",
        "py": "yuèliang",
        "vi": "mặt trăng"
      }
    ],
    "example": {
      "zh": "屋子里的灯非常亮。",
      "py": "Wūzi lǐ de dēng fēicháng liàng.",
      "vi": "Đèn trong phòng rất sáng."
    }
  },
  {
    "id": 361,
    "hanzi": "轻",
    "pinyin": "qīng",
    "pinyinPlain": "qing",
    "tone": 1,
    "meaning": "nhẹ",
    "hanViet": "Khinh",
    "group": 11,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 9,
    "words": [
      {
        "zh": "年轻",
        "py": "niánqīng",
        "vi": "trẻ tuổi"
      },
      {
        "zh": "轻松",
        "py": "qīngsōng",
        "vi": "nhẹ nhàng"
      }
    ],
    "example": {
      "zh": "这个小包很轻。",
      "py": "Zhège xiǎobāo hěn qīng.",
      "vi": "Chiếc túi nhỏ này rất nhẹ."
    }
  },
  {
    "id": 362,
    "hanzi": "讲",
    "pinyin": "jiǎng",
    "pinyinPlain": "jiang",
    "tone": 3,
    "meaning": "nói, giảng",
    "hanViet": "Giảng",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "讲故事",
        "py": "jiǎng gùshi",
        "vi": "kể chuyện"
      },
      {
        "zh": "讲话",
        "py": "jiǎnghuà",
        "vi": "phát biểu"
      }
    ],
    "example": {
      "zh": "爷爷最爱给我们讲故事。",
      "py": "Yéye zuì ài gěi wǒmen jiǎng gùshi.",
      "vi": "Ông nội thích nhất là kể chuyện cho chúng tôi nghe."
    }
  },
  {
    "id": 363,
    "hanzi": "农",
    "pinyin": "nóng",
    "pinyinPlain": "nong",
    "tone": 2,
    "meaning": "nông nghiệp",
    "hanViet": "Nông",
    "group": 11,
    "hsk": 3,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "农民",
        "py": "nóngmín",
        "vi": "nông dân"
      },
      {
        "zh": "农村",
        "py": "nóngcūn",
        "vi": "nông thôn"
      }
    ],
    "example": {
      "zh": "农民伯伯在田里工作。",
      "py": "Nóngmín bóbo zài tián lǐ gōngzuò.",
      "vi": "Các bác nông dân đang làm việc ngoài đồng."
    }
  },
  {
    "id": 364,
    "hanzi": "古",
    "pinyin": "gǔ",
    "pinyinPlain": "gu",
    "tone": 3,
    "meaning": "cổ, xưa",
    "hanViet": "Cổ",
    "group": 11,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 5,
    "words": [
      {
        "zh": "古代",
        "py": "gǔdài",
        "vi": "cổ đại"
      },
      {
        "zh": "古老",
        "py": "gǔlǎo",
        "vi": "cổ kính"
      }
    ],
    "example": {
      "zh": "这是一座古老的城市。",
      "py": "Zhè shì yí zuò gǔlǎo de chéngshì.",
      "vi": "Đây là một thành phố cổ kính."
    }
  },
  {
    "id": 365,
    "hanzi": "黑",
    "pinyin": "hēi",
    "pinyinPlain": "hei",
    "tone": 1,
    "meaning": "đen",
    "hanViet": "Hắc",
    "group": 11,
    "hsk": 2,
    "topic": "colors",
    "strokes": 12,
    "words": [
      {
        "zh": "黑色",
        "py": "hēisè",
        "vi": "màu đen"
      },
      {
        "zh": "黑板",
        "py": "hēibǎn",
        "vi": "bảng đen"
      }
    ],
    "example": {
      "zh": "天黑了，快回家吧。",
      "py": "Tiān hēi le, kuài huíjiā ba.",
      "vi": "Trời tối rồi, mau về nhà thôi."
    }
  },
  {
    "id": 366,
    "hanzi": "告",
    "pinyin": "gào",
    "pinyinPlain": "gao",
    "tone": 4,
    "meaning": "báo, nói cho biết",
    "hanViet": "Cáo",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "告诉",
        "py": "gàosu",
        "vi": "nói cho biết"
      },
      {
        "zh": "广告",
        "py": "guǎnggào",
        "vi": "quảng cáo"
      }
    ],
    "example": {
      "zh": "请告诉我你的电话号码。",
      "py": "Qǐng gàosu wǒ nǐ de diànhuà hàomǎ.",
      "vi": "Làm ơn cho tôi biết số điện thoại của bạn."
    }
  },
  {
    "id": 367,
    "hanzi": "界",
    "pinyin": "jiè",
    "pinyinPlain": "jie",
    "tone": 4,
    "meaning": "giới, thế giới",
    "hanViet": "Giới",
    "group": 11,
    "hsk": 2,
    "topic": "places",
    "strokes": 9,
    "words": [
      {
        "zh": "世界",
        "py": "shìjiè",
        "vi": "thế giới"
      },
      {
        "zh": "边界",
        "py": "biānjiè",
        "vi": "biên giới"
      }
    ],
    "example": {
      "zh": "全世界有好多人在学中文。",
      "py": "Quán shìjiè yǒu hǎoduō rén zài xué Zhōngwén.",
      "vi": "Trên toàn thế giới có rất nhiều người đang học tiếng Trung."
    }
  },
  {
    "id": 368,
    "hanzi": "拉",
    "pinyin": "lā",
    "pinyinPlain": "la",
    "tone": 1,
    "meaning": "kéo",
    "hanViet": "Lạp",
    "group": 11,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "拉开",
        "py": "lākāi",
        "vi": "kéo mở ra"
      },
      {
        "zh": "拉手",
        "py": "lāshǒu",
        "vi": "nắm tay"
      }
    ],
    "example": {
      "zh": "请拉开窗帘让阳光进来。",
      "py": "Qǐng lākāi chuānglián ràng yángguāng jìnlái.",
      "vi": "Hãy kéo rèm cửa ra cho ánh nắng chiếu vào."
    }
  },
  {
    "id": 369,
    "hanzi": "名",
    "pinyin": "míng",
    "pinyinPlain": "ming",
    "tone": 2,
    "meaning": "tên, danh",
    "hanViet": "Danh",
    "group": 11,
    "hsk": 1,
    "topic": "people",
    "strokes": 6,
    "words": [
      {
        "zh": "名字",
        "py": "míngzi",
        "vi": "tên"
      },
      {
        "zh": "有名",
        "py": "yǒumíng",
        "vi": "nổi tiếng"
      }
    ],
    "example": {
      "zh": "请问您贵姓，叫什么名字？",
      "py": "Qǐngwèn nín guìxìng, jiào shénme míngzi?",
      "vi": "Xin hỏi quý danh của ngài là gì?"
    }
  },
  {
    "id": 370,
    "hanzi": "呀",
    "pinyin": "ya",
    "pinyinPlain": "ya",
    "tone": 0,
    "meaning": "à, nha (trợ từ)",
    "hanViet": "Nha",
    "group": 11,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 7,
    "words": [
      {
        "zh": "好呀",
        "py": "hǎo ya",
        "vi": "được nha"
      },
      {
        "zh": "来呀",
        "py": "lái ya",
        "vi": "lại đây nào"
      }
    ],
    "example": {
      "zh": "这只小兔真白呀！",
      "py": "Zhè zhī xiǎo tù zhēn bái ya!",
      "vi": "Chú thỏ nhỏ này trắng quá đi nha!"
    }
  },
  {
    "id": 371,
    "hanzi": "土",
    "pinyin": "tǔ",
    "pinyinPlain": "tu",
    "tone": 3,
    "meaning": "đất",
    "hanViet": "Thổ",
    "group": 11,
    "hsk": 3,
    "topic": "nature",
    "strokes": 3,
    "words": [
      {
        "zh": "土地",
        "py": "tǔdì",
        "vi": "đất đai"
      },
      {
        "zh": "土豆",
        "py": "tǔdòu",
        "vi": "khoai tây"
      }
    ],
    "example": {
      "zh": "把花种在肥沃的土里。",
      "py": "Bǎ huā zhòng zài féiwò de tǔ lǐ.",
      "vi": "Trồng hoa vào lớp đất màu mỡ."
    }
  },
  {
    "id": 372,
    "hanzi": "清",
    "pinyin": "qīng",
    "pinyinPlain": "qing",
    "tone": 1,
    "meaning": "trong, sạch",
    "hanViet": "Thanh",
    "group": 11,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 11,
    "words": [
      {
        "zh": "清楚",
        "py": "qīngchu",
        "vi": "rõ ràng"
      },
      {
        "zh": "清早",
        "py": "qīngzǎo",
        "vi": "sáng sớm"
      }
    ],
    "example": {
      "zh": "老师讲得非常清楚。",
      "py": "Lǎoshī jiǎng de fēicháng qīngchu.",
      "vi": "Thầy giáo giảng bài vô cùng rõ ràng."
    }
  },
  {
    "id": 373,
    "hanzi": "阳",
    "pinyin": "yáng",
    "pinyinPlain": "yang",
    "tone": 2,
    "meaning": "mặt trời, dương",
    "hanViet": "Dương",
    "group": 11,
    "hsk": 2,
    "topic": "nature",
    "strokes": 6,
    "words": [
      {
        "zh": "太阳",
        "py": "tàiyáng",
        "vi": "mặt trời"
      },
      {
        "zh": "阳光",
        "py": "yángguāng",
        "vi": "ánh nắng"
      }
    ],
    "example": {
      "zh": "春天的阳光真温暖。",
      "py": "Chūntiān de yángguāng zhēn wēnnuǎn.",
      "vi": "Ánh nắng mùa xuân thật ấm áp."
    }
  },
  {
    "id": 374,
    "hanzi": "照",
    "pinyin": "zhào",
    "pinyinPlain": "zhao",
    "tone": 4,
    "meaning": "chiếu, soi",
    "hanViet": "Chiếu",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 13,
    "words": [
      {
        "zh": "照片",
        "py": "zhàopiàn",
        "vi": "bức ảnh"
      },
      {
        "zh": "照顾",
        "py": "zhàogù",
        "vi": "chăm sóc"
      }
    ],
    "example": {
      "zh": "谢谢你一直照顾我。",
      "py": "Xièxie nǐ yìzhí zhàogù wǒ.",
      "vi": "Cảm ơn bạn đã luôn chăm sóc tôi."
    }
  },
  {
    "id": 375,
    "hanzi": "办",
    "pinyin": "bàn",
    "pinyinPlain": "ban",
    "tone": 4,
    "meaning": "làm, xử lý",
    "hanViet": "Biện",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 4,
    "words": [
      {
        "zh": "办法",
        "py": "bànfǎ",
        "vi": "biện pháp"
      },
      {
        "zh": "办公室",
        "py": "bàngōngshì",
        "vi": "văn phòng"
      }
    ],
    "example": {
      "zh": "别急，我们一起想办法。",
      "py": "Bié jí, wǒmen yìqǐ xiǎng bànfǎ.",
      "vi": "Đừng lo, chúng ta cùng nhau nghĩ cách."
    }
  },
  {
    "id": 376,
    "hanzi": "史",
    "pinyin": "shǐ",
    "pinyinPlain": "shi",
    "tone": 3,
    "meaning": "lịch sử",
    "hanViet": "Sử",
    "group": 11,
    "hsk": 3,
    "topic": "home",
    "strokes": 5,
    "words": [
      {
        "zh": "历史",
        "py": "lìshǐ",
        "vi": "lịch sử"
      }
    ],
    "example": {
      "zh": "中国有着悠久的历史。",
      "py": "Zhōngguó yǒuzhe yōujiǔ de lìshǐ.",
      "vi": "Trung Quốc có lịch sử lâu đời."
    }
  },
  {
    "id": 377,
    "hanzi": "改",
    "pinyin": "gǎi",
    "pinyinPlain": "gai",
    "tone": 3,
    "meaning": "sửa, thay đổi",
    "hanViet": "Cải",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "改变",
        "py": "gǎibiàn",
        "vi": "thay đổi"
      },
      {
        "zh": "修改",
        "py": "xiūgǎi",
        "vi": "chỉnh sửa"
      }
    ],
    "example": {
      "zh": "错字已经改好了。",
      "py": "Cuòzì yǐjīng gǎihǎo le.",
      "vi": "Chữ viết sai đã sửa xong rồi."
    }
  },
  {
    "id": 378,
    "hanzi": "历",
    "pinyin": "lì",
    "pinyinPlain": "li",
    "tone": 4,
    "meaning": "trải qua, lịch",
    "hanViet": "Lịch",
    "group": 11,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "历史",
        "py": "lìshǐ",
        "vi": "lịch sử"
      },
      {
        "zh": "日历",
        "py": "rìlì",
        "vi": "tờ lịch"
      }
    ],
    "example": {
      "zh": "墙上挂着一本新日历。",
      "py": "Qiángshàng guàzhe yì běn xīn rìlì.",
      "vi": "Trên tường treo một cuốn lịch mới."
    }
  },
  {
    "id": 379,
    "hanzi": "转",
    "pinyin": "zhuǎn",
    "pinyinPlain": "zhuan",
    "tone": 3,
    "meaning": "chuyển, quay",
    "hanViet": "Chuyển",
    "group": 11,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "向左转",
        "py": "xiàng zuǒ zhuǎn",
        "vi": "rẽ trái"
      },
      {
        "zh": "转告",
        "py": "zhuǎngào",
        "vi": "chuyển lời"
      }
    ],
    "example": {
      "zh": "到路口向右转就到了。",
      "py": "Dào lùkǒu xiàng yòu zhuǎn jiù dào le.",
      "vi": "Đến ngã tư rẽ phải là tới."
    }
  },
  {
    "id": 380,
    "hanzi": "画",
    "pinyin": "huà",
    "pinyinPlain": "hua",
    "tone": 4,
    "meaning": "vẽ, tranh",
    "hanViet": "Họa",
    "group": 11,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "画画",
        "py": "huàhuà",
        "vi": "vẽ tranh"
      },
      {
        "zh": "图画",
        "py": "túhuà",
        "vi": "bức tranh"
      }
    ],
    "example": {
      "zh": "妹妹很喜欢画画儿。",
      "py": "Mèimei hěn xǐhuan huàhuàr.",
      "vi": "Em gái rất thích vẽ tranh."
    }
  },
  {
    "id": 381,
    "hanzi": "造",
    "pinyin": "zào",
    "pinyinPlain": "zao",
    "tone": 4,
    "meaning": "chế tạo, xây dựng",
    "hanViet": "Tạo",
    "group": 11,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "造句",
        "py": "zàojù",
        "vi": "đặt câu"
      },
      {
        "zh": "创造",
        "py": "chuàngzào",
        "vi": "sáng tạo"
      }
    ],
    "example": {
      "zh": "请用“因为…所以…”造句。",
      "py": "Qǐng yòng 'yīnwèi...suǒyǐ...' zàojù.",
      "vi": "Hãy đặt câu với cấu trúc 'vì... nên...'."
    }
  },
  {
    "id": 382,
    "hanzi": "嘴",
    "pinyin": "zuǐ",
    "pinyinPlain": "zui",
    "tone": 3,
    "meaning": "miệng",
    "hanViet": "Chủy",
    "group": 11,
    "hsk": 3,
    "topic": "body",
    "strokes": 16,
    "words": [
      {
        "zh": "嘴巴",
        "py": "zuǐba",
        "vi": "cái miệng"
      },
      {
        "zh": "张嘴",
        "py": "zhāngzuǐ",
        "vi": "há miệng"
      }
    ],
    "example": {
      "zh": "读拼音时要注意嘴型。",
      "py": "Dú pīnyīn shí yào zhùyì zuǐxíng.",
      "vi": "Khi đọc Pinyin cần chú ý khẩu hình miệng."
    }
  },
  {
    "id": 383,
    "hanzi": "此",
    "pinyin": "cǐ",
    "pinyinPlain": "ci",
    "tone": 3,
    "meaning": "này, điều này",
    "hanViet": "Thử",
    "group": 11,
    "hsk": 3,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "因此",
        "py": "yīncǐ",
        "vi": "vì vậy"
      },
      {
        "zh": "此外",
        "py": "cǐwài",
        "vi": "ngoài ra"
      }
    ],
    "example": {
      "zh": "因此我们更要认真练习。",
      "py": "Yīncǐ wǒmen gèng yào rènzhēn liànxí.",
      "vi": "Vì vậy chúng ta càng phải chăm chỉ luyện tập."
    }
  },
  {
    "id": 384,
    "hanzi": "治",
    "pinyin": "zhì",
    "pinyinPlain": "zhi",
    "tone": 4,
    "meaning": "trị, chữa trị",
    "hanViet": "Trị",
    "group": 11,
    "hsk": 3,
    "topic": "body",
    "strokes": 8,
    "words": [
      {
        "zh": "治病",
        "py": "zhìbìng",
        "vi": "chữa bệnh"
      },
      {
        "zh": "治疗",
        "py": "zhìliáo",
        "vi": "điều trị"
      }
    ],
    "example": {
      "zh": "医生正在给他治病。",
      "py": "Yīshēng zhèngzài gěi tā zhìbìng.",
      "vi": "Bác sĩ đang chữa bệnh cho anh ấy."
    }
  },
  {
    "id": 385,
    "hanzi": "北",
    "pinyin": "běi",
    "pinyinPlain": "bei",
    "tone": 3,
    "meaning": "phía bắc",
    "hanViet": "Bắc",
    "group": 11,
    "hsk": 1,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "北京",
        "py": "Běijīng",
        "vi": "Bắc Kinh"
      },
      {
        "zh": "北边",
        "py": "běibiān",
        "vi": "phía bắc"
      }
    ],
    "example": {
      "zh": "北京的秋天非常美。",
      "py": "Běijīng de qiūtiān fēicháng měi.",
      "vi": "Mùa thu ở Bắc Kinh rất đẹp."
    }
  },
  {
    "id": 386,
    "hanzi": "必",
    "pinyin": "bì",
    "pinyinPlain": "bi",
    "tone": 4,
    "meaning": "nhất định, phải",
    "hanViet": "Tất",
    "group": 12,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 5,
    "words": [
      {
        "zh": "必须",
        "py": "bìxū",
        "vi": "phải, bắt buộc"
      },
      {
        "zh": "不必",
        "py": "búbì",
        "vi": "không cần thiết"
      }
    ],
    "example": {
      "zh": "每天必须复习生词。",
      "py": "Měitiān bìxū fùxí shēngcí.",
      "vi": "Mỗi ngày bắt buộc phải ôn từ mới."
    }
  },
  {
    "id": 387,
    "hanzi": "服",
    "pinyin": "fú",
    "pinyinPlain": "fu",
    "tone": 2,
    "meaning": "quần áo, phục vụ",
    "hanViet": "Phục",
    "group": 12,
    "hsk": 1,
    "topic": "home",
    "strokes": 8,
    "words": [
      {
        "zh": "衣服",
        "py": "yīfu",
        "vi": "quần áo"
      },
      {
        "zh": "服务员",
        "py": "fúwùyuán",
        "vi": "nhân viên phục vụ"
      }
    ],
    "example": {
      "zh": "这件衣服穿起来很舒服。",
      "py": "Zhè jiàn yīfu chuān qǐlái hěn shūfu.",
      "vi": "Chiếc áo này mặc vào rất thoải mái."
    }
  },
  {
    "id": 388,
    "hanzi": "雨",
    "pinyin": "yǔ",
    "pinyinPlain": "yu",
    "tone": 3,
    "meaning": "mưa",
    "hanViet": "Vũ",
    "group": 12,
    "hsk": 1,
    "topic": "nature",
    "strokes": 8,
    "words": [
      {
        "zh": "下雨",
        "py": "xià yǔ",
        "vi": "trời mưa"
      },
      {
        "zh": "雨伞",
        "py": "yǔsǎn",
        "vi": "cái ô"
      }
    ],
    "example": {
      "zh": "外面下大雨了。",
      "py": "Wàimiàn xià dàyǔ le.",
      "vi": "Bên ngoài đang mưa to rồi."
    }
  },
  {
    "id": 389,
    "hanzi": "穿",
    "pinyin": "chuān",
    "pinyinPlain": "chuan",
    "tone": 1,
    "meaning": "mặc, xỏ",
    "hanViet": "Xuyên",
    "group": 12,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 9,
    "words": [
      {
        "zh": "穿衣服",
        "py": "chuān yīfu",
        "vi": "mặc quần áo"
      },
      {
        "zh": "穿鞋",
        "py": "chuān xié",
        "vi": "đi giày"
      }
    ],
    "example": {
      "zh": "天冷了，多穿点衣服。",
      "py": "Tiān lěng le, duō chuān diǎn yīfu.",
      "vi": "Trời lạnh rồi, mặc thêm quần áo vào nhé."
    }
  },
  {
    "id": 390,
    "hanzi": "父",
    "pinyin": "fù",
    "pinyinPlain": "fu",
    "tone": 4,
    "meaning": "cha, bố",
    "hanViet": "Phụ",
    "group": 12,
    "hsk": 3,
    "topic": "people",
    "strokes": 4,
    "words": [
      {
        "zh": "父母",
        "py": "fùmǔ",
        "vi": "bố mẹ"
      },
      {
        "zh": "父亲",
        "py": "fùqīn",
        "vi": "cha, bố"
      }
    ],
    "example": {
      "zh": "我非常爱我的父母。",
      "py": "Wǒ fēicháng ài wǒ de fùmǔ.",
      "vi": "Tôi vô cùng yêu quý bố mẹ của mình."
    }
  },
  {
    "id": 391,
    "hanzi": "内",
    "pinyin": "nèi",
    "pinyinPlain": "nei",
    "tone": 4,
    "meaning": "bên trong, nội",
    "hanViet": "Nội",
    "group": 12,
    "hsk": 3,
    "topic": "places",
    "strokes": 4,
    "words": [
      {
        "zh": "内容",
        "py": "nèiróng",
        "vi": "nội dung"
      },
      {
        "zh": "室内",
        "py": "shìnèi",
        "vi": "trong nhà"
      }
    ],
    "example": {
      "zh": "这本书的内容很有意思。",
      "py": "Zhè běn shū de nèiróng hěn yǒuyìsi.",
      "vi": "Nội dung cuốn sách này rất thú vị."
    }
  },
  {
    "id": 392,
    "hanzi": "识",
    "pinyin": "shí",
    "pinyinPlain": "shi",
    "tone": 2,
    "meaning": "biết, nhận biết",
    "hanViet": "Thức",
    "group": 12,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 7,
    "words": [
      {
        "zh": "认识",
        "py": "rènshi",
        "vi": "quen biết"
      },
      {
        "zh": "知识",
        "py": "zhīshi",
        "vi": "kiến thức"
      }
    ],
    "example": {
      "zh": "你认识这些汉字吗？",
      "py": "Nǐ rènshi zhèxiē Hànzì ma?",
      "vi": "Bạn có nhận mặt được những chữ Hán này không?"
    }
  },
  {
    "id": 393,
    "hanzi": "验",
    "pinyin": "yàn",
    "pinyinPlain": "yan",
    "tone": 4,
    "meaning": "kiểm tra",
    "hanViet": "Nghiệm",
    "group": 12,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "经验",
        "py": "jīngyàn",
        "vi": "kinh nghiệm"
      },
      {
        "zh": "测验",
        "py": "cèyàn",
        "vi": "bài kiểm tra"
      }
    ],
    "example": {
      "zh": "他有丰富的教学经验。",
      "py": "Tā yǒu fēngfù de jiàoxué jīngyàn.",
      "vi": "Thầy ấy có kinh nghiệm giảng dạy phong phú."
    }
  },
  {
    "id": 394,
    "hanzi": "传",
    "pinyin": "chuán",
    "pinyinPlain": "chuan",
    "tone": 2,
    "meaning": "truyền đạt",
    "hanViet": "Truyền",
    "group": 12,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "传统",
        "py": "chuántǒng",
        "vi": "truyền thống"
      },
      {
        "zh": "传递",
        "py": "chuándì",
        "vi": "truyền đi"
      }
    ],
    "example": {
      "zh": "春节是重要的传统节日。",
      "py": "Chūnjié shì zhòngyào de chuántǒng jiérì.",
      "vi": "Tết Nguyên Đán là ngày lễ truyền thống quan trọng."
    }
  },
  {
    "id": 395,
    "hanzi": "业",
    "pinyin": "yè",
    "pinyinPlain": "ye",
    "tone": 4,
    "meaning": "nghề nghiệp",
    "hanViet": "Nghiệp",
    "group": 12,
    "hsk": 2,
    "topic": "people",
    "strokes": 5,
    "words": [
      {
        "zh": "作业",
        "py": "zuòyè",
        "vi": "bài tập"
      },
      {
        "zh": "毕业",
        "py": "bìyè",
        "vi": "tốt nghiệp"
      }
    ],
    "example": {
      "zh": "你写完今天的作业了吗？",
      "py": "Nǐ xiěwán jīntiān de zuòyè le ma?",
      "vi": "Bạn đã làm xong bài tập hôm nay chưa?"
    }
  },
  {
    "id": 396,
    "hanzi": "红",
    "pinyin": "hóng",
    "pinyinPlain": "hong",
    "tone": 2,
    "meaning": "màu đỏ",
    "hanViet": "Hồng",
    "group": 12,
    "hsk": 2,
    "topic": "colors",
    "strokes": 6,
    "words": [
      {
        "zh": "红色",
        "py": "hóngsè",
        "vi": "màu đỏ"
      },
      {
        "zh": "红茶",
        "py": "hóngchá",
        "vi": "hồng trà"
      }
    ],
    "example": {
      "zh": "这个红苹果又脆又甜。",
      "py": "Zhège hóng píngguǒ yòu cuì yòu tián.",
      "vi": "Quả táo đỏ này vừa giòn vừa ngọt."
    }
  },
  {
    "id": 397,
    "hanzi": "黄",
    "pinyin": "huáng",
    "pinyinPlain": "huang",
    "tone": 2,
    "meaning": "màu vàng",
    "hanViet": "Hoàng",
    "group": 12,
    "hsk": 2,
    "topic": "colors",
    "strokes": 11,
    "words": [
      {
        "zh": "黄色",
        "py": "huángsè",
        "vi": "màu vàng"
      },
      {
        "zh": "蛋黄",
        "py": "dànhuáng",
        "vi": "lòng đỏ trứng"
      }
    ],
    "example": {
      "zh": "秋天树叶变成金黄色。",
      "py": "Qiūtiān shùyè biànchéng jīnhuángsè.",
      "vi": "Mùa thu lá cây chuyển sang màu vàng óng."
    }
  },
  {
    "id": 398,
    "hanzi": "蓝",
    "pinyin": "lán",
    "pinyinPlain": "lan",
    "tone": 2,
    "meaning": "màu xanh lam",
    "hanViet": "Lam",
    "group": 12,
    "hsk": 2,
    "topic": "colors",
    "strokes": 13,
    "words": [
      {
        "zh": "蓝色",
        "py": "lánsè",
        "vi": "màu xanh dương"
      },
      {
        "zh": "蓝天",
        "py": "lántiān",
        "vi": "bầu trời xanh"
      }
    ],
    "example": {
      "zh": "蓝天上有几朵白云。",
      "py": "Lántiān shàng yǒu jǐ duǒ báiyún.",
      "vi": "Trên bầu trời xanh có vài đám mây trắng."
    }
  },
  {
    "id": 399,
    "hanzi": "绿",
    "pinyin": "lǜ",
    "pinyinPlain": "lv",
    "tone": 4,
    "meaning": "màu xanh lá",
    "hanViet": "Lục",
    "group": 12,
    "hsk": 2,
    "topic": "colors",
    "strokes": 11,
    "words": [
      {
        "zh": "绿色",
        "py": "lǜsè",
        "vi": "màu xanh lá"
      },
      {
        "zh": "绿茶",
        "py": "lǜchá",
        "vi": "trà xanh"
      }
    ],
    "example": {
      "zh": "我喜欢喝中国绿茶。",
      "py": "Wǒ xǐhuan hē Zhōngguó lǜchá.",
      "vi": "Tôi thích uống trà xanh Trung Quốc."
    }
  },
  {
    "id": 400,
    "hanzi": "紫",
    "pinyin": "zǐ",
    "pinyinPlain": "zi",
    "tone": 3,
    "meaning": "màu tím",
    "hanViet": "Tử",
    "group": 12,
    "hsk": 3,
    "topic": "colors",
    "strokes": 12,
    "words": [
      {
        "zh": "紫色",
        "py": "zǐsè",
        "vi": "màu tím"
      },
      {
        "zh": "紫葡萄",
        "py": "zǐ pútao",
        "vi": "nho tím"
      }
    ],
    "example": {
      "zh": "这些紫色的葡萄很甜。",
      "py": "Zhèxiē zǐsè de pútao hěn tián.",
      "vi": "Những quả nho màu tím này rất ngọt."
    }
  },
  {
    "id": 401,
    "hanzi": "粉",
    "pinyin": "fěn",
    "pinyinPlain": "fen",
    "tone": 3,
    "meaning": "màu hồng, bột",
    "hanViet": "Phấn",
    "group": 12,
    "hsk": 3,
    "topic": "colors",
    "strokes": 10,
    "words": [
      {
        "zh": "粉色",
        "py": "fěnsè",
        "vi": "màu hồng"
      },
      {
        "zh": "米粉",
        "py": "mǐfěn",
        "vi": "bún, phở"
      }
    ],
    "example": {
      "zh": "桃树开出了粉色的花。",
      "py": "Táoshù kāichū le fěnsè de huā.",
      "vi": "Cây đào nở ra những bông hoa màu hồng."
    }
  },
  {
    "id": 402,
    "hanzi": "灰",
    "pinyin": "huī",
    "pinyinPlain": "hui",
    "tone": 1,
    "meaning": "màu xám, tro",
    "hanViet": "Hôi",
    "group": 12,
    "hsk": 3,
    "topic": "colors",
    "strokes": 6,
    "words": [
      {
        "zh": "灰色",
        "py": "huīsè",
        "vi": "màu xám"
      },
      {
        "zh": "灰尘",
        "py": "huīchén",
        "vi": "bụi bặm"
      }
    ],
    "example": {
      "zh": "我买了一条灰色的裤子。",
      "py": "Wǒ mǎi le yì tiáo huīsè de kùzi.",
      "vi": "Tôi mua một chiếc quần màu xám."
    }
  },
  {
    "id": 403,
    "hanzi": "棕",
    "pinyin": "zōng",
    "pinyinPlain": "zong",
    "tone": 1,
    "meaning": "màu nâu",
    "hanViet": "Tông",
    "group": 12,
    "hsk": 3,
    "topic": "colors",
    "strokes": 12,
    "words": [
      {
        "zh": "棕色",
        "py": "zōngsè",
        "vi": "màu nâu"
      },
      {
        "zh": "棕熊",
        "py": "zōngxióng",
        "vi": "gấu nâu"
      }
    ],
    "example": {
      "zh": "这双棕色的皮鞋很好看。",
      "py": "Zhè shuāng zōngsè de píxié hěn hǎokàn.",
      "vi": "Đôi giày da màu nâu này rất đẹp."
    }
  },
  {
    "id": 404,
    "hanzi": "橙",
    "pinyin": "chéng",
    "pinyinPlain": "cheng",
    "tone": 2,
    "meaning": "màu cam, quả cam",
    "hanViet": "Chanh",
    "group": 12,
    "hsk": 3,
    "topic": "colors",
    "strokes": 16,
    "words": [
      {
        "zh": "橙色",
        "py": "chéngsè",
        "vi": "màu cam"
      },
      {
        "zh": "橙汁",
        "py": "chéngzhī",
        "vi": "nước cam"
      }
    ],
    "example": {
      "zh": "早上我喝了一杯橙汁。",
      "py": "Zǎoshang wǒ hē le yì bēi chéngzhī.",
      "vi": "Buổi sáng tôi đã uống một ly nước cam."
    }
  },
  {
    "id": 405,
    "hanzi": "彩",
    "pinyin": "cǎi",
    "pinyinPlain": "cai",
    "tone": 3,
    "meaning": "màu sắc, rực rỡ",
    "hanViet": "Thải",
    "group": 12,
    "hsk": 3,
    "topic": "colors",
    "strokes": 11,
    "words": [
      {
        "zh": "精彩",
        "py": "jīngcǎi",
        "vi": "đặc sắc"
      },
      {
        "zh": "彩虹",
        "py": "cǎihóng",
        "vi": "cầu vồng"
      }
    ],
    "example": {
      "zh": "雨后天边出现了彩虹。",
      "py": "Yǔhòu tiānbiān chūxiàn le cǎihóng.",
      "vi": "Sau cơn mưa phía chân trời xuất hiện cầu vồng."
    }
  },
  {
    "id": 406,
    "hanzi": "云",
    "pinyin": "yún",
    "pinyinPlain": "yun",
    "tone": 2,
    "meaning": "mây",
    "hanViet": "Vân",
    "group": 12,
    "hsk": 2,
    "topic": "nature",
    "strokes": 4,
    "words": [
      {
        "zh": "白云",
        "py": "báiyún",
        "vi": "mây trắng"
      },
      {
        "zh": "多云",
        "py": "duōyún",
        "vi": "nhiều mây"
      }
    ],
    "example": {
      "zh": "今天多云转晴。",
      "py": "Jīntiān duōyún zhuǎn qíng.",
      "vi": "Hôm nay trời nhiều mây, sau chuyển nắng."
    }
  },
  {
    "id": 407,
    "hanzi": "电",
    "pinyin": "diàn",
    "pinyinPlain": "dian",
    "tone": 4,
    "meaning": "điện",
    "hanViet": "Điện",
    "group": 12,
    "hsk": 1,
    "topic": "home",
    "strokes": 5,
    "words": [
      {
        "zh": "电话",
        "py": "diànhuà",
        "vi": "điện thoại"
      },
      {
        "zh": "电脑",
        "py": "diànnǎo",
        "vi": "máy tính"
      }
    ],
    "example": {
      "zh": "我每天用电脑学习中文。",
      "py": "Wǒ měitiān yòng diànnǎo xuéxí Zhōngwén.",
      "vi": "Mỗi ngày tôi dùng máy tính học tiếng Trung."
    }
  },
  {
    "id": 408,
    "hanzi": "冰",
    "pinyin": "bīng",
    "pinyinPlain": "bing",
    "tone": 1,
    "meaning": "băng, nước đá",
    "hanViet": "Băng",
    "group": 12,
    "hsk": 2,
    "topic": "nature",
    "strokes": 6,
    "words": [
      {
        "zh": "冰水",
        "py": "bīngshuǐ",
        "vi": "nước đá"
      },
      {
        "zh": "冰箱",
        "py": "bīngxiāng",
        "vi": "tủ lạnh"
      }
    ],
    "example": {
      "zh": "西瓜放在冰箱里了。",
      "py": "Xīguā fàng zài bīngxiāng lǐ le.",
      "vi": "Dưa hấu để ở trong tủ lạnh rồi."
    }
  },
  {
    "id": 409,
    "hanzi": "霜",
    "pinyin": "shuāng",
    "pinyinPlain": "shuang",
    "tone": 1,
    "meaning": "sương giá",
    "hanViet": "Sương",
    "group": 12,
    "hsk": 3,
    "topic": "nature",
    "strokes": 17,
    "words": [
      {
        "zh": "白霜",
        "py": "báishuāng",
        "vi": "sương muối"
      },
      {
        "zh": "面霜",
        "py": "miànshuāng",
        "vi": "kem dưỡng da"
      }
    ],
    "example": {
      "zh": "深秋的早晨草地上有霜。",
      "py": "Shēnqiū de zǎochén cǎodì shàng yǒu shuāng.",
      "vi": "Sáng cuối thu trên bãi cỏ có sương giá."
    }
  },
  {
    "id": 410,
    "hanzi": "雾",
    "pinyin": "wù",
    "pinyinPlain": "wu",
    "tone": 4,
    "meaning": "sương mù",
    "hanViet": "Vụ",
    "group": 12,
    "hsk": 3,
    "topic": "nature",
    "strokes": 13,
    "words": [
      {
        "zh": "大雾",
        "py": "dàwù",
        "vi": "sương mù dày"
      },
      {
        "zh": "雾天",
        "py": "wùtiān",
        "vi": "ngày sương mù"
      }
    ],
    "example": {
      "zh": "早上有大雾，开车慢一点。",
      "py": "Zǎoshang yǒu dàwù, kāichē màn yìdiǎn.",
      "vi": "Buổi sáng có sương mù dày, lái xe chậm một chút."
    }
  },
  {
    "id": 411,
    "hanzi": "雷",
    "pinyin": "léi",
    "pinyinPlain": "lei",
    "tone": 2,
    "meaning": "sấm",
    "hanViet": "Lôi",
    "group": 12,
    "hsk": 3,
    "topic": "nature",
    "strokes": 13,
    "words": [
      {
        "zh": "打雷",
        "py": "dǎléi",
        "vi": "sấm sét"
      },
      {
        "zh": "雷雨",
        "py": "léiyǔ",
        "vi": "mưa giông"
      }
    ],
    "example": {
      "zh": "外面打雷了，快关窗户。",
      "py": "Wàimiàn dǎléi le, kuài guān chuānghu.",
      "vi": "Ngoài trời đang nổi sấm rồi, mau đóng cửa sổ."
    }
  },
  {
    "id": 412,
    "hanzi": "闪",
    "pinyin": "shǎn",
    "pinyinPlain": "shan",
    "tone": 3,
    "meaning": "lóe, chớp",
    "hanViet": "Thiểm",
    "group": 12,
    "hsk": 3,
    "topic": "nature",
    "strokes": 5,
    "words": [
      {
        "zh": "闪电",
        "py": "shǎndiàn",
        "vi": "tia chớp"
      },
      {
        "zh": "闪亮",
        "py": "shǎnliàng",
        "vi": "lấp lánh"
      }
    ],
    "example": {
      "zh": "暴风雨前总有闪电和雷声。",
      "py": "Bàofēngyǔ qián zǒng yǒu shǎndiàn hé léishēng.",
      "vi": "Trước cơn giông luôn có tia chớp và tiếng sấm."
    }
  },
  {
    "id": 413,
    "hanzi": "左",
    "pinyin": "zuǒ",
    "pinyinPlain": "zuo",
    "tone": 3,
    "meaning": "bên trái",
    "hanViet": "Tả",
    "group": 12,
    "hsk": 2,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "左边",
        "py": "zuǒbiān",
        "vi": "bên trái"
      },
      {
        "zh": "左手",
        "py": "zuǒshǒu",
        "vi": "tay trái"
      }
    ],
    "example": {
      "zh": "图书馆在教学楼的左边。",
      "py": "Túshūguǎn zài jiàoxuélóu de zuǒbiān.",
      "vi": "Thư viện nằm ở bên trái tòa nhà học."
    }
  },
  {
    "id": 414,
    "hanzi": "右",
    "pinyin": "yòu",
    "pinyinPlain": "you",
    "tone": 4,
    "meaning": "bên phải",
    "hanViet": "Hữu",
    "group": 12,
    "hsk": 2,
    "topic": "places",
    "strokes": 5,
    "words": [
      {
        "zh": "右边",
        "py": "yòubiān",
        "vi": "bên phải"
      },
      {
        "zh": "右手",
        "py": "yòushǒu",
        "vi": "tay phải"
      }
    ],
    "example": {
      "zh": "我习惯用右手写字。",
      "py": "Wǒ xíguàn yòng yòushǒu xiězì.",
      "vi": "Tôi quen dùng tay phải để viết chữ."
    }
  },
  {
    "id": 415,
    "hanzi": "南",
    "pinyin": "nán",
    "pinyinPlain": "nan",
    "tone": 2,
    "meaning": "phía nam",
    "hanViet": "Nam",
    "group": 12,
    "hsk": 2,
    "topic": "places",
    "strokes": 9,
    "words": [
      {
        "zh": "越南",
        "py": "Yuènán",
        "vi": "Việt Nam"
      },
      {
        "zh": "南方",
        "py": "nánfāng",
        "vi": "miền nam"
      }
    ],
    "example": {
      "zh": "冬天南方比北方暖和。",
      "py": "Dōngtiān nánfāng bǐ běifāng nuǎnhuo.",
      "vi": "Mùa đông miền nam ấm áp hơn miền bắc."
    }
  },
  {
    "id": 416,
    "hanzi": "亿",
    "pinyin": "yì",
    "pinyinPlain": "yi",
    "tone": 4,
    "meaning": "một trăm triệu",
    "hanViet": "Ức",
    "group": 12,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 3,
    "words": [
      {
        "zh": "一亿",
        "py": "yíyì",
        "vi": "một trăm triệu"
      },
      {
        "zh": "十亿",
        "py": "shíyì",
        "vi": "một tỷ"
      }
    ],
    "example": {
      "zh": "中国有十四亿人口。",
      "py": "Zhōngguó yǒu shísì yì rénkǒu.",
      "vi": "Trung Quốc có 1,4 tỷ dân."
    }
  },
  {
    "id": 417,
    "hanzi": "午",
    "pinyin": "wǔ",
    "pinyinPlain": "wu",
    "tone": 3,
    "meaning": "buổi trưa",
    "hanViet": "Ngọ",
    "group": 12,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 4,
    "words": [
      {
        "zh": "中午",
        "py": "zhōngwǔ",
        "vi": "buổi trưa"
      },
      {
        "zh": "午饭",
        "py": "wǔfàn",
        "vi": "bữa trưa"
      }
    ],
    "example": {
      "zh": "中午我们一起吃午饭吧。",
      "py": "Zhōngwǔ wǒmen yìqǐ chī wǔfàn ba.",
      "vi": "Trưa nay chúng ta cùng ăn trưa nhé."
    }
  },
  {
    "id": 418,
    "hanzi": "桌",
    "pinyin": "zhuō",
    "pinyinPlain": "zhuo",
    "tone": 1,
    "meaning": "bàn",
    "hanViet": "Trác",
    "group": 12,
    "hsk": 1,
    "topic": "home",
    "strokes": 10,
    "words": [
      {
        "zh": "桌子",
        "py": "zhuōzi",
        "vi": "cái bàn"
      },
      {
        "zh": "书桌",
        "py": "shūzhuō",
        "vi": "bàn học"
      }
    ],
    "example": {
      "zh": "书桌上放着电脑和笔。",
      "py": "Shūzhuō shàng fàngzhe diànnǎo hé bǐ.",
      "vi": "Trên bàn học đặt máy tính và bút."
    }
  },
  {
    "id": 419,
    "hanzi": "椅",
    "pinyin": "yǐ",
    "pinyinPlain": "yi",
    "tone": 3,
    "meaning": "ghế",
    "hanViet": "Ỷ",
    "group": 12,
    "hsk": 1,
    "topic": "home",
    "strokes": 12,
    "words": [
      {
        "zh": "椅子",
        "py": "yǐzi",
        "vi": "cái ghế"
      },
      {
        "zh": "木椅",
        "py": "mùyǐ",
        "vi": "ghế gỗ"
      }
    ],
    "example": {
      "zh": "请把那把椅子搬过来。",
      "py": "Qǐng bǎ nà bǎ yǐzi bān guòlái.",
      "vi": "Làm ơn bê chiếc ghế kia lại đây."
    }
  },
  {
    "id": 420,
    "hanzi": "床",
    "pinyin": "chuáng",
    "pinyinPlain": "chuang",
    "tone": 2,
    "meaning": "giường",
    "hanViet": "Sàng",
    "group": 12,
    "hsk": 2,
    "topic": "home",
    "strokes": 7,
    "words": [
      {
        "zh": "起床",
        "py": "qǐchuáng",
        "vi": "thức dậy"
      },
      {
        "zh": "木床",
        "py": "mùchuáng",
        "vi": "giường gỗ"
      }
    ],
    "example": {
      "zh": "晚上十点我就上床睡觉。",
      "py": "Wǎnshang shí diǎn wǒ jiù shàngchuáng shuìjiào.",
      "vi": "10 giờ tối là tôi lên giường đi ngủ."
    }
  },
  {
    "id": 421,
    "hanzi": "窗",
    "pinyin": "chuāng",
    "pinyinPlain": "chuang",
    "tone": 1,
    "meaning": "cửa sổ",
    "hanViet": "Song",
    "group": 13,
    "hsk": 2,
    "topic": "home",
    "strokes": 12,
    "words": [
      {
        "zh": "窗户",
        "py": "chuānghu",
        "vi": "cửa sổ"
      },
      {
        "zh": "窗口",
        "py": "chuāngkǒu",
        "vi": "ô cửa"
      }
    ],
    "example": {
      "zh": "打开窗户，空气真新鲜。",
      "py": "Dǎkāi chuānghu, kōngqì zhēn xīnxiān.",
      "vi": "Mở cửa sổ ra, không khí thật trong lành."
    }
  },
  {
    "id": 422,
    "hanzi": "墙",
    "pinyin": "qiáng",
    "pinyinPlain": "qiang",
    "tone": 2,
    "meaning": "tường",
    "hanViet": "Tường",
    "group": 13,
    "hsk": 3,
    "topic": "home",
    "strokes": 14,
    "words": [
      {
        "zh": "墙上",
        "py": "qiángshàng",
        "vi": "trên tường"
      },
      {
        "zh": "白墙",
        "py": "báiqiáng",
        "vi": "tường trắng"
      }
    ],
    "example": {
      "zh": "墙上挂着一幅中国画。",
      "py": "Qiángshàng guàzhe yì fú Zhōngguóhuà.",
      "vi": "Trên tường treo một bức tranh thủy mặc."
    }
  },
  {
    "id": 423,
    "hanzi": "壁",
    "pinyin": "bì",
    "pinyinPlain": "bi",
    "tone": 4,
    "meaning": "vách, tường",
    "hanViet": "Bích",
    "group": 13,
    "hsk": 3,
    "topic": "home",
    "strokes": 16,
    "words": [
      {
        "zh": "墙壁",
        "py": "qiángbì",
        "vi": "bức tường"
      },
      {
        "zh": "隔壁",
        "py": "gébì",
        "vi": "nhà bên cạnh"
      }
    ],
    "example": {
      "zh": "隔壁住着一位好邻居。",
      "py": "Gébì zhùzhe yí wèi hǎo línjū.",
      "vi": "Bên cạnh có một người hàng xóm tốt."
    }
  },
  {
    "id": 424,
    "hanzi": "灯",
    "pinyin": "dēng",
    "pinyinPlain": "deng",
    "tone": 1,
    "meaning": "đèn",
    "hanViet": "Đăng",
    "group": 13,
    "hsk": 2,
    "topic": "home",
    "strokes": 6,
    "words": [
      {
        "zh": "开灯",
        "py": "kāidēng",
        "vi": "bật đèn"
      },
      {
        "zh": "红绿灯",
        "py": "hónglǜdēng",
        "vi": "đèn giao thông"
      }
    ],
    "example": {
      "zh": "天暗了，请把灯打开。",
      "py": "Tiān àn le, qǐng bǎ dēng dǎkāi.",
      "vi": "Trời tối rồi, hãy bật đèn lên nhé."
    }
  },
  {
    "id": 425,
    "hanzi": "钟",
    "pinyin": "zhōng",
    "pinyinPlain": "zhong",
    "tone": 1,
    "meaning": "đồng hồ, phút",
    "hanViet": "Chung",
    "group": 13,
    "hsk": 1,
    "topic": "home",
    "strokes": 9,
    "words": [
      {
        "zh": "分钟",
        "py": "fēnzhōng",
        "vi": "phút"
      },
      {
        "zh": "时钟",
        "py": "shízhōng",
        "vi": "đồng hồ treo tường"
      }
    ],
    "example": {
      "zh": "我十分钟以后到。",
      "py": "Wǒ shí fēnzhōng yǐhòu dào.",
      "vi": "Mười phút nữa tôi sẽ đến."
    }
  },
  {
    "id": 426,
    "hanzi": "肉",
    "pinyin": "ròu",
    "pinyinPlain": "rou",
    "tone": 4,
    "meaning": "thịt",
    "hanViet": "Nhục",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 6,
    "words": [
      {
        "zh": "牛肉",
        "py": "niúròu",
        "vi": "thịt bò"
      },
      {
        "zh": "猪肉",
        "py": "zhūròu",
        "vi": "thịt lợn"
      }
    ],
    "example": {
      "zh": "这碗牛肉面非常香。",
      "py": "Zhè wǎn niúròumiàn fēicháng xiāng.",
      "vi": "Bát mì bò này rất thơm."
    }
  },
  {
    "id": 427,
    "hanzi": "蛋",
    "pinyin": "dàn",
    "pinyinPlain": "dan",
    "tone": 4,
    "meaning": "trứng",
    "hanViet": "Đản",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 11,
    "words": [
      {
        "zh": "鸡蛋",
        "py": "jīdàn",
        "vi": "trứng gà"
      },
      {
        "zh": "蛋糕",
        "py": "dàngāo",
        "vi": "bánh kem"
      }
    ],
    "example": {
      "zh": "我早上吃了一个鸡蛋。",
      "py": "Wǒ zǎoshang chī le yí gè jīdàn.",
      "vi": "Sáng nay tôi ăn một quả trứng gà."
    }
  },
  {
    "id": 428,
    "hanzi": "奶",
    "pinyin": "nǎi",
    "pinyinPlain": "nai",
    "tone": 3,
    "meaning": "sữa",
    "hanViet": "Nãi",
    "group": 13,
    "hsk": 1,
    "topic": "food",
    "strokes": 5,
    "words": [
      {
        "zh": "牛奶",
        "py": "niúnǎi",
        "vi": "sữa bò"
      },
      {
        "zh": "奶奶",
        "py": "nǎinai",
        "vi": "bà nội"
      }
    ],
    "example": {
      "zh": "睡觉前喝一杯热牛奶。",
      "py": "Shuìjiào qián hē yì bēi rè niúnǎi.",
      "vi": "Trước khi ngủ uống một ly sữa ấm."
    }
  },
  {
    "id": 429,
    "hanzi": "糖",
    "pinyin": "táng",
    "pinyinPlain": "tang",
    "tone": 2,
    "meaning": "đường, kẹo",
    "hanViet": "Đường",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 16,
    "words": [
      {
        "zh": "糖果",
        "py": "tángguǒ",
        "vi": "kẹo"
      },
      {
        "zh": "白糖",
        "py": "báitáng",
        "vi": "đường trắng"
      }
    ],
    "example": {
      "zh": "小孩子别吃太多糖。",
      "py": "Xiǎoháizi bié chī tài duō táng.",
      "vi": "Trẻ con đừng ăn quá nhiều kẹo."
    }
  },
  {
    "id": 430,
    "hanzi": "米",
    "pinyin": "mǐ",
    "pinyinPlain": "mi",
    "tone": 3,
    "meaning": "gạo, mét",
    "hanViet": "Mễ",
    "group": 13,
    "hsk": 1,
    "topic": "food",
    "strokes": 6,
    "words": [
      {
        "zh": "米饭",
        "py": "mǐfàn",
        "vi": "cơm"
      },
      {
        "zh": "一米",
        "py": "yì mǐ",
        "vi": "một mét"
      }
    ],
    "example": {
      "zh": "我每天都吃米饭。",
      "py": "Wǒ měitiān dōu chī mǐfàn.",
      "vi": "Ngày nào tôi cũng ăn cơm."
    }
  },
  {
    "id": 431,
    "hanzi": "饭",
    "pinyin": "fàn",
    "pinyinPlain": "fan",
    "tone": 4,
    "meaning": "cơm, bữa ăn",
    "hanViet": "Phạn",
    "group": 13,
    "hsk": 1,
    "topic": "food",
    "strokes": 7,
    "words": [
      {
        "zh": "米饭",
        "py": "mǐfàn",
        "vi": "cơm"
      },
      {
        "zh": "晚饭",
        "py": "wǎnfàn",
        "vi": "bữa tối"
      }
    ],
    "example": {
      "zh": "晚饭已经做好了。",
      "py": "Wǎnfàn yǐjīng zuòhǎo le.",
      "vi": "Bữa tối đã nấu xong rồi."
    }
  },
  {
    "id": 432,
    "hanzi": "菜",
    "pinyin": "cài",
    "pinyinPlain": "cai",
    "tone": 4,
    "meaning": "rau, món ăn",
    "hanViet": "Thái",
    "group": 13,
    "hsk": 1,
    "topic": "food",
    "strokes": 11,
    "words": [
      {
        "zh": "蔬菜",
        "py": "shūcài",
        "vi": "rau củ"
      },
      {
        "zh": "菜单",
        "py": "càidān",
        "vi": "thực đơn"
      }
    ],
    "example": {
      "zh": "服务员，请给我看一下菜单。",
      "py": "Fúwùyuán, qǐng gěi wǒ kàn yíxià càidān.",
      "vi": "Phục vụ ơi, cho tôi xem thực đơn một chút."
    }
  },
  {
    "id": 433,
    "hanzi": "汤",
    "pinyin": "tāng",
    "pinyinPlain": "tang",
    "tone": 1,
    "meaning": "canh, súp",
    "hanViet": "Thang",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 6,
    "words": [
      {
        "zh": "喝汤",
        "py": "hē tāng",
        "vi": "uống canh"
      },
      {
        "zh": "鸡汤",
        "py": "jītāng",
        "vi": "canh gà"
      }
    ],
    "example": {
      "zh": "这碗热鸡汤真好喝。",
      "py": "Zhè wǎn rè jītāng zhēn hǎohē.",
      "vi": "Bát canh gà nóng này thật ngon."
    }
  },
  {
    "id": 434,
    "hanzi": "瓜",
    "pinyin": "guā",
    "pinyinPlain": "gua",
    "tone": 1,
    "meaning": "dưa",
    "hanViet": "Qua",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 5,
    "words": [
      {
        "zh": "西瓜",
        "py": "xīguā",
        "vi": "dưa hấu"
      },
      {
        "zh": "黄瓜",
        "py": "huángguā",
        "vi": "dưa chuột"
      }
    ],
    "example": {
      "zh": "这个西瓜又大又甜。",
      "py": "Zhège xīguā yòu dà yòu tián.",
      "vi": "Quả dưa hấu này vừa to vừa ngọt."
    }
  },
  {
    "id": 435,
    "hanzi": "桃",
    "pinyin": "táo",
    "pinyinPlain": "tao",
    "tone": 2,
    "meaning": "đào",
    "hanViet": "Đào",
    "group": 13,
    "hsk": 3,
    "topic": "food",
    "strokes": 10,
    "words": [
      {
        "zh": "桃子",
        "py": "táozi",
        "vi": "quả đào"
      },
      {
        "zh": "桃花",
        "py": "táohuā",
        "vi": "hoa đào"
      }
    ],
    "example": {
      "zh": "春天公园里的桃花开了。",
      "py": "Chūntiān gōngyuán lǐ de táohuā kāi le.",
      "vi": "Mùa xuân hoa đào trong công viên đã nở."
    }
  },
  {
    "id": 436,
    "hanzi": "李",
    "pinyin": "lǐ",
    "pinyinPlain": "li",
    "tone": 3,
    "meaning": "mận, họ Lý",
    "hanViet": "Lý",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 7,
    "words": [
      {
        "zh": "行李",
        "py": "xíngli",
        "vi": "hành lý"
      },
      {
        "zh": "李子",
        "py": "lǐzi",
        "vi": "quả mận"
      }
    ],
    "example": {
      "zh": "请拿好你的行李。",
      "py": "Qǐng náhǎo nǐ de xíngli.",
      "vi": "Hãy cầm kỹ hành lý của bạn."
    }
  },
  {
    "id": 437,
    "hanzi": "杏",
    "pinyin": "xìng",
    "pinyinPlain": "xing",
    "tone": 4,
    "meaning": "mơ",
    "hanViet": "Hạnh",
    "group": 13,
    "hsk": 3,
    "topic": "food",
    "strokes": 7,
    "words": [
      {
        "zh": "杏子",
        "py": "xìngzi",
        "vi": "quả mơ"
      },
      {
        "zh": "杏仁",
        "py": "xìngrén",
        "vi": "hạnh nhân"
      }
    ],
    "example": {
      "zh": "这些黄色的杏子熟了。",
      "py": "Zhèxiē huángsè de xìngzi shú le.",
      "vi": "Những quả mơ màu vàng này đã chín rồi."
    }
  },
  {
    "id": 438,
    "hanzi": "梨",
    "pinyin": "lí",
    "pinyinPlain": "li",
    "tone": 2,
    "meaning": "lê",
    "hanViet": "Lê",
    "group": 13,
    "hsk": 3,
    "topic": "food",
    "strokes": 11,
    "words": [
      {
        "zh": "雪梨",
        "py": "xuělí",
        "vi": "lê tuyết"
      },
      {
        "zh": "梨花",
        "py": "líhuā",
        "vi": "hoa lê"
      }
    ],
    "example": {
      "zh": "秋天吃梨对嗓子很好。",
      "py": "Qiūtiān chī lí duì sǎngzi hěn hǎo.",
      "vi": "Mùa thu ăn lê rất tốt cho cổ họng."
    }
  },
  {
    "id": 439,
    "hanzi": "苹",
    "pinyin": "píng",
    "pinyinPlain": "ping",
    "tone": 2,
    "meaning": "táo (苹果)",
    "hanViet": "Bình",
    "group": 13,
    "hsk": 1,
    "topic": "food",
    "strokes": 8,
    "words": [
      {
        "zh": "苹果",
        "py": "píngguǒ",
        "vi": "quả táo"
      },
      {
        "zh": "苹果汁",
        "py": "píngguǒzhī",
        "vi": "nước ép táo"
      }
    ],
    "example": {
      "zh": "一天一苹果，医生远离我。",
      "py": "Yì tiān yì píngguǒ, yīshēng yuǎnlí wǒ.",
      "vi": "Mỗi ngày một quả táo, bác sĩ tránh xa ta."
    }
  },
  {
    "id": 440,
    "hanzi": "橘",
    "pinyin": "jú",
    "pinyinPlain": "ju",
    "tone": 2,
    "meaning": "quýt",
    "hanViet": "Quất",
    "group": 13,
    "hsk": 3,
    "topic": "food",
    "strokes": 16,
    "words": [
      {
        "zh": "橘子",
        "py": "júzi",
        "vi": "quả quýt"
      },
      {
        "zh": "橘子汁",
        "py": "júzizhī",
        "vi": "nước quýt"
      }
    ],
    "example": {
      "zh": "冬天我最爱吃甜甜的橘子。",
      "py": "Dōngtiān wǒ zuì ài chī tiántián de júzi.",
      "vi": "Mùa đông tôi thích nhất ăn quýt ngọt."
    }
  },
  {
    "id": 441,
    "hanzi": "蕉",
    "pinyin": "jiāo",
    "pinyinPlain": "jiao",
    "tone": 1,
    "meaning": "chuối (香蕉)",
    "hanViet": "Tiêu",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 15,
    "words": [
      {
        "zh": "香蕉",
        "py": "xiāngjiāo",
        "vi": "quả chuối"
      }
    ],
    "example": {
      "zh": "小猴子最喜欢吃香蕉。",
      "py": "Xiǎo hóuzi zuì xǐhuan chī xiāngjiāo.",
      "vi": "Chú khỉ con thích ăn chuối nhất."
    }
  },
  {
    "id": 442,
    "hanzi": "葡",
    "pinyin": "pú",
    "pinyinPlain": "pu",
    "tone": 2,
    "meaning": "nho (葡萄)",
    "hanViet": "Bồ",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 12,
    "words": [
      {
        "zh": "葡萄",
        "py": "pútao",
        "vi": "quả nho"
      },
      {
        "zh": "葡萄酒",
        "py": "pútaojiǔ",
        "vi": "rượu vang"
      }
    ],
    "example": {
      "zh": "我买了一串紫葡萄。",
      "py": "Wǒ mǎi le yí chuàn zǐ pútao.",
      "vi": "Tôi mua một chùm nho tím."
    }
  },
  {
    "id": 443,
    "hanzi": "萄",
    "pinyin": "táo",
    "pinyinPlain": "tao",
    "tone": 2,
    "meaning": "nho (葡萄)",
    "hanViet": "Đào",
    "group": 13,
    "hsk": 2,
    "topic": "food",
    "strokes": 11,
    "words": [
      {
        "zh": "葡萄",
        "py": "pútao",
        "vi": "quả nho"
      },
      {
        "zh": "葡萄干",
        "py": "pútaogān",
        "vi": "nho khô"
      }
    ],
    "example": {
      "zh": "新疆的葡萄特别甜。",
      "py": "Xīnjiāng de pútao tèbié tián.",
      "vi": "Nho Tân Cương đặc biệt ngọt."
    }
  },
  {
    "id": 444,
    "hanzi": "牛",
    "pinyin": "niú",
    "pinyinPlain": "niu",
    "tone": 2,
    "meaning": "bò",
    "hanViet": "Ngưu",
    "group": 13,
    "hsk": 1,
    "topic": "animals",
    "strokes": 4,
    "words": [
      {
        "zh": "牛奶",
        "py": "niúnǎi",
        "vi": "sữa bò"
      },
      {
        "zh": "牛肉",
        "py": "niúròu",
        "vi": "thịt bò"
      }
    ],
    "example": {
      "zh": "草地上有几头黄牛。",
      "py": "Cǎodì shàng yǒu jǐ tóu huángniú.",
      "vi": "Trên đồng cỏ có mấy con bò vàng."
    }
  },
  {
    "id": 445,
    "hanzi": "羊",
    "pinyin": "yáng",
    "pinyinPlain": "yang",
    "tone": 2,
    "meaning": "dê, cừu",
    "hanViet": "Dương",
    "group": 13,
    "hsk": 2,
    "topic": "animals",
    "strokes": 6,
    "words": [
      {
        "zh": "羊肉",
        "py": "yángròu",
        "vi": "thịt cừu"
      },
      {
        "zh": "山羊",
        "py": "shānyáng",
        "vi": "con dê"
      }
    ],
    "example": {
      "zh": "白云像一群可爱的小羊。",
      "py": "Báiyún xiàng yì qún kě'ài de xiǎoyáng.",
      "vi": "Mây trắng giống như một đàn cừu con đáng yêu."
    }
  },
  {
    "id": 446,
    "hanzi": "鸡",
    "pinyin": "jī",
    "pinyinPlain": "ji",
    "tone": 1,
    "meaning": "gà",
    "hanViet": "Kê",
    "group": 13,
    "hsk": 2,
    "topic": "animals",
    "strokes": 7,
    "words": [
      {
        "zh": "鸡蛋",
        "py": "jīdàn",
        "vi": "trứng gà"
      },
      {
        "zh": "公鸡",
        "py": "gōngjī",
        "vi": "gà trống"
      }
    ],
    "example": {
      "zh": "每天清晨公鸡都会打鸣。",
      "py": "Měitiān qīngchén gōngjī dōu huì dǎmíng.",
      "vi": "Mỗi sáng sớm gà trống đều gáy."
    }
  },
  {
    "id": 447,
    "hanzi": "鸭",
    "pinyin": "yā",
    "pinyinPlain": "ya",
    "tone": 1,
    "meaning": "vịt",
    "hanViet": "Áp",
    "group": 13,
    "hsk": 3,
    "topic": "animals",
    "strokes": 10,
    "words": [
      {
        "zh": "烤鸭",
        "py": "kǎoyā",
        "vi": "vịt quay"
      },
      {
        "zh": "小鸭子",
        "py": "xiǎo yāzi",
        "vi": "vịt con"
      }
    ],
    "example": {
      "zh": "北京烤鸭世界闻名。",
      "py": "Běijīng kǎoyā shìjiè wénmíng.",
      "vi": "Vịt quay Bắc Kinh nổi tiếng thế giới."
    }
  },
  {
    "id": 448,
    "hanzi": "鹅",
    "pinyin": "é",
    "pinyinPlain": "e",
    "tone": 2,
    "meaning": "ngỗng",
    "hanViet": "Nga",
    "group": 13,
    "hsk": 3,
    "topic": "animals",
    "strokes": 12,
    "words": [
      {
        "zh": "天鹅",
        "py": "tiān'é",
        "vi": "thiên nga"
      },
      {
        "zh": "白鹅",
        "py": "bái'é",
        "vi": "ngỗng trắng"
      }
    ],
    "example": {
      "zh": "湖里有两只美丽的天鹅。",
      "py": "Hú lǐ yǒu liǎng zhī měilì de tiān'é.",
      "vi": "Trong hồ có hai chú thiên nga xinh đẹp."
    }
  },
  {
    "id": 449,
    "hanzi": "兔",
    "pinyin": "tù",
    "pinyinPlain": "tu",
    "tone": 4,
    "meaning": "thỏ",
    "hanViet": "Thố",
    "group": 13,
    "hsk": 3,
    "topic": "animals",
    "strokes": 8,
    "words": [
      {
        "zh": "兔子",
        "py": "tùzi",
        "vi": "con thỏ"
      },
      {
        "zh": "小白兔",
        "py": "xiǎo báitù",
        "vi": "thỏ trắng nhỏ"
      }
    ],
    "example": {
      "zh": "小白兔喜欢吃胡萝卜。",
      "py": "Xiǎo báitù xǐhuan chī húluóbo.",
      "vi": "Thỏ trắng nhỏ thích ăn cà rốt."
    }
  },
  {
    "id": 450,
    "hanzi": "猫",
    "pinyin": "māo",
    "pinyinPlain": "mao",
    "tone": 1,
    "meaning": "mèo",
    "hanViet": "Miêu",
    "group": 13,
    "hsk": 1,
    "topic": "animals",
    "strokes": 11,
    "words": [
      {
        "zh": "小猫",
        "py": "xiǎomāo",
        "vi": "mèo con"
      },
      {
        "zh": "熊猫",
        "py": "xióngmāo",
        "vi": "gấu trúc"
      }
    ],
    "example": {
      "zh": "我家养了一只胖橘猫。",
      "py": "Wǒ jiā yǎng le yì zhī pàng júmāo.",
      "vi": "Nhà tôi nuôi một chú mèo cam béo ú."
    }
  },
  {
    "id": 451,
    "hanzi": "狗",
    "pinyin": "gǒu",
    "pinyinPlain": "gou",
    "tone": 3,
    "meaning": "chó",
    "hanViet": "Cẩu",
    "group": 13,
    "hsk": 1,
    "topic": "animals",
    "strokes": 8,
    "words": [
      {
        "zh": "小狗",
        "py": "xiǎogǒu",
        "vi": "chó con"
      },
      {
        "zh": "热狗",
        "py": "règǒu",
        "vi": "xúc xích kẹp"
      }
    ],
    "example": {
      "zh": "这只小狗非常聪明。",
      "py": "Zhè zhī xiǎogǒu fēicháng cōngming.",
      "vi": "Chú chó nhỏ này rất thông minh."
    }
  },
  {
    "id": 452,
    "hanzi": "猪",
    "pinyin": "zhū",
    "pinyinPlain": "zhu",
    "tone": 1,
    "meaning": "lợn, heo",
    "hanViet": "Trư",
    "group": 13,
    "hsk": 3,
    "topic": "animals",
    "strokes": 11,
    "words": [
      {
        "zh": "猪肉",
        "py": "zhūròu",
        "vi": "thịt lợn"
      },
      {
        "zh": "小猪",
        "py": "xiǎozhū",
        "vi": "heo con"
      }
    ],
    "example": {
      "zh": "这只粉红色的小猪很可爱。",
      "py": "Zhè zhī fěnhóngsè de xiǎozhū hěn kě'ài.",
      "vi": "Chú heo con màu hồng này rất đáng yêu."
    }
  },
  {
    "id": 453,
    "hanzi": "鸟",
    "pinyin": "niǎo",
    "pinyinPlain": "niao",
    "tone": 3,
    "meaning": "chim",
    "hanViet": "Điểu",
    "group": 13,
    "hsk": 2,
    "topic": "animals",
    "strokes": 5,
    "words": [
      {
        "zh": "小鸟",
        "py": "xiǎoniǎo",
        "vi": "chim nhỏ"
      },
      {
        "zh": "花鸟",
        "py": "huāniǎo",
        "vi": "hoa chim"
      }
    ],
    "example": {
      "zh": "早上能听到鸟儿在唱歌。",
      "py": "Zǎoshang néng tīngdào niǎor zài chànggē.",
      "vi": "Buổi sáng có thể nghe thấy tiếng chim hót."
    }
  },
  {
    "id": 454,
    "hanzi": "虫",
    "pinyin": "chóng",
    "pinyinPlain": "chong",
    "tone": 2,
    "meaning": "côn trùng, sâu",
    "hanViet": "Trùng",
    "group": 13,
    "hsk": 3,
    "topic": "animals",
    "strokes": 6,
    "words": [
      {
        "zh": "昆虫",
        "py": "kūnchóng",
        "vi": "côn trùng"
      },
      {
        "zh": "萤火虫",
        "py": "yínghuǒchóng",
        "vi": "đom đóm"
      }
    ],
    "example": {
      "zh": "树叶上爬着一只小虫子。",
      "py": "Shùyè shàng pázhe yì zhī xiǎo chóngzi.",
      "vi": "Trên lá cây có một con sâu nhỏ đang bò."
    }
  },
  {
    "id": 455,
    "hanzi": "鱼",
    "pinyin": "yú",
    "pinyinPlain": "yu",
    "tone": 2,
    "meaning": "cá",
    "hanViet": "Ngư",
    "group": 13,
    "hsk": 2,
    "topic": "animals",
    "strokes": 8,
    "words": [
      {
        "zh": "金鱼",
        "py": "jīnyú",
        "vi": "cá vàng"
      },
      {
        "zh": "吃鱼",
        "py": "chī yú",
        "vi": "ăn cá"
      }
    ],
    "example": {
      "zh": "清澈的河里游着许多鱼。",
      "py": "Qīngchè de hé lǐ yóuzhe xǔduō yú.",
      "vi": "Dưới dòng sông trong vắt có rất nhiều cá đang bơi."
    }
  },
  {
    "id": 456,
    "hanzi": "足",
    "pinyin": "zú",
    "pinyinPlain": "zu",
    "tone": 2,
    "meaning": "chân, đầy đủ",
    "hanViet": "Túc",
    "group": 14,
    "hsk": 2,
    "topic": "body",
    "strokes": 7,
    "words": [
      {
        "zh": "足球",
        "py": "zúqiú",
        "vi": "bóng đá"
      },
      {
        "zh": "满足",
        "py": "mǎnzú",
        "vi": "hài lòng"
      }
    ],
    "example": {
      "zh": "哥哥非常喜欢踢足球。",
      "py": "Gēge fēicháng xǐhuan tī zúqiú.",
      "vi": "Anh trai rất thích đá bóng."
    }
  },
  {
    "id": 457,
    "hanzi": "舌",
    "pinyin": "shé",
    "pinyinPlain": "she",
    "tone": 2,
    "meaning": "lưỡi",
    "hanViet": "Thiệt",
    "group": 14,
    "hsk": 3,
    "topic": "body",
    "strokes": 6,
    "words": [
      {
        "zh": "舌头",
        "py": "shétou",
        "vi": "cái lưỡi"
      }
    ],
    "example": {
      "zh": "发卷舌音时要把舌头卷起来。",
      "py": "Fā juǎnshéyīn shí yào bǎ shétou juǎn qǐlái.",
      "vi": "Khi phát âm âm uốn lưỡi cần cuộn lưỡi lên."
    }
  },
  {
    "id": 458,
    "hanzi": "牙",
    "pinyin": "yá",
    "pinyinPlain": "ya",
    "tone": 2,
    "meaning": "răng",
    "hanViet": "Nha",
    "group": 14,
    "hsk": 2,
    "topic": "body",
    "strokes": 4,
    "words": [
      {
        "zh": "刷牙",
        "py": "shuāyá",
        "vi": "đánh răng"
      },
      {
        "zh": "牙齿",
        "py": "yáchǐ",
        "vi": "răng"
      }
    ],
    "example": {
      "zh": "早晚都要认真刷牙。",
      "py": "Zǎowǎn dōu yào rènzhēn shuāyá.",
      "vi": "Sáng tối đều phải đánh răng cẩn thận."
    }
  },
  {
    "id": 459,
    "hanzi": "鼻",
    "pinyin": "bí",
    "pinyinPlain": "bi",
    "tone": 2,
    "meaning": "mũi",
    "hanViet": "Tỵ",
    "group": 14,
    "hsk": 2,
    "topic": "body",
    "strokes": 14,
    "words": [
      {
        "zh": "鼻子",
        "py": "bízi",
        "vi": "cái mũi"
      }
    ],
    "example": {
      "zh": "大象的鼻子又长又灵活。",
      "py": "Dàxiàng de bízi yòu cháng yòu línghuó.",
      "vi": "Cái vòi của con voi vừa dài vừa linh hoạt."
    }
  },
  {
    "id": 460,
    "hanzi": "耳",
    "pinyin": "ěr",
    "pinyinPlain": "er",
    "tone": 3,
    "meaning": "tai",
    "hanViet": "Nhĩ",
    "group": 14,
    "hsk": 2,
    "topic": "body",
    "strokes": 6,
    "words": [
      {
        "zh": "耳朵",
        "py": "ěrduo",
        "vi": "đôi tai"
      },
      {
        "zh": "耳机",
        "py": "ěrjī",
        "vi": "tai nghe"
      }
    ],
    "example": {
      "zh": "兔子的耳朵长长的。",
      "py": "Tùzi de ěrduo chángcháng de.",
      "vi": "Đôi tai của con thỏ dài thật dài."
    }
  },
  {
    "id": 461,
    "hanzi": "目",
    "pinyin": "mù",
    "pinyinPlain": "mu",
    "tone": 4,
    "meaning": "mắt, mục lục",
    "hanViet": "Mục",
    "group": 14,
    "hsk": 3,
    "topic": "body",
    "strokes": 5,
    "words": [
      {
        "zh": "目前",
        "py": "mùqián",
        "vi": "hiện nay"
      },
      {
        "zh": "目标",
        "py": "mùbiāo",
        "vi": "mục tiêu"
      }
    ],
    "example": {
      "zh": "我的目标是今年考过HSK3。",
      "py": "Wǒ de mùbiāo shì jīnnián kǎoguò HSK3.",
      "vi": "Mục tiêu của tôi là năm nay đỗ HSK 3."
    }
  },
  {
    "id": 462,
    "hanzi": "朵",
    "pinyin": "duǒ",
    "pinyinPlain": "duo",
    "tone": 3,
    "meaning": "bông (lượng từ)",
    "hanViet": "Đóa",
    "group": 14,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 6,
    "words": [
      {
        "zh": "一朵花",
        "py": "yì duǒ huā",
        "vi": "một bông hoa"
      },
      {
        "zh": "耳朵",
        "py": "ěrduo",
        "vi": "cái tai"
      }
    ],
    "example": {
      "zh": "我送给妈妈一朵红花。",
      "py": "Wǒ sònggěi māma yì duǒ hónghuā.",
      "vi": "Tôi tặng mẹ một bông hoa đỏ."
    }
  },
  {
    "id": 463,
    "hanzi": "春",
    "pinyin": "chūn",
    "pinyinPlain": "chun",
    "tone": 1,
    "meaning": "mùa xuân",
    "hanViet": "Xuân",
    "group": 14,
    "hsk": 2,
    "topic": "nature",
    "strokes": 9,
    "words": [
      {
        "zh": "春天",
        "py": "chūntiān",
        "vi": "mùa xuân"
      },
      {
        "zh": "春节",
        "py": "Chūnjié",
        "vi": "Tết Nguyên Đán"
      }
    ],
    "example": {
      "zh": "春天来了，百花齐放。",
      "py": "Chūntiān lái le, bǎihuā qífàng.",
      "vi": "Mùa xuân đến rồi, trăm hoa đua nở."
    }
  },
  {
    "id": 464,
    "hanzi": "夏",
    "pinyin": "xià",
    "pinyinPlain": "xia",
    "tone": 4,
    "meaning": "mùa hè",
    "hanViet": "Hạ",
    "group": 14,
    "hsk": 2,
    "topic": "nature",
    "strokes": 10,
    "words": [
      {
        "zh": "夏天",
        "py": "xiàtiān",
        "vi": "mùa hè"
      },
      {
        "zh": "夏日",
        "py": "xiàrì",
        "vi": "ngày hè"
      }
    ],
    "example": {
      "zh": "夏天天气虽然热，但可以吃西瓜。",
      "py": "Xiàtiān tiānqì suīrán rè, dàn kěyǐ chī xīguā.",
      "vi": "Mùa hè trời tuy nóng nhưng có thể ăn dưa hấu."
    }
  },
  {
    "id": 465,
    "hanzi": "秋",
    "pinyin": "qiū",
    "pinyinPlain": "qiu",
    "tone": 1,
    "meaning": "mùa thu",
    "hanViet": "Thu",
    "group": 14,
    "hsk": 2,
    "topic": "nature",
    "strokes": 9,
    "words": [
      {
        "zh": "秋天",
        "py": "qiūtiān",
        "vi": "mùa thu"
      },
      {
        "zh": "中秋节",
        "py": "Zhōngqiūjié",
        "vi": "Tết Trung thu"
      }
    ],
    "example": {
      "zh": "秋天不冷不热，最舒服了。",
      "py": "Qiūtiān bù lěng bú rè, zuì shūfu le.",
      "vi": "Mùa thu không lạnh không nóng, dễ chịu nhất."
    }
  },
  {
    "id": 466,
    "hanzi": "冬",
    "pinyin": "dōng",
    "pinyinPlain": "dong",
    "tone": 1,
    "meaning": "mùa đông",
    "hanViet": "Đông",
    "group": 14,
    "hsk": 2,
    "topic": "nature",
    "strokes": 5,
    "words": [
      {
        "zh": "冬天",
        "py": "dōngtiān",
        "vi": "mùa đông"
      },
      {
        "zh": "冬瓜",
        "py": "dōngguā",
        "vi": "bí đao"
      }
    ],
    "example": {
      "zh": "冬天要多穿暖和的衣服。",
      "py": "Dōngtiān yào duō chuān nuǎnhuo de yīfu.",
      "vi": "Mùa đông cần mặc nhiều quần áo ấm áp."
    }
  },
  {
    "id": 467,
    "hanzi": "寒",
    "pinyin": "hán",
    "pinyinPlain": "han",
    "tone": 2,
    "meaning": "lạnh, rét",
    "hanViet": "Hàn",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 12,
    "words": [
      {
        "zh": "寒冷",
        "py": "hánlěng",
        "vi": "lạnh giá"
      },
      {
        "zh": "寒假",
        "py": "hánjià",
        "vi": "kỳ nghỉ đông"
      }
    ],
    "example": {
      "zh": "寒假我们打算去旅游。",
      "py": "Hánjià wǒmen dǎsuàn qù lǚyóu.",
      "vi": "Kỳ nghỉ đông chúng tôi dự định đi du lịch."
    }
  },
  {
    "id": 468,
    "hanzi": "暑",
    "pinyin": "shǔ",
    "pinyinPlain": "shu",
    "tone": 3,
    "meaning": "nóng bức",
    "hanViet": "Thử",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 12,
    "words": [
      {
        "zh": "暑假",
        "py": "shǔjià",
        "vi": "kỳ nghỉ hè"
      },
      {
        "zh": "中暑",
        "py": "zhòngshǔ",
        "vi": "say nắng"
      }
    ],
    "example": {
      "zh": "暑假有整整两个月。",
      "py": "Shǔjià yǒu zhěngzhěng liǎng gè yuè.",
      "vi": "Kỳ nghỉ hè kéo dài trọn hai tháng."
    }
  },
  {
    "id": 469,
    "hanzi": "冷",
    "pinyin": "lěng",
    "pinyinPlain": "leng",
    "tone": 3,
    "meaning": "lạnh",
    "hanViet": "Lãnh",
    "group": 14,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 7,
    "words": [
      {
        "zh": "很冷",
        "py": "hěn lěng",
        "vi": "rất lạnh"
      },
      {
        "zh": "冷饮",
        "py": "lěngyǐn",
        "vi": "đồ uống lạnh"
      }
    ],
    "example": {
      "zh": "今天刮风，外面有点冷。",
      "py": "Jīntiān guāfēng, wàimiàn yǒudiǎn lěng.",
      "vi": "Hôm nay có gió, bên ngoài hơi lạnh."
    }
  },
  {
    "id": 470,
    "hanzi": "热",
    "pinyin": "rè",
    "pinyinPlain": "re",
    "tone": 4,
    "meaning": "nóng",
    "hanViet": "Nhiệt",
    "group": 14,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "热茶",
        "py": "rèchá",
        "vi": "trà nóng"
      },
      {
        "zh": "热情",
        "py": "rèqíng",
        "vi": "nhiệt tình"
      }
    ],
    "example": {
      "zh": "这里的人都非常热情。",
      "py": "Zhèlǐ de rén dōu fēicháng rèqíng.",
      "vi": "Con người ở đây ai cũng rất nhiệt tình."
    }
  },
  {
    "id": 471,
    "hanzi": "温",
    "pinyin": "wēn",
    "pinyinPlain": "wen",
    "tone": 1,
    "meaning": "ấm, nhiệt độ",
    "hanViet": "Ôn",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 12,
    "words": [
      {
        "zh": "温度",
        "py": "wēndù",
        "vi": "nhiệt độ"
      },
      {
        "zh": "温暖",
        "py": "wēnnuǎn",
        "vi": "ấm áp"
      }
    ],
    "example": {
      "zh": "多喝温水对胃好。",
      "py": "Duō hē wēnshuǐ duì wèi hǎo.",
      "vi": "Uống nhiều nước ấm tốt cho dạ dày."
    }
  },
  {
    "id": 472,
    "hanzi": "暖",
    "pinyin": "nuǎn",
    "pinyinPlain": "nuan",
    "tone": 3,
    "meaning": "ấm áp",
    "hanViet": "Noãn",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 13,
    "words": [
      {
        "zh": "暖和",
        "py": "nuǎnhuo",
        "vi": "ấm áp"
      },
      {
        "zh": "温暖",
        "py": "wēnnuǎn",
        "vi": "ấm áp"
      }
    ],
    "example": {
      "zh": "太阳照在身上真暖和。",
      "py": "Tàiyáng zhào zài shēnshàng zhēn nuǎnhuo.",
      "vi": "Nắng chiếu lên người thật ấm áp."
    }
  },
  {
    "id": 473,
    "hanzi": "凉",
    "pinyin": "liáng",
    "pinyinPlain": "liang",
    "tone": 2,
    "meaning": "mát, mát mẻ",
    "hanViet": "Lương",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 10,
    "words": [
      {
        "zh": "凉快",
        "py": "liángkuai",
        "vi": "mát mẻ"
      },
      {
        "zh": "着凉",
        "py": "zháoliáng",
        "vi": "bị nhiễm lạnh"
      }
    ],
    "example": {
      "zh": "晚上风吹过来真凉快。",
      "py": "Wǎnshang fēng chuī guòlái zhēn liángkuai.",
      "vi": "Buổi tối gió thổi tới thật mát mẻ."
    }
  },
  {
    "id": 474,
    "hanzi": "慢",
    "pinyin": "màn",
    "pinyinPlain": "man",
    "tone": 4,
    "meaning": "chậm",
    "hanViet": "Mạn",
    "group": 14,
    "hsk": 1,
    "topic": "adjectives",
    "strokes": 14,
    "words": [
      {
        "zh": "慢慢",
        "py": "mànmàn",
        "vi": "từ từ"
      },
      {
        "zh": "慢走",
        "py": "mànzǒu",
        "vi": "đi thong thả nhé"
      }
    ],
    "example": {
      "zh": "请说慢一点，我没听清楚。",
      "py": "Qǐng shuō màn yìdiǎn, wǒ méi tīng qīngchu.",
      "vi": "Làm ơn nói chậm một chút, tôi nghe chưa rõ."
    }
  },
  {
    "id": 475,
    "hanzi": "短",
    "pinyin": "duǎn",
    "pinyinPlain": "duan",
    "tone": 3,
    "meaning": "ngắn",
    "hanViet": "Đoản",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 12,
    "words": [
      {
        "zh": "短信",
        "py": "duǎnxìn",
        "vi": "tin nhắn"
      },
      {
        "zh": "短裤",
        "py": "duǎnkù",
        "vi": "quần đùi"
      }
    ],
    "example": {
      "zh": "夏天大家喜欢穿短袖。",
      "py": "Xiàtiān dàjiā xǐhuan chuān duǎnxiù.",
      "vi": "Mùa hè mọi người thích mặc áo ngắn tay."
    }
  },
  {
    "id": 476,
    "hanzi": "低",
    "pinyin": "dī",
    "pinyinPlain": "di",
    "tone": 1,
    "meaning": "thấp",
    "hanViet": "Đê",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 7,
    "words": [
      {
        "zh": "低头",
        "py": "dītóu",
        "vi": "cúi đầu"
      },
      {
        "zh": "降低",
        "py": "jiàngdī",
        "vi": "hạ thấp"
      }
    ],
    "example": {
      "zh": "今天的气温比昨天低。",
      "py": "Jīntiān de qìwēn bǐ zuótiān dī.",
      "vi": "Nhiệt độ hôm nay thấp hơn hôm qua."
    }
  },
  {
    "id": 477,
    "hanzi": "胖",
    "pinyin": "pàng",
    "pinyinPlain": "pang",
    "tone": 4,
    "meaning": "béo, mập",
    "hanViet": "Bàn",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 9,
    "words": [
      {
        "zh": "发胖",
        "py": "fāpàng",
        "vi": "tăng cân"
      },
      {
        "zh": "胖子",
        "py": "pàngzi",
        "vi": "người mập"
      }
    ],
    "example": {
      "zh": "我家的小猫吃得胖胖的。",
      "py": "Wǒ jiā de xiǎomāo chī de pàngpàng de.",
      "vi": "Chú mèo nhà tôi ăn uống béo tròn."
    }
  },
  {
    "id": 478,
    "hanzi": "瘦",
    "pinyin": "shòu",
    "pinyinPlain": "shou",
    "tone": 4,
    "meaning": "gầy",
    "hanViet": "Sấu",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 14,
    "words": [
      {
        "zh": "瘦肉",
        "py": "shòuròu",
        "vi": "thịt nạc"
      },
      {
        "zh": "变瘦",
        "py": "biànshòu",
        "vi": "gầy đi"
      }
    ],
    "example": {
      "zh": "运动以后他比以前瘦了。",
      "py": "Yùndòng yǐhòu tā bǐ yǐqián shòu le.",
      "vi": "Sau khi tập thể dục anh ấy gầy hơn trước."
    }
  },
  {
    "id": 479,
    "hanzi": "美",
    "pinyin": "měi",
    "pinyinPlain": "mei",
    "tone": 3,
    "meaning": "đẹp",
    "hanViet": "Mỹ",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 9,
    "words": [
      {
        "zh": "美丽",
        "py": "měilì",
        "vi": "xinh đẹp"
      },
      {
        "zh": "美食",
        "py": "měishí",
        "vi": "ẩm thực ngon"
      }
    ],
    "example": {
      "zh": "桂林的山水非常美丽。",
      "py": "Guìlín de shānshuǐ fēicháng měilì.",
      "vi": "Non nước Quế Lâm vô cùng xinh đẹp."
    }
  },
  {
    "id": 480,
    "hanzi": "丑",
    "pinyin": "chǒu",
    "pinyinPlain": "chou",
    "tone": 3,
    "meaning": "xấu",
    "hanViet": "Sửu",
    "group": 14,
    "hsk": 3,
    "topic": "adjectives",
    "strokes": 4,
    "words": [
      {
        "zh": "丑小鸭",
        "py": "chǒuxiǎoyā",
        "vi": "vịt con xấu xí"
      }
    ],
    "example": {
      "zh": "丑小鸭最后变成了白天鹅。",
      "py": "Chǒuxiǎoyā zuìhòu biànchéng le bái tiān'é.",
      "vi": "Vịt con xấu xí cuối cùng đã biến thành thiên nga trắng."
    }
  },
  {
    "id": 481,
    "hanzi": "坏",
    "pinyin": "huài",
    "pinyinPlain": "huai",
    "tone": 4,
    "meaning": "xấu, hỏng",
    "hanViet": "Hoại",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 7,
    "words": [
      {
        "zh": "坏了",
        "py": "huài le",
        "vi": "hỏng rồi"
      },
      {
        "zh": "好坏",
        "py": "hǎohuài",
        "vi": "tốt xấu"
      }
    ],
    "example": {
      "zh": "我的手表摔坏了。",
      "py": "Wǒ de shǒubiǎo shuāihuài le.",
      "vi": "Chiếc đồng hồ của tôi bị rơi hỏng rồi."
    }
  },
  {
    "id": 482,
    "hanzi": "假",
    "pinyin": "jiǎ",
    "pinyinPlain": "jia",
    "tone": 3,
    "meaning": "giả, kỳ nghỉ",
    "hanViet": "Giả",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 11,
    "words": [
      {
        "zh": "放假",
        "py": "fàngjià",
        "vi": "nghỉ lễ"
      },
      {
        "zh": "真假",
        "py": "zhēnjiǎ",
        "vi": "thật giả"
      }
    ],
    "example": {
      "zh": "明天放假，我们可以休息了。",
      "py": "Míngtiān fàngjià, wǒmen kěyǐ xiūxi le.",
      "vi": "Ngày mai được nghỉ, chúng ta có thể thư giãn rồi."
    }
  },
  {
    "id": 483,
    "hanzi": "错",
    "pinyin": "cuò",
    "pinyinPlain": "cuo",
    "tone": 4,
    "meaning": "sai, lỗi",
    "hanViet": "Thác",
    "group": 14,
    "hsk": 2,
    "topic": "adjectives",
    "strokes": 13,
    "words": [
      {
        "zh": "不错",
        "py": "búcuò",
        "vi": "không tệ"
      },
      {
        "zh": "错误",
        "py": "cuòwù",
        "vi": "lỗi sai"
      }
    ],
    "example": {
      "zh": "你的发音非常不错！",
      "py": "Nǐ de fāyīn fēicháng búcuò!",
      "vi": "Phát âm của bạn rất khá đấy!"
    }
  },
  {
    "id": 484,
    "hanzi": "非",
    "pinyin": "fēi",
    "pinyinPlain": "fei",
    "tone": 1,
    "meaning": "không phải, trái ngược",
    "hanViet": "Phi",
    "group": 14,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 8,
    "words": [
      {
        "zh": "非常",
        "py": "fēicháng",
        "vi": "vô cùng"
      },
      {
        "zh": "是非",
        "py": "shìfēi",
        "vi": "đúng sai"
      }
    ],
    "example": {
      "zh": "我非常感谢你的帮助。",
      "py": "Wǒ fēicháng gǎnxiè nǐ de bāngzhù.",
      "vi": "Tôi vô cùng cảm ơn sự giúp đỡ của bạn."
    }
  },
  {
    "id": 485,
    "hanzi": "闭",
    "pinyin": "bì",
    "pinyinPlain": "bi",
    "tone": 4,
    "meaning": "đóng, khép",
    "hanViet": "Bế",
    "group": 14,
    "hsk": 3,
    "topic": "verbs",
    "strokes": 6,
    "words": [
      {
        "zh": "闭眼",
        "py": "bìyǎn",
        "vi": "nhắm mắt"
      },
      {
        "zh": "关闭",
        "py": "guānbì",
        "vi": "đóng lại"
      }
    ],
    "example": {
      "zh": "请闭上眼睛休息五分钟。",
      "py": "Qǐng bìshàng yǎnjing xiūxi wǔ fēnzhōng.",
      "vi": "Hãy nhắm mắt nghỉ ngơi năm phút nhé."
    }
  },
  {
    "id": 486,
    "hanzi": "笔",
    "pinyin": "bǐ",
    "pinyinPlain": "bi",
    "tone": 3,
    "meaning": "bút",
    "hanViet": "Bút",
    "group": 14,
    "hsk": 1,
    "topic": "home",
    "strokes": 10,
    "words": [
      {
        "zh": "毛笔",
        "py": "máobǐ",
        "vi": "bút lông"
      },
      {
        "zh": "铅笔",
        "py": "qiānbǐ",
        "vi": "bút chì"
      }
    ],
    "example": {
      "zh": "我用铅笔练习写字。",
      "py": "Wǒ yòng qiānbǐ liànxí xiězì.",
      "vi": "Tôi dùng bút chì luyện viết chữ."
    }
  },
  {
    "id": 487,
    "hanzi": "尺",
    "pinyin": "chǐ",
    "pinyinPlain": "chi",
    "tone": 3,
    "meaning": "thước",
    "hanViet": "Xích",
    "group": 14,
    "hsk": 3,
    "topic": "home",
    "strokes": 4,
    "words": [
      {
        "zh": "尺子",
        "py": "chǐzi",
        "vi": "cái thước kẻ"
      },
      {
        "zh": "尺寸",
        "py": "chǐcùn",
        "vi": "kích thước"
      }
    ],
    "example": {
      "zh": "借我一下你的尺子，好吗？",
      "py": "Jiè wǒ yíxià nǐ de chǐzi, hǎo ma?",
      "vi": "Cho tôi mượn thước kẻ của bạn một chút nhé?"
    }
  },
  {
    "id": 488,
    "hanzi": "刀",
    "pinyin": "dāo",
    "pinyinPlain": "dao",
    "tone": 1,
    "meaning": "dao",
    "hanViet": "Đao",
    "group": 14,
    "hsk": 3,
    "topic": "home",
    "strokes": 2,
    "words": [
      {
        "zh": "水果刀",
        "py": "shuǐguǒdāo",
        "vi": "dao gọt hoa quả"
      },
      {
        "zh": "剪刀",
        "py": "jiǎndāo",
        "vi": "cái kéo"
      }
    ],
    "example": {
      "zh": "用刀切菜时要小心手。",
      "py": "Yòng dāo qiēcài shí yào xiǎoxīn shǒu.",
      "vi": "Khi dùng dao thái rau phải cẩn thận tay."
    }
  },
  {
    "id": 489,
    "hanzi": "包",
    "pinyin": "bāo",
    "pinyinPlain": "bao",
    "tone": 1,
    "meaning": "túi, gói",
    "hanViet": "Bao",
    "group": 14,
    "hsk": 1,
    "topic": "home",
    "strokes": 5,
    "words": [
      {
        "zh": "书包",
        "py": "shūbāo",
        "vi": "cặp sách"
      },
      {
        "zh": "包子",
        "py": "bāozi",
        "vi": "bánh bao"
      }
    ],
    "example": {
      "zh": "早餐我买了两个热包子。",
      "py": "Zǎocān wǒ mǎi le liǎng gè rè bāozi.",
      "vi": "Bữa sáng tôi mua hai cái bánh bao nóng."
    }
  },
  {
    "id": 490,
    "hanzi": "读",
    "pinyin": "dú",
    "pinyinPlain": "du",
    "tone": 2,
    "meaning": "đọc",
    "hanViet": "Độc",
    "group": 14,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 10,
    "words": [
      {
        "zh": "读书",
        "py": "dúshū",
        "vi": "đọc sách"
      },
      {
        "zh": "朗读",
        "py": "lǎngdú",
        "vi": "đọc to"
      }
    ],
    "example": {
      "zh": "每天早起大声读课文。",
      "py": "Měitiān zǎoqǐ dàshēng dú kèwén.",
      "vi": "Mỗi sáng dậy sớm đọc to bài khóa."
    }
  },
  {
    "id": 491,
    "hanzi": "跳",
    "pinyin": "tiào",
    "pinyinPlain": "tiao",
    "tone": 4,
    "meaning": "nhảy",
    "hanViet": "Khiêu",
    "group": 15,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 13,
    "words": [
      {
        "zh": "跳舞",
        "py": "tiàowǔ",
        "vi": "khiêu vũ"
      },
      {
        "zh": "跳绳",
        "py": "tiàoshéng",
        "vi": "nhảy dây"
      }
    ],
    "example": {
      "zh": "妹妹既会唱歌又会跳舞。",
      "py": "Mèimei jì huì chànggē yòu huì tiàowǔ.",
      "vi": "Em gái vừa biết hát vừa biết múa."
    }
  },
  {
    "id": 492,
    "hanzi": "玩",
    "pinyin": "wán",
    "pinyinPlain": "wan",
    "tone": 2,
    "meaning": "chơi",
    "hanViet": "Ngoạn",
    "group": 15,
    "hsk": 1,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "好玩",
        "py": "hǎowán",
        "vi": "vui, thú vị"
      },
      {
        "zh": "玩具",
        "py": "wánjù",
        "vi": "đồ chơi"
      }
    ],
    "example": {
      "zh": "周末我们去公园玩儿吧。",
      "py": "Zhōumò wǒmen qù gōngyuán wánr ba.",
      "vi": "Cuối tuần chúng ta đi công viên chơi nhé."
    }
  },
  {
    "id": 493,
    "hanzi": "具",
    "pinyin": "jù",
    "pinyinPlain": "ju",
    "tone": 4,
    "meaning": "đồ dùng, công cụ",
    "hanViet": "Cụ",
    "group": 15,
    "hsk": 2,
    "topic": "home",
    "strokes": 8,
    "words": [
      {
        "zh": "家具",
        "py": "jiājù",
        "vi": "đồ nội thất"
      },
      {
        "zh": "文具",
        "py": "wénjù",
        "vi": "văn phòng phẩm"
      }
    ],
    "example": {
      "zh": "这家店卖各种学习文具。",
      "py": "Zhè jiā diàn mài gèzhǒng xuéxí wénjù.",
      "vi": "Cửa hàng này bán đủ loại văn phòng phẩm."
    }
  },
  {
    "id": 494,
    "hanzi": "球",
    "pinyin": "qiú",
    "pinyinPlain": "qiu",
    "tone": 2,
    "meaning": "quả bóng",
    "hanViet": "Cầu",
    "group": 15,
    "hsk": 1,
    "topic": "home",
    "strokes": 11,
    "words": [
      {
        "zh": "打球",
        "py": "dǎqiú",
        "vi": "chơi bóng"
      },
      {
        "zh": "地球",
        "py": "dìqiú",
        "vi": "trái đất"
      }
    ],
    "example": {
      "zh": "下午我们去操场打篮球。",
      "py": "Xiàwǔ wǒmen qù cāochǎng dǎ lánqiú.",
      "vi": "Chiều nay chúng ta ra sân chơi bóng rổ."
    }
  },
  {
    "id": 495,
    "hanzi": "拍",
    "pinyin": "pāi",
    "pinyinPlain": "pai",
    "tone": 1,
    "meaning": "vỗ, đập, chụp",
    "hanViet": "Phách",
    "group": 15,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 8,
    "words": [
      {
        "zh": "拍照",
        "py": "pāizhào",
        "vi": "chụp ảnh"
      },
      {
        "zh": "拍手",
        "py": "pāishǒu",
        "vi": "vỗ tay"
      }
    ],
    "example": {
      "zh": "风景这么美，我们来拍照吧。",
      "py": "Fēngjǐng zhème měi, wǒmen lái pāizhào ba.",
      "vi": "Phong cảnh đẹp thế này, chúng ta chụp ảnh đi."
    }
  },
  {
    "id": 496,
    "hanzi": "沙",
    "pinyin": "shā",
    "pinyinPlain": "sha",
    "tone": 1,
    "meaning": "cát",
    "hanViet": "Sa",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 7,
    "words": [
      {
        "zh": "沙发",
        "py": "shāfā",
        "vi": "ghế sofa"
      },
      {
        "zh": "沙滩",
        "py": "shātān",
        "vi": "bãi cát"
      }
    ],
    "example": {
      "zh": "海边的沙滩又白又软。",
      "py": "Hǎibiān de shātān yòu bái yòu ruǎn.",
      "vi": "Bãi cát ven biển vừa trắng vừa mịn."
    }
  },
  {
    "id": 497,
    "hanzi": "茶",
    "pinyin": "chá",
    "pinyinPlain": "cha",
    "tone": 2,
    "meaning": "trà",
    "hanViet": "Trà",
    "group": 15,
    "hsk": 1,
    "topic": "food",
    "strokes": 9,
    "words": [
      {
        "zh": "喝茶",
        "py": "hē chá",
        "vi": "uống trà"
      },
      {
        "zh": "奶茶",
        "py": "nǎichá",
        "vi": "trà sữa"
      }
    ],
    "example": {
      "zh": "越南和中国的茶文化都很深。",
      "py": "Yuènán hé Zhōngguó de chá wénhuà dōu hěn shēn.",
      "vi": "Văn hóa trà của Việt Nam và Trung Quốc đều rất sâu sắc."
    }
  },
  {
    "id": 498,
    "hanzi": "杯",
    "pinyin": "bēi",
    "pinyinPlain": "bei",
    "tone": 1,
    "meaning": "cốc, ly",
    "hanViet": "Bôi",
    "group": 15,
    "hsk": 1,
    "topic": "home",
    "strokes": 8,
    "words": [
      {
        "zh": "杯子",
        "py": "bēizi",
        "vi": "cái cốc"
      },
      {
        "zh": "一杯水",
        "py": "yì bēi shuǐ",
        "vi": "một ly nước"
      }
    ],
    "example": {
      "zh": "请给我一杯冰奶茶。",
      "py": "Qǐng gěi wǒ yì bēi bīng nǎichá.",
      "vi": "Cho tôi một ly trà sữa đá."
    }
  },
  {
    "id": 499,
    "hanzi": "纸",
    "pinyin": "zhǐ",
    "pinyinPlain": "zhi",
    "tone": 3,
    "meaning": "giấy",
    "hanViet": "Chỉ",
    "group": 15,
    "hsk": 2,
    "topic": "home",
    "strokes": 7,
    "words": [
      {
        "zh": "白纸",
        "py": "báizhǐ",
        "vi": "giấy trắng"
      },
      {
        "zh": "报纸",
        "py": "bàozhǐ",
        "vi": "tờ báo"
      }
    ],
    "example": {
      "zh": "爷爷每天早上都看报纸。",
      "py": "Yéye měitiān zǎoshang dōu kàn bàozhǐ.",
      "vi": "Sáng nào ông nội cũng đọc báo."
    }
  },
  {
    "id": 500,
    "hanzi": "巾",
    "pinyin": "jīn",
    "pinyinPlain": "jin",
    "tone": 1,
    "meaning": "khăn",
    "hanViet": "Cân",
    "group": 15,
    "hsk": 3,
    "topic": "home",
    "strokes": 3,
    "words": [
      {
        "zh": "毛巾",
        "py": "máojīn",
        "vi": "khăn mặt"
      },
      {
        "zh": "围巾",
        "py": "wéijīn",
        "vi": "khăn quàng cổ"
      }
    ],
    "example": {
      "zh": "洗完脸用干净的毛巾擦干。",
      "py": "Xǐwán liǎn yòng gānjìng de máojīn cāgān.",
      "vi": "Rửa mặt xong dùng khăn sạch lau khô."
    }
  },
  {
    "id": 501,
    "hanzi": "布",
    "pinyin": "bù",
    "pinyinPlain": "bu",
    "tone": 4,
    "meaning": "vải",
    "hanViet": "Bố",
    "group": 15,
    "hsk": 3,
    "topic": "home",
    "strokes": 5,
    "words": [
      {
        "zh": "桌布",
        "py": "zhuōbù",
        "vi": "khăn trải bàn"
      },
      {
        "zh": "公布",
        "py": "gōngbù",
        "vi": "công bố"
      }
    ],
    "example": {
      "zh": "妈妈用花布做了一个小包。",
      "py": "Māma yòng huābù zuò le yí gè xiǎobāo.",
      "vi": "Mẹ dùng vải hoa may một chiếc túi nhỏ."
    }
  },
  {
    "id": 502,
    "hanzi": "皮",
    "pinyin": "pí",
    "pinyinPlain": "pi",
    "tone": 2,
    "meaning": "da, vỏ",
    "hanViet": "Bì",
    "group": 15,
    "hsk": 2,
    "topic": "home",
    "strokes": 5,
    "words": [
      {
        "zh": "皮鞋",
        "py": "píxié",
        "vi": "giày da"
      },
      {
        "zh": "瓜皮",
        "py": "guāpí",
        "vi": "vỏ dưa"
      }
    ],
    "example": {
      "zh": "吃香蕉前要先剥皮。",
      "py": "Chī xiāngjiāo qián yào xiān bōpí.",
      "vi": "Trước khi ăn chuối phải bóc vỏ trước."
    }
  },
  {
    "id": 503,
    "hanzi": "金",
    "pinyin": "jīn",
    "pinyinPlain": "jin",
    "tone": 1,
    "meaning": "vàng, kim loại",
    "hanViet": "Kim",
    "group": 15,
    "hsk": 3,
    "topic": "colors",
    "strokes": 8,
    "words": [
      {
        "zh": "金色",
        "py": "jīnsè",
        "vi": "màu vàng kim"
      },
      {
        "zh": "金鱼",
        "py": "jīnyú",
        "vi": "cá vàng"
      }
    ],
    "example": {
      "zh": "秋天的田野一片金黄。",
      "py": "Qiūtiān de tiányě yípiàn jīnhuáng.",
      "vi": "Cánh đồng mùa thu một màu vàng rực."
    }
  },
  {
    "id": 504,
    "hanzi": "木",
    "pinyin": "mù",
    "pinyinPlain": "mu",
    "tone": 4,
    "meaning": "gỗ, cây",
    "hanViet": "Mộc",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 4,
    "words": [
      {
        "zh": "木头",
        "py": "mùtou",
        "vi": "khúc gỗ"
      },
      {
        "zh": "树木",
        "py": "shùmù",
        "vi": "cây cối"
      }
    ],
    "example": {
      "zh": "这张木桌非常结实。",
      "py": "Zhè zhāng mùzhuō fēicháng jiēshi.",
      "vi": "Chiếc bàn gỗ này rất chắc chắn."
    }
  },
  {
    "id": 505,
    "hanzi": "林",
    "pinyin": "lín",
    "pinyinPlain": "lin",
    "tone": 2,
    "meaning": "rừng, lùm cây",
    "hanViet": "Lâm",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 8,
    "words": [
      {
        "zh": "树林",
        "py": "shùlín",
        "vi": "rừng cây"
      },
      {
        "zh": "竹林",
        "py": "zhúlín",
        "vi": "rừng trúc"
      }
    ],
    "example": {
      "zh": "两棵木在一起就是林。",
      "py": "Liǎng kē mù zài yìqǐ jiùshì lín.",
      "vi": "Hai chữ Mộc ghép lại với nhau chính là chữ Lâm (rừng)."
    }
  },
  {
    "id": 506,
    "hanzi": "森",
    "pinyin": "sēn",
    "pinyinPlain": "sen",
    "tone": 1,
    "meaning": "rừng rậm",
    "hanViet": "Sâm",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 12,
    "words": [
      {
        "zh": "森林",
        "py": "sēnlín",
        "vi": "rừng rậm"
      }
    ],
    "example": {
      "zh": "森林里住着许多小动物。",
      "py": "Sēnlín lǐ zhùzhe xǔduō xiǎo dòngwù.",
      "vi": "Trong rừng rậm có rất nhiều động vật nhỏ sinh sống."
    }
  },
  {
    "id": 507,
    "hanzi": "竹",
    "pinyin": "zhú",
    "pinyinPlain": "zhu",
    "tone": 2,
    "meaning": "tre, trúc",
    "hanViet": "Trúc",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 6,
    "words": [
      {
        "zh": "竹子",
        "py": "zhúzi",
        "vi": "cây tre, trúc"
      },
      {
        "zh": "竹笋",
        "py": "zhúsǔn",
        "vi": "măng tre"
      }
    ],
    "example": {
      "zh": "大熊猫最爱吃嫩竹子。",
      "py": "Dàxióngmāo zuì ài chī nèn zhúzi.",
      "vi": "Gấu trúc lớn thích nhất ăn măng trúc non."
    }
  },
  {
    "id": 508,
    "hanzi": "松",
    "pinyin": "sōng",
    "pinyinPlain": "song",
    "tone": 1,
    "meaning": "cây thông, thả lỏng",
    "hanViet": "Tùng",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 8,
    "words": [
      {
        "zh": "松树",
        "py": "sōngshù",
        "vi": "cây thông"
      },
      {
        "zh": "轻松",
        "py": "qīngsōng",
        "vi": "thoải mái"
      }
    ],
    "example": {
      "zh": "松树在冬天也是绿色的。",
      "py": "Sōngshù zài dōngtiān yě shì lǜsè de.",
      "vi": "Cây thông vào mùa đông vẫn giữ màu xanh."
    }
  },
  {
    "id": 509,
    "hanzi": "梅",
    "pinyin": "méi",
    "pinyinPlain": "mei",
    "tone": 2,
    "meaning": "hoa mai, mận",
    "hanViet": "Mai",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 11,
    "words": [
      {
        "zh": "梅花",
        "py": "méihuā",
        "vi": "hoa mai"
      },
      {
        "zh": "乌梅",
        "py": "wūméi",
        "vi": "ô mai"
      }
    ],
    "example": {
      "zh": "梅花在寒冷的冬天开放。",
      "py": "Méihuā zài hánlěng de dōngtiān kāifàng.",
      "vi": "Hoa mai nở rộ giữa mùa đông giá lạnh."
    }
  },
  {
    "id": 510,
    "hanzi": "兰",
    "pinyin": "lán",
    "pinyinPlain": "lan",
    "tone": 2,
    "meaning": "hoa lan",
    "hanViet": "Lan",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 5,
    "words": [
      {
        "zh": "兰花",
        "py": "lánhuā",
        "vi": "hoa lan"
      },
      {
        "zh": "玉兰",
        "py": "yùlán",
        "vi": "hoa mộc lan"
      }
    ],
    "example": {
      "zh": "阳台上的兰花香味很淡雅。",
      "py": "Yángtái shàng de lánhuā xiāngwèi hěn dànyǎ.",
      "vi": "Hoa lan trên ban công có hương thơm rất thanh tao."
    }
  },
  {
    "id": 511,
    "hanzi": "菊",
    "pinyin": "jú",
    "pinyinPlain": "ju",
    "tone": 2,
    "meaning": "hoa cúc",
    "hanViet": "Cúc",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 11,
    "words": [
      {
        "zh": "菊花",
        "py": "júhuā",
        "vi": "hoa cúc"
      },
      {
        "zh": "菊花茶",
        "py": "júhuāchá",
        "vi": "trà hoa cúc"
      }
    ],
    "example": {
      "zh": "秋天喝一杯菊花茶很舒服。",
      "py": "Qiūtiān hē yì bēi júhuāchá hěn shūfu.",
      "vi": "Mùa thu uống một tách trà hoa cúc rất dễ chịu."
    }
  },
  {
    "id": 512,
    "hanzi": "荷",
    "pinyin": "hé",
    "pinyinPlain": "he",
    "tone": 2,
    "meaning": "hoa sen",
    "hanViet": "Hà",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 10,
    "words": [
      {
        "zh": "荷花",
        "py": "héhuā",
        "vi": "hoa sen"
      },
      {
        "zh": "荷叶",
        "py": "héyè",
        "vi": "lá sen"
      }
    ],
    "example": {
      "zh": "夏天池塘里开满了荷花。",
      "py": "Xiàtiān chítáng lǐ kāimǎn le héhuā.",
      "vi": "Mùa hè trong ao nở đầy hoa sen."
    }
  },
  {
    "id": 513,
    "hanzi": "晨",
    "pinyin": "chén",
    "pinyinPlain": "chen",
    "tone": 2,
    "meaning": "buổi sáng sớm",
    "hanViet": "Thần",
    "group": 15,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 11,
    "words": [
      {
        "zh": "早晨",
        "py": "zǎochén",
        "vi": "buổi sáng sớm"
      },
      {
        "zh": "清晨",
        "py": "qīngchén",
        "vi": "sáng tinh mơ"
      }
    ],
    "example": {
      "zh": "清晨的空气格外清新。",
      "py": "Qīngchén de kōngqì géwài qīngxīn.",
      "vi": "Không khí sáng tinh mơ vô cùng trong lành."
    }
  },
  {
    "id": 514,
    "hanzi": "昏",
    "pinyin": "hūn",
    "pinyinPlain": "hun",
    "tone": 1,
    "meaning": "hoàng hôn, tối",
    "hanViet": "Hôn",
    "group": 15,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 8,
    "words": [
      {
        "zh": "黄昏",
        "py": "huánghūn",
        "vi": "hoàng hôn"
      },
      {
        "zh": "头昏",
        "py": "tóuhūn",
        "vi": "chóng mặt"
      }
    ],
    "example": {
      "zh": "黄昏时的海边美极了。",
      "py": "Huánghūn shí de hǎibiān měi jí le.",
      "vi": "Bờ biển lúc hoàng hôn đẹp tuyệt vời."
    }
  },
  {
    "id": 515,
    "hanzi": "旦",
    "pinyin": "dàn",
    "pinyinPlain": "dan",
    "tone": 4,
    "meaning": "bình minh, sáng sớm",
    "hanViet": "Đán",
    "group": 15,
    "hsk": 3,
    "topic": "numbers",
    "strokes": 5,
    "words": [
      {
        "zh": "元旦",
        "py": "Yuándàn",
        "vi": "Tết Dương lịch"
      },
      {
        "zh": "一旦",
        "py": "yídàn",
        "vi": "một khi"
      }
    ],
    "example": {
      "zh": "一月一日是元旦节。",
      "py": "Yīyuè yīrì shì Yuándànjié.",
      "vi": "Ngày 1 tháng 1 là Tết Dương lịch."
    }
  },
  {
    "id": 516,
    "hanzi": "零",
    "pinyin": "líng",
    "pinyinPlain": "ling",
    "tone": 2,
    "meaning": "số 0",
    "hanViet": "Linh",
    "group": 15,
    "hsk": 1,
    "topic": "numbers",
    "strokes": 13,
    "words": [
      {
        "zh": "零下",
        "py": "língxià",
        "vi": "âm (nhiệt độ)"
      },
      {
        "zh": "零食",
        "py": "língshí",
        "vi": "đồ ăn vặt"
      }
    ],
    "example": {
      "zh": "今天气温降到了零度。",
      "py": "Jīntiān qìwēn jiàngdào le líng dù.",
      "vi": "Nhiệt độ hôm nay giảm xuống 0 độ."
    }
  },
  {
    "id": 517,
    "hanzi": "双",
    "pinyin": "shuāng",
    "pinyinPlain": "shuang",
    "tone": 1,
    "meaning": "đôi, cặp",
    "hanViet": "Song",
    "group": 15,
    "hsk": 2,
    "topic": "grammar",
    "strokes": 4,
    "words": [
      {
        "zh": "一双鞋",
        "py": "yì shuāng xié",
        "vi": "một đôi giày"
      },
      {
        "zh": "双手",
        "py": "shuāngshǒu",
        "vi": "đôi bàn tay"
      }
    ],
    "example": {
      "zh": "我买了一双白色的运动鞋。",
      "py": "Wǒ mǎi le yì shuāng báisè de yùndòngxié.",
      "vi": "Tôi mua một đôi giày thể thao màu trắng."
    }
  },
  {
    "id": 518,
    "hanzi": "校",
    "pinyin": "xiào",
    "pinyinPlain": "xiao",
    "tone": 4,
    "meaning": "trường học",
    "hanViet": "Hiệu",
    "group": 15,
    "hsk": 1,
    "topic": "places",
    "strokes": 10,
    "words": [
      {
        "zh": "学校",
        "py": "xuéxiào",
        "vi": "trường học"
      },
      {
        "zh": "校园",
        "py": "xiàoyuán",
        "vi": "khuôn viên trường"
      }
    ],
    "example": {
      "zh": "我们的学校又大又漂亮。",
      "py": "Wǒmen de xuéxiào yòu dà yòu piàoliang.",
      "vi": "Trường học của chúng tôi vừa rộng vừa đẹp."
    }
  },
  {
    "id": 519,
    "hanzi": "园",
    "pinyin": "yuán",
    "pinyinPlain": "yuan",
    "tone": 2,
    "meaning": "vườn",
    "hanViet": "Viên",
    "group": 15,
    "hsk": 1,
    "topic": "places",
    "strokes": 7,
    "words": [
      {
        "zh": "公园",
        "py": "gōngyuán",
        "vi": "công viên"
      },
      {
        "zh": "动物园",
        "py": "dòngwùyuán",
        "vi": "sở thú"
      }
    ],
    "example": {
      "zh": "星期天爸爸带我去动物园。",
      "py": "Xīngqītiān bàba dài wǒ qù dòngwùyuán.",
      "vi": "Chủ nhật bố đưa tôi đi sở thú."
    }
  },
  {
    "id": 520,
    "hanzi": "田",
    "pinyin": "tián",
    "pinyinPlain": "tian",
    "tone": 2,
    "meaning": "ruộng",
    "hanViet": "Điền",
    "group": 15,
    "hsk": 3,
    "topic": "nature",
    "strokes": 5,
    "words": [
      {
        "zh": "田野",
        "py": "tiányě",
        "vi": "cánh đồng"
      },
      {
        "zh": "稻田",
        "py": "dàotián",
        "vi": "ruộng lúa"
      }
    ],
    "example": {
      "zh": "夏天绿油油的稻田真好看。",
      "py": "Xiàtiān lǜyóuyóu de dàotián zhēn hǎokàn.",
      "vi": "Mùa hè cánh đồng lúa xanh mướt thật đẹp mắt."
    }
  },
  {
    "id": 521,
    "hanzi": "衣",
    "pinyin": "yī",
    "pinyinPlain": "yi",
    "tone": 1,
    "meaning": "áo",
    "hanViet": "Y",
    "group": 15,
    "hsk": 1,
    "topic": "home",
    "strokes": 6,
    "words": [
      {
        "zh": "衣服",
        "py": "yīfu",
        "vi": "quần áo"
      },
      {
        "zh": "大衣",
        "py": "dàyī",
        "vi": "áo khoác dài"
      }
    ],
    "example": {
      "zh": "这件新衣服是你买的吗？",
      "py": "Zhè jiàn xīn yīfu shì nǐ mǎi de ma?",
      "vi": "Chiếc áo mới này là bạn mua à?"
    }
  },
  {
    "id": 522,
    "hanzi": "裤",
    "pinyin": "kù",
    "pinyinPlain": "ku",
    "tone": 4,
    "meaning": "quần",
    "hanViet": "Khố",
    "group": 15,
    "hsk": 2,
    "topic": "home",
    "strokes": 12,
    "words": [
      {
        "zh": "裤子",
        "py": "kùzi",
        "vi": "cái quần"
      },
      {
        "zh": "牛仔裤",
        "py": "niúzǎikù",
        "vi": "quần jean"
      }
    ],
    "example": {
      "zh": "这条裤子长短正合适。",
      "py": "Zhè tiáo kùzi chángduǎn zhèng héshì.",
      "vi": "Chiếc quần này dài ngắn vừa vặn."
    }
  },
  {
    "id": 523,
    "hanzi": "鞋",
    "pinyin": "xié",
    "pinyinPlain": "xie",
    "tone": 2,
    "meaning": "giày",
    "hanViet": "Hài",
    "group": 15,
    "hsk": 2,
    "topic": "home",
    "strokes": 15,
    "words": [
      {
        "zh": "鞋子",
        "py": "xiézi",
        "vi": "đôi giày"
      },
      {
        "zh": "运动鞋",
        "py": "yùndòngxié",
        "vi": "giày thể thao"
      }
    ],
    "example": {
      "zh": "跑步要穿舒服的运动鞋。",
      "py": "Pǎobù yào chuān shūfu de yùndòngxié.",
      "vi": "Chạy bộ nên đi giày thể thao thoải mái."
    }
  },
  {
    "id": 524,
    "hanzi": "帽",
    "pinyin": "mào",
    "pinyinPlain": "mao",
    "tone": 4,
    "meaning": "mũ",
    "hanViet": "Mạo",
    "group": 15,
    "hsk": 2,
    "topic": "home",
    "strokes": 12,
    "words": [
      {
        "zh": "帽子",
        "py": "màozi",
        "vi": "cái mũ"
      },
      {
        "zh": "草帽",
        "py": "cǎomào",
        "vi": "mũ rơm"
      }
    ],
    "example": {
      "zh": "太阳很大，戴上帽子吧。",
      "py": "Tàiyáng hěn dà, dàishàng màozi ba.",
      "vi": "Trời nắng gắt lắm, đội mũ vào nhé."
    }
  },
  {
    "id": 525,
    "hanzi": "澡",
    "pinyin": "zǎo",
    "pinyinPlain": "zao",
    "tone": 3,
    "meaning": "tắm",
    "hanViet": "Tảo",
    "group": 15,
    "hsk": 2,
    "topic": "verbs",
    "strokes": 16,
    "words": [
      {
        "zh": "洗澡",
        "py": "xǐzǎo",
        "vi": "tắm rửa"
      }
    ],
    "example": {
      "zh": "运动完出了一身汗，去洗个澡吧。",
      "py": "Yùndòng wán chū le yì shēn hàn, qù xǐ gè zǎo ba.",
      "vi": "Tập thể dục xong ra đầy mồ hôi, đi tắm một cái nhé."
    }
  }
];
