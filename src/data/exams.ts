export interface ExamQuestion {
  section: 'listening' | 'reading' | 'writing';
  type: 'mcq' | 'tf' | 'order';
  prompt: string;
  sentence?: string;
  audioText?: string;
  audioPinyin?: string;
  options?: string[];
  tokens?: string[];
  answer: string;
  explanation: string;
}

export interface HskMockExam {
  id: string;
  level: 1 | 2 | 3;
  number: number;
  title: string;
  maxScore: number;
  passScore: number;
  durationMin: number;
  questions: ExamQuestion[];
}

export const HSK_MOCK_EXAMS: HskMockExam[] = [
  {
    "id": "hsk1-exam-1",
    "level": 1,
    "number": 1,
    "title": "Đề 01 — Giao tiếp & Giới thiệu cơ bản",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 15,
    "questions": [
      {
        "section": "listening",
        "type": "tf",
        "audioText": "我叫王明，我是学生。",
        "audioPinyin": "Wǒ jiào Wáng Míng, wǒ shì xuésheng.",
        "prompt": "Câu vừa nghe nói Vương Minh là giáo viên — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "Câu nói: '我是学生' (Tôi là học sinh), không phải giáo viên."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "桌子上有一杯热茶和两本书。",
        "audioPinyin": "Zhuōzi shàng yǒu yì bēi rè chá hé liǎng běn shū.",
        "prompt": "Trên bàn có gì?",
        "options": [
          "一杯茶和两本书",
          "两杯茶和一本书",
          "三个苹果",
          "一只小猫"
        ],
        "answer": "一杯茶和两本书",
        "explanation": "Đoạn nghe: 'Một tách trà nóng và hai quyển sách'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "今天是五月十日，星期三。",
        "audioPinyin": "Jīntiān shì wǔyuè shírì, xīngqīsān.",
        "prompt": "Hôm nay là ngày mấy?",
        "options": [
          "Ngày 5 tháng 10",
          "Ngày 10 tháng 5",
          "Ngày 3 tháng 5",
          "Ngày 15 tháng 3"
        ],
        "answer": "Ngày 10 tháng 5",
        "explanation": "'五月十日' = ngày 10 tháng 5 (tiếng Trung nói tháng trước ngày sau)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "现在八点半，我们去学校吧。",
        "audioPinyin": "Xiànzài bā diǎn bàn, wǒmen qù xuéxiào ba.",
        "prompt": "Bây giờ là mấy giờ?",
        "options": [
          "8:00",
          "8:15",
          "8:30",
          "9:30"
        ],
        "answer": "8:30",
        "explanation": "'八点半' = 8 giờ rưỡi (8:30)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "一点儿",
        "audioPinyin": "yìdiǎnr",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "认 (nhận)",
          "间 (gian)",
          "年 (năm)",
          "点 (điểm)"
        ],
        "answer": "点 (điểm)",
        "explanation": "Từ đọc là 「一点儿」 (yìdiǎnr — một chút), chứa chữ 点 (diǎn — điểm, chấm, giờ)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "可以",
        "audioPinyin": "kěyǐ",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "可 (có thể)",
          "牛 (bò)",
          "写 (viết)",
          "后 (phía sau)"
        ],
        "answer": "可 (có thể)",
        "explanation": "Từ đọc là 「可以」 (kěyǐ — có thể), chứa chữ 可 (kě — có thể, được)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "什么",
        "audioPinyin": "shénme",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "好 (tốt)",
          "么 (hậu tố / trợ từ)",
          "雪 (tuyết)",
          "三 (ba)"
        ],
        "answer": "么 (hậu tố / trợ từ)",
        "explanation": "Từ đọc là 「什么」 (shénme — cái gì), chứa chữ 么 (me — hậu tố / trợ từ)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "都是",
        "audioPinyin": "dōu shì",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "们 (hậu tố số nhiều)",
          "都 (đều)",
          "子 (hậu tố)",
          "十 (mười)"
        ],
        "answer": "都 (đều)",
        "explanation": "Từ đọc là 「都是」 (dōu shì — đều là), chứa chữ 都 (dōu — đều)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我 ___ 越南学生。",
        "prompt": "Chọn từ đúng điền vào chỗ trống:",
        "options": [
          "是",
          "在",
          "去",
          "喝"
        ],
        "answer": "是",
        "explanation": "Nối chủ ngữ 我 với danh từ 越南学生 dùng 是."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "你叫 ___ 名字？",
        "prompt": "Chọn đại từ nghi vấn đúng:",
        "options": [
          "什么",
          "谁",
          "哪儿",
          "几"
        ],
        "answer": "什么",
        "explanation": "'什么名字' = tên là gì."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "桌子上 ___ 三个红苹果。",
        "prompt": "Chọn động từ chỉ sự tồn tại:",
        "options": [
          "有",
          "是",
          "叫",
          "会"
        ],
        "answer": "有",
        "explanation": "Câu tồn tại: Địa điểm + 有 + Sự vật."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "今天天气 ___ 冷，多穿衣服吧！",
        "prompt": "Chọn phó từ mức độ:",
        "options": [
          "很",
          "吗",
          "呢",
          "的"
        ],
        "answer": "很",
        "explanation": "Trước tính từ vị ngữ 冷 dùng phó từ 很."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「八」 (bā) trong từ 「八点」 có nghĩa là gì?",
        "options": [
          "muốn, cần",
          "tám",
          "bàn",
          "kia, đó"
        ],
        "answer": "tám",
        "explanation": "八 (bā, âm Hán Việt: Bát) nghĩa là 'tám'. Ví dụ: 我们八点开始上课。 (Chúng tôi bắt đầu vào học lúc 8 giờ.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「面」 (miàn) trong từ 「前面」 có nghĩa là gì?",
        "options": [
          "tháng, mặt trăng",
          "gạo, mét",
          "to, lớn",
          "bề mặt, phía"
        ],
        "answer": "bề mặt, phía",
        "explanation": "面 (miàn, âm Hán Việt: Diện) nghĩa là 'bề mặt, phía'. Ví dụ: 学校前面有一条河。 (Phía trước trường có một con sông.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「妈」 (mā) trong từ 「妈妈」 có nghĩa là gì?",
        "options": [
          "mười",
          "nhận, nhận biết",
          "tối, muộn",
          "mẹ"
        ],
        "answer": "mẹ",
        "explanation": "妈 (mā, âm Hán Việt: Ma) nghĩa là 'mẹ'. Ví dụ: 妈妈做的饭最好吃。 (Cơm mẹ nấu là ngon nhất.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「工」 (gōng) trong từ 「工作」 có nghĩa là gì?",
        "options": [
          "núi",
          "công việc",
          "có thể, được",
          "chờ, thời gian"
        ],
        "answer": "công việc",
        "explanation": "工 (gōng, âm Hán Việt: Công) nghĩa là 'công việc'. Ví dụ: 你的工作忙吗？ (Công việc của bạn có bận không?)."
      }
    ]
  },
  {
    "id": "hsk1-exam-2",
    "level": 1,
    "number": 2,
    "title": "Đề 02 — Gia đình, Nghề nghiệp & Mua sắm",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 15,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我妈妈在医院工作，她是医生。",
        "audioPinyin": "Wǒ māma zài yīyuàn gōngzuò, tā shì yīshēng.",
        "prompt": "Mẹ làm việc ở đâu?",
        "options": [
          "学校 (Trường học)",
          "医院 (Bệnh viện)",
          "商店 (Cửa hàng)",
          "公园 (Công viên)"
        ],
        "answer": "医院 (Bệnh viện)",
        "explanation": "'在医院工作' = làm việc ở bệnh viện."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "这只白色的小猫很可爱。",
        "audioPinyin": "Zhè zhī báisè de xiǎomāo hěn kě'ài.",
        "prompt": "Con vật được nhắc tới là chó màu trắng — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "Trong câu nói là '白色的小猫' (mèo nhỏ màu trắng)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我每天早上喝一杯牛奶，吃一个鸡蛋。",
        "audioPinyin": "Wǒ měitiān zǎoshang hē yì bēi niúnǎi, chī yí gè jīdàn.",
        "prompt": "Mỗi sáng nhân vật ăn uống gì?",
        "options": [
          "米饭和青菜",
          "牛奶和鸡蛋",
          "热茶和苹果",
          "西瓜和糖"
        ],
        "answer": "牛奶和鸡蛋",
        "explanation": "'喝一杯牛奶，吃一个鸡蛋' = uống sữa và ăn trứng gà."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "请问，这个杯子多少钱？——二十块钱。",
        "audioPinyin": "Qǐngwèn, zhège bēizi duōshao qián? Èrshí kuài qián.",
        "prompt": "Cái cốc giá bao nhiêu tiền?",
        "options": [
          "12 tệ",
          "20 tệ",
          "25 tệ",
          "200 tệ"
        ],
        "answer": "20 tệ",
        "explanation": "'二十块钱' = 20 tệ."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "看到",
        "audioPinyin": "kàndào",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "到 (đến)",
          "觉 (cảm thấy / jiào: ngủ)",
          "没 (không)",
          "也 (cũng)"
        ],
        "answer": "到 (đến)",
        "explanation": "Từ đọc là 「看到」 (kàndào — nhìn thấy), chứa chữ 到 (dào — đến, tới)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "学习",
        "audioPinyin": "xuéxí",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "习 (học)",
          "叫 (gọi)",
          "书 (sách)",
          "中 (giữa)"
        ],
        "answer": "习 (học)",
        "explanation": "Từ đọc là 「学习」 (xuéxí — học tập), chứa chữ 习 (xí — học, luyện tập)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "说话",
        "audioPinyin": "shuōhuà",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "要 (muốn)",
          "孩 (trẻ nhỏ)",
          "说 (nói)",
          "老 (già)"
        ],
        "answer": "说 (nói)",
        "explanation": "Từ đọc là 「说话」 (shuōhuà — nói chuyện), chứa chữ 说 (shuō — nói)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "很冷",
        "audioPinyin": "hěn lěng",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "吧 (nhé (trợ từ))",
          "病 (bệnh)",
          "冷 (lạnh)",
          "先 (trước tiên)"
        ],
        "answer": "冷 (lạnh)",
        "explanation": "Từ đọc là 「很冷」 (hěn lěng — rất lạnh), chứa chữ 冷 (lěng — lạnh)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我 ___ 家里看中文书。",
        "prompt": "Điền giới từ chỉ địa điểm hành động:",
        "options": [
          "在",
          "有",
          "是",
          "去"
        ],
        "answer": "在",
        "explanation": "Cụm 在 + Địa điểm đứng trước động từ 看书."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他 ___ 吃过北京烤鸭。",
        "prompt": "Chọn từ phủ định đúng cho quá khứ:",
        "options": [
          "没",
          "不",
          "别",
          "无"
        ],
        "answer": "没",
        "explanation": "Phủ định của V + 过 luôn dùng 没."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "书店里有很多 ___ 书。",
        "prompt": "Chọn lượng từ đúng cho sách:",
        "options": [
          "本",
          "只",
          "条",
          "张"
        ],
        "answer": "本",
        "explanation": "Lượng từ của sách (书) là 本."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我很好，你 ___ ？",
        "prompt": "Điền trợ từ hỏi ngược lại:",
        "options": [
          "呢",
          "吗",
          "吧",
          "了"
        ],
        "answer": "呢",
        "explanation": "'你呢？' = Còn bạn thì sao?"
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「唱」 (chàng) trong từ 「唱歌」 có nghĩa là gì?",
        "options": [
          "hát",
          "công việc",
          "chờ, thời gian",
          "ghế"
        ],
        "answer": "hát",
        "explanation": "唱 (chàng, âm Hán Việt: Xướng) nghĩa là 'hát'. Ví dụ: 她唱中文歌唱得真好听。 (Cô ấy hát nhạc Hoa hay thật đấy.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「早」 (zǎo) trong từ 「早上」 có nghĩa là gì?",
        "options": [
          "một nửa",
          "sớm",
          "hậu tố / trợ từ",
          "ai"
        ],
        "answer": "sớm",
        "explanation": "早 (zǎo, âm Hán Việt: Tảo) nghĩa là 'sớm'. Ví dụ: 你今天起得真早！ (Hôm nay bạn dậy thật sớm!)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「难」 (nán) trong từ 「难过」 có nghĩa là gì?",
        "options": [
          "bò",
          "tối, muộn",
          "đi, đi bộ",
          "khó"
        ],
        "answer": "khó",
        "explanation": "难 (nán, âm Hán Việt: Nan) nghĩa là 'khó'. Ví dụ: 这道题一点儿也不难。 (Câu hỏi này chẳng khó chút nào.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「边」 (biān) trong từ 「左边」 có nghĩa là gì?",
        "options": [
          "khó",
          "hai (số lượng)",
          "già, lớn tuổi",
          "bên, phía"
        ],
        "answer": "bên, phía",
        "explanation": "边 (biān, âm Hán Việt: Biên) nghĩa là 'bên, phía'. Ví dụ: 右边是我的学校。 (Bên phải là trường học của tôi.)."
      }
    ]
  },
  {
    "id": "hsk1-exam-3",
    "level": 1,
    "number": 3,
    "title": "Đề 03 — Thời gian, Ẩm thực & Lịch sinh hoạt",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 15,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "天气太热了，我想吃冰西瓜。",
        "audioPinyin": "Tiānqì tài rè le, wǒ xiǎng chī bīng xīguā.",
        "prompt": "Nhân vật muốn ăn gì?",
        "options": [
          "热汤 (Canh nóng)",
          "冰西瓜 (Dưa hấu mát)",
          "鸡蛋 (Trứng gà)",
          "米饭 (Cơm)"
        ],
        "answer": "冰西瓜 (Dưa hấu mát)",
        "explanation": "'我想吃冰西瓜' = Tôi muốn ăn dưa hấu mát."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "我爸爸喜欢喝中国绿茶。",
        "audioPinyin": "Wǒ bàba xǐhuan hē Zhōngguó lǜchá.",
        "prompt": "Bố thích uống cà phê — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "Bố thích uống trà xanh Trung Quốc (喝中国绿茶)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "明天上午九点，我和朋友去公园玩。",
        "audioPinyin": "Míngtiān shàngwǔ jiǔ diǎn, wǒ hé péngyou qù gōngyuán wán.",
        "prompt": "9 giờ sáng mai họ đi đâu?",
        "options": [
          "去学校",
          "去医院",
          "去公园",
          "去车站"
        ],
        "answer": "去公园",
        "explanation": "'去公园玩' = đi công viên chơi."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "小狗在椅子下面睡觉。",
        "audioPinyin": "Xiǎogǒu zài yǐzi xiàmiàn shuìjiào.",
        "prompt": "Con chó nhỏ đang ở đâu?",
        "options": [
          "Trên bàn (桌子上)",
          "Dưới ghế (椅子下面)",
          "Trên giường (床上)",
          "Ngoài cửa (门外)"
        ],
        "answer": "Dưới ghế (椅子下面)",
        "explanation": "'在椅子下面' = ở dưới ghế."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "一本书",
        "audioPinyin": "yì běn shū",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "白 (trắng)",
          "本 (quyển (lượng từ))",
          "点 (điểm)",
          "认 (nhận)"
        ],
        "answer": "本 (quyển (lượng từ))",
        "explanation": "Từ đọc là 「一本书」 (yì běn shū — một quyển sách), chứa chữ 本 (běn — quyển (lượng từ))."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "身体",
        "audioPinyin": "shēntǐ",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "身 (thân)",
          "写 (viết)",
          "开 (mở)",
          "字 (chữ)"
        ],
        "answer": "身 (thân)",
        "explanation": "Từ đọc là 「身体」 (shēntǐ — cơ thể, sức khỏe), chứa chữ 身 (shēn — thân, cơ thể)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "中文",
        "audioPinyin": "Zhōngwén",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "点 (điểm)",
          "起 (dậy)",
          "文 (chữ viết)",
          "水 (nước)"
        ],
        "answer": "文 (chữ viết)",
        "explanation": "Từ đọc là 「中文」 (Zhōngwén — tiếng Trung), chứa chữ 文 (wén — chữ viết, văn)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "里面",
        "audioPinyin": "lǐmiàn",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "人 (người)",
          "园 (vườn)",
          "里 (bên trong)",
          "爱 (yêu)"
        ],
        "answer": "里 (bên trong)",
        "explanation": "Từ đọc là 「里面」 (lǐmiàn — bên trong), chứa chữ 里 (lǐ — bên trong)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这只小猫 ___ 可爱了！",
        "prompt": "Hoàn thành câu cảm thán:",
        "options": [
          "太",
          "很",
          "吗",
          "不"
        ],
        "answer": "太",
        "explanation": "Cấu trúc cảm thán chuẩn: 太 + Tính từ + 了!"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "现在是下午 ___ 点半。",
        "prompt": "Cách nói đúng cho 2 giờ rưỡi:",
        "options": [
          "两",
          "二",
          "双",
          "半"
        ],
        "answer": "两",
        "explanation": "Khi nói '2 giờ' luôn dùng 两点, không nói 二点."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我们一起去吃午饭 ___ ！",
        "prompt": "Điền trợ từ rủ rê thân mật:",
        "options": [
          "吧",
          "吗",
          "的",
          "了"
        ],
        "answer": "吧",
        "explanation": "Cuối câu đề nghị/rủ rê dùng 吧."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "她 ___ 说汉语，也会写汉字。",
        "prompt": "Chọn động từ năng nguyện chỉ kỹ năng học được:",
        "options": [
          "会",
          "是",
          "在",
          "有"
        ],
        "answer": "会",
        "explanation": "Kỹ năng học được dùng 会 (biết)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「她」 (tā) trong từ 「她们」 có nghĩa là gì?",
        "options": [
          "có thể, được",
          "phải không, à",
          "cô ấy",
          "gọi, kêu"
        ],
        "answer": "cô ấy",
        "explanation": "她 (tā, âm Hán Việt: Tha) nghĩa là 'cô ấy'. Ví dụ: 她是我姐姐。 (Cô ấy là chị gái tôi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「怎」 (zěn) trong từ 「怎么」 có nghĩa là gì?",
        "options": [
          "tuyết",
          "nữ, phụ nữ",
          "bạn, cậu",
          "thế nào"
        ],
        "answer": "thế nào",
        "explanation": "怎 (zěn, âm Hán Việt: Chẩm) nghĩa là 'thế nào'. Ví dụ: 这个字怎么写？ (Chữ này viết như thế nào?)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「话」 (huà) trong từ 「说话」 có nghĩa là gì?",
        "options": [
          "đất, mặt đất",
          "chữ",
          "cho, đưa cho",
          "lời nói"
        ],
        "answer": "lời nói",
        "explanation": "话 (huà, âm Hán Việt: Thoại) nghĩa là 'lời nói'. Ví dụ: 请给我打个电话。 (Hãy gọi điện thoại cho tôi nhé.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「慢」 (màn) trong từ 「慢慢」 có nghĩa là gì?",
        "options": [
          "áo",
          "khí",
          "chậm",
          "cảm thấy / jiào: ngủ"
        ],
        "answer": "chậm",
        "explanation": "慢 (màn, âm Hán Việt: Mạn) nghĩa là 'chậm'. Ví dụ: 请说慢一点，我没听清楚。 (Làm ơn nói chậm một chút, tôi nghe chưa rõ.)."
      }
    ]
  },
  {
    "id": "hsk1-exam-4",
    "level": 1,
    "number": 4,
    "title": "Đề 04 — Vị trí, Thời tiết & Hoạt động hằng ngày",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 15,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我家有五口人，爷爷奶奶和我们住在一起。",
        "audioPinyin": "Wǒ jiā yǒu wǔ kǒu rén, yéye nǎinai hé wǒmen zhù zài yìqǐ.",
        "prompt": "Nhà nhân vật có mấy người?",
        "options": [
          "3 người",
          "4 người",
          "5 người",
          "6 người"
        ],
        "answer": "5 người",
        "explanation": "'我家有五口人' = Nhà tôi có 5 người."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "今天下雨了，外面很冷。",
        "audioPinyin": "Jīntiān xià yǔ le, wàimiàn hěn lěng.",
        "prompt": "Hôm nay trời nắng và nóng — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "Hôm nay trời mưa và lạnh ('下雨了，外面很冷')."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我会说一点儿汉语，也会写汉字。",
        "audioPinyin": "Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě Hànzì.",
        "prompt": "Nhân vật biết làm gì?",
        "options": [
          "Chỉ biết nghe",
          "Biết nói tiếng Hán và viết chữ Hán",
          "Biết lái máy bay",
          "Chỉ biết hát"
        ],
        "answer": "Biết nói tiếng Hán và viết chữ Hán",
        "explanation": "'会说一点儿汉语，也会写汉字'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "下午五点半我回家做晚饭。",
        "audioPinyin": "Xiàwǔ wǔ diǎn bàn wǒ huíjiā zuò wǎnfàn.",
        "prompt": "5 giờ rưỡi chiều nhân vật làm gì?",
        "options": [
          "Đi học",
          "Về nhà nấu bữa tối",
          "Đi ngủ",
          "Đá bóng"
        ],
        "answer": "Về nhà nấu bữa tối",
        "explanation": "'回家做晚饭' = về nhà nấu cơm tối."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "出来",
        "audioPinyin": "chūlái",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "认 (nhận)",
          "出 (ra)",
          "块 (miếng (lượng từ))",
          "话 (lời nói)"
        ],
        "answer": "出 (ra)",
        "explanation": "Từ đọc là 「出来」 (chūlái — đi ra), chứa chữ 出 (chū — ra, đi ra)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "生日",
        "audioPinyin": "shēngrì",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "也 (cũng)",
          "日 (ngày)",
          "西 (phía tây)",
          "猫 (mèo)"
        ],
        "answer": "日 (ngày)",
        "explanation": "Từ đọc là 「生日」 (shēngrì — sinh nhật), chứa chữ 日 (rì — ngày, mặt trời)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "同学",
        "audioPinyin": "tóngxué",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "同 (cùng)",
          "一 (một)",
          "开 (mở)",
          "小 (nhỏ)"
        ],
        "answer": "同 (cùng)",
        "explanation": "Từ đọc là 「同学」 (tóngxué — bạn học), chứa chữ 同 (tóng — cùng, giống)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "开会",
        "audioPinyin": "kāihuì",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "读 (đọc)",
          "会 (biết)",
          "看 (nhìn)",
          "呢 (trợ từ)"
        ],
        "answer": "会 (biết)",
        "explanation": "Từ đọc là 「开会」 (kāihuì — họp), chứa chữ 会 (huì — biết, sẽ)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这是我 ___ 老师。",
        "prompt": "Điền trợ từ sở hữu:",
        "options": [
          "的",
          "得",
          "地",
          "了"
        ],
        "answer": "的",
        "explanation": "Sở hữu đứng trước danh từ dùng 的 (我的老师)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "包里 ___ 手机，我忘在家里了。",
        "prompt": "Phủ định của 有 là gì?",
        "options": [
          "没有",
          "不有",
          "不是",
          "没是"
        ],
        "answer": "没有",
        "explanation": "Phủ định của 有 bắt buộc là 没有."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "请问，你是 ___ 国人？",
        "prompt": "Hỏi quốc tịch dùng chữ nào?",
        "options": [
          "哪",
          "谁",
          "几",
          "怎么"
        ],
        "answer": "哪",
        "explanation": "'哪国人' = người nước nào."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "学校前面有一 ___ 小河。",
        "prompt": "Chọn lượng từ đúng cho con sông (河):",
        "options": [
          "条",
          "本",
          "件",
          "朵"
        ],
        "answer": "条",
        "explanation": "Lượng từ của vật thon dài như con sông là 条."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「给」 (gěi) trong từ 「送给」 có nghĩa là gì?",
        "options": [
          "bút",
          "cho, đưa cho",
          "túi, gói",
          "núi"
        ],
        "answer": "cho, đưa cho",
        "explanation": "给 (gěi, âm Hán Việt: Cấp) nghĩa là 'cho, đưa cho'. Ví dụ: 请你给我一杯水。 (Làm ơn cho tôi một cốc nước.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「六」 (liù) trong từ 「六月」 có nghĩa là gì?",
        "options": [
          "nhiều",
          "tuyết",
          "sáu",
          "đi"
        ],
        "answer": "sáu",
        "explanation": "六 (liù, âm Hán Việt: Lục) nghĩa là 'sáu'. Ví dụ: 星期六我们去爬山。 (Thứ Bảy chúng ta đi leo núi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「是」 (shì) trong từ 「不是」 có nghĩa là gì?",
        "options": [
          "năm",
          "quả bóng",
          "là",
          "bốn"
        ],
        "answer": "là",
        "explanation": "是 (shì, âm Hán Việt: Thị) nghĩa là 'là'. Ví dụ: 我是越南人。 (Tôi là người Việt Nam.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「外」 (wài) trong từ 「外面」 có nghĩa là gì?",
        "options": [
          "điện",
          "cùng, giống",
          "quá, rất",
          "ngoài, bên ngoài"
        ],
        "answer": "ngoài, bên ngoài",
        "explanation": "外 (wài, âm Hán Việt: Ngoại) nghĩa là 'ngoài, bên ngoài'. Ví dụ: 外面正在下雪。 (Bên ngoài trời đang đổ tuyết.)."
      }
    ]
  },
  {
    "id": "hsk1-exam-5",
    "level": 1,
    "number": 5,
    "title": "Đề 05 — Tổng hợp chuẩn cấu trúc HSK 1 (3.0)",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 15,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "书包里有三本书、一支笔和一把尺子。",
        "audioPinyin": "Shūbāo lǐ yǒu sān běn shū, yì zhī bǐ hé yì bǎ chǐzi.",
        "prompt": "Trong cặp sách có mấy quyển sách?",
        "options": [
          "1 quyển",
          "2 quyển",
          "3 quyển",
          "4 quyển"
        ],
        "answer": "3 quyển",
        "explanation": "'有三本书' = có 3 quyển sách."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "那个穿红色衣服的女孩是我妹妹。",
        "audioPinyin": "Nà gè chuān hóngsè yīfu de nǚhái shì wǒ mèimei.",
        "prompt": "Cô bé mặc áo màu đỏ là em gái — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Đúng (对)",
        "explanation": "Trùng khớp 100%: '穿红色衣服的女孩是我妹妹'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "你好！请问洗手间在哪儿？——在左边。",
        "audioPinyin": "Nǐ hǎo! Qǐngwèn xǐshǒujiān zài nǎr? Zài zuǒbiān.",
        "prompt": "Nhà vệ sinh ở phía nào?",
        "options": [
          "Bên trái (左边)",
          "Bên phải (右边)",
          "Phía sau (后面)",
          "Bên ngoài (外面)"
        ],
        "answer": "Bên trái (左边)",
        "explanation": "'在左边' = ở bên trái."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "星期天我不工作，在家看书听音乐。",
        "audioPinyin": "Xīngqītiān wǒ bù gōngzuò, zài jiā kànshū tīng yīnyuè.",
        "prompt": "Chủ nhật nhân vật làm gì?",
        "options": [
          "Đi làm ở công ty",
          "Ở nhà đọc sách nghe nhạc",
          "Đi sân bay",
          "Đi bệnh viện"
        ],
        "answer": "Ở nhà đọc sách nghe nhạc",
        "explanation": "'在家看书听音乐' = ở nhà đọc sách và nghe nhạc."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "好吧",
        "audioPinyin": "hǎo ba",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "下 (xuống)",
          "习 (học)",
          "开 (mở)",
          "吧 (nhé (trợ từ))"
        ],
        "answer": "吧 (nhé (trợ từ))",
        "explanation": "Từ đọc là 「好吧」 (hǎo ba — được thôi), chứa chữ 吧 (ba — nhé (trợ từ))."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "车站",
        "audioPinyin": "chēzhàn",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "找 (tìm)",
          "狗 (chó)",
          "开 (mở)",
          "站 (đứng)"
        ],
        "answer": "站 (đứng)",
        "explanation": "Từ đọc là 「车站」 (chēzhàn — bến xe, nhà ga), chứa chữ 站 (zhàn — đứng, trạm ga)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "没有",
        "audioPinyin": "méiyǒu",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "明 (sáng)",
          "星 (ngôi sao)",
          "说 (nói)",
          "没 (không)"
        ],
        "answer": "没 (không)",
        "explanation": "Từ đọc là 「没有」 (méiyǒu — không có), chứa chữ 没 (méi — không, chưa)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "毛笔",
        "audioPinyin": "máobǐ",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "们 (hậu tố số nhiều)",
          "笔 (bút)",
          "几 (mấy)",
          "吃 (ăn)"
        ],
        "answer": "笔 (bút)",
        "explanation": "Từ đọc là 「毛笔」 (máobǐ — bút lông), chứa chữ 笔 (bǐ — bút)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这个汉字 ___ 写？",
        "prompt": "Hỏi cách thức viết một chữ:",
        "options": [
          "怎么",
          "什么",
          "谁",
          "哪"
        ],
        "answer": "怎么",
        "explanation": "'怎么 + Động từ' dùng để hỏi cách làm."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "树上有两 ___ 小鸟在唱歌。",
        "prompt": "Chọn lượng từ đúng cho chim/mèo/chó:",
        "options": [
          "只",
          "张",
          "本",
          "件"
        ],
        "answer": "只",
        "explanation": "Lượng từ của động vật nhỏ (鸟, 猫, 狗) là 只."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我买了一 ___ 白色的衣服。",
        "prompt": "Chọn lượng từ đúng cho áo (衣服):",
        "options": [
          "件",
          "条",
          "本",
          "双"
        ],
        "answer": "件",
        "explanation": "Lượng từ của áo/quần áo (衣服) là 件."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "妈妈送给我一 ___ 红花。",
        "prompt": "Chọn lượng từ đúng cho bông hoa (花):",
        "options": [
          "朵",
          "块",
          "张",
          "只"
        ],
        "answer": "朵",
        "explanation": "Lượng từ của bông hoa (花) là 朵."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「他」 (tā) trong từ 「他们」 có nghĩa là gì?",
        "options": [
          "bên, phía",
          "ngồi",
          "anh ấy",
          "sữa"
        ],
        "answer": "anh ấy",
        "explanation": "他 (tā, âm Hán Việt: Tha) nghĩa là 'anh ấy'. Ví dụ: 他是我的老师。 (Anh ấy là thầy giáo của tôi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「女」 (nǚ) trong từ 「女儿」 có nghĩa là gì?",
        "options": [
          "nữ, phụ nữ",
          "vẫn, còn",
          "nhỏ, bé",
          "tốt, khỏe"
        ],
        "answer": "nữ, phụ nữ",
        "explanation": "女 (nǚ, âm Hán Việt: Nữ) nghĩa là 'nữ, phụ nữ'. Ví dụ: 我的女儿今年六岁了。 (Con gái tôi năm nay 6 tuổi rồi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「几」 (jǐ) trong từ 「几个」 có nghĩa là gì?",
        "options": [
          "mấy, bao nhiêu",
          "nào, đâu",
          "nhiều",
          "sớm"
        ],
        "answer": "mấy, bao nhiêu",
        "explanation": "几 (jǐ, âm Hán Việt: Kỷ) nghĩa là 'mấy, bao nhiêu'. Ví dụ: 你家有几口人？ (Nhà bạn có mấy người?)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「穿」 (chuān) trong từ 「穿衣服」 có nghĩa là gì?",
        "options": [
          "mặc, xỏ",
          "giữa",
          "nhiều",
          "sáu"
        ],
        "answer": "mặc, xỏ",
        "explanation": "穿 (chuān, âm Hán Việt: Xuyên) nghĩa là 'mặc, xỏ'. Ví dụ: 天冷了，多穿点衣服。 (Trời lạnh rồi, mặc thêm quần áo vào nhé.)."
      }
    ]
  },
  {
    "id": "hsk2-exam-1",
    "level": 2,
    "number": 1,
    "title": "Đề 01 — So sánh, Thời tiết & Trải nghiệm",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 20,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "今天比昨天暖和多了，我们出去跑步吧。",
        "audioPinyin": "Jīntiān bǐ zuótiān nuǎnhuo duō le, wǒmen chūqù pǎobù ba.",
        "prompt": "Thời tiết hôm nay so với hôm qua thế nào?",
        "options": [
          "Lạnh hơn nhiều",
          "Ấm áp hơn nhiều",
          "Mưa to hơn",
          "Gió lớn hơn"
        ],
        "answer": "Ấm áp hơn nhiều",
        "explanation": "'比昨天暖和多了' = ấm áp hơn hôm qua nhiều."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我是坐火车来北京的，路上用了五个小时。",
        "audioPinyin": "Wǒ shì zuò huǒchē lái Běijīng de, lùshang yòng le wǔ gè xiǎoshí.",
        "prompt": "Nhân vật đến Bắc Kinh bằng phương tiện gì?",
        "options": [
          "Máy bay (飞机)",
          "Tàu hỏa (火车)",
          "Ô tô (汽车)",
          "Thuyền (船)"
        ],
        "answer": "Tàu hỏa (火车)",
        "explanation": "'是坐火车来北京的' nhấn mạnh phương tiện là tàu hỏa."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "你去过上海吗？——我去过两次，那里非常漂亮。",
        "audioPinyin": "Nǐ qùguo Shànghǎi ma? Wǒ qùguo liǎng cì, nàlǐ fēicháng piàoliang.",
        "prompt": "Nhân vật đã đi Thượng Hải mấy lần?",
        "options": [
          "Chưa từng đi",
          "1 lần",
          "2 lần",
          "3 lần"
        ],
        "answer": "2 lần",
        "explanation": "'去过两次' = đã từng đi 2 lần."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "门开着呢，请直接进来吧！",
        "audioPinyin": "Mén kāizhe ne, qǐng zhíjiē jìnlái ba!",
        "prompt": "Cửa hiện tại đang đóng chặt — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "'门开着呢' = Cửa đang mở sẵn đấy."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "准备",
        "audioPinyin": "zhǔnbèi",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "绿 (màu xanh lá)",
          "准 (chuẩn)",
          "常 (thường xuyên)",
          "表 (biểu)"
        ],
        "answer": "准 (chuẩn)",
        "explanation": "Từ đọc là 「准备」 (zhǔnbèi — chuẩn bị), chứa chữ 准 (zhǔn — chuẩn, chính xác)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "运动",
        "audioPinyin": "yùndòng",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "笑 (cười)",
          "云 (mây)",
          "动 (động)",
          "解 (tháo)"
        ],
        "answer": "动 (động)",
        "explanation": "Từ đọc là 「运动」 (yùndòng — vận động), chứa chữ 动 (dòng — động, chuyển động)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "其实",
        "audioPinyin": "qíshí",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "实 (quả)",
          "草 (cỏ)",
          "重 (nặng)",
          "鸡 (gà)"
        ],
        "answer": "实 (quả)",
        "explanation": "Từ đọc là 「其实」 (qíshí — thật ra), chứa chữ 实 (shí — quả, thật)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "动物",
        "audioPinyin": "dòngwù",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "万 (vạn (mười nghìn))",
          "常 (thường xuyên)",
          "物 (vật)",
          "青 (xanh)"
        ],
        "answer": "物 (vật)",
        "explanation": "Từ đọc là 「动物」 (dòngwù — động vật), chứa chữ 物 (wù — vật, sự vật)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "今天 ___ 昨天冷得多。",
        "prompt": "Điền giới từ so sánh hơn:",
        "options": [
          "比",
          "跟",
          "和",
          "被"
        ],
        "answer": "比",
        "explanation": "A 比 B + Tính từ + 得多."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他汉语说 ___ 真好听！",
        "prompt": "Điền bổ ngữ trạng thái đúng:",
        "options": [
          "得",
          "的",
          "地",
          "着"
        ],
        "answer": "得",
        "explanation": "Đứng sau động từ 说 để đánh giá mức độ dùng 得."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我 ___ 去过北京，我很想去看看。",
        "prompt": "Phủ định trải nghiệm quá khứ:",
        "options": [
          "没",
          "不",
          "别",
          "无"
        ],
        "answer": "没",
        "explanation": "Phủ định của V过 luôn là 没V过."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "___ 明天下雨，我们就在家看电影。",
        "prompt": "Điền liên từ giả thiết ghép với 就:",
        "options": [
          "如果",
          "因为",
          "虽然",
          "但是"
        ],
        "answer": "如果",
        "explanation": "Cặp liên từ: 如果…就…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "墙上挂 ___ 一张世界地图。",
        "prompt": "Điền trợ từ duy trì trạng thái:",
        "options": [
          "着",
          "过",
          "得",
          "的"
        ],
        "answer": "着",
        "explanation": "挂着 diễn tả trạng thái đang được treo trên tường."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我是昨天上午到上海 ___ 。",
        "prompt": "Hoàn thành câu nhấn mạnh 是…的:",
        "options": [
          "的",
          "了",
          "吗",
          "着"
        ],
        "answer": "的",
        "explanation": "Cấu trúc nhấn mạnh thời gian quá khứ: 是…的."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「已」 (yǐ) trong từ 「已经」 có nghĩa là gì?",
        "options": [
          "đã, rồi",
          "đi lại, được",
          "màu vàng",
          "đường, đạo"
        ],
        "answer": "đã, rồi",
        "explanation": "已 (yǐ, âm Hán Việt: Dĩ) nghĩa là 'đã, rồi'. Ví dụ: 我已经学完第一课了。 (Tôi đã học xong bài 1 rồi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「朵」 (duǒ) trong từ 「一朵花」 có nghĩa là gì?",
        "options": [
          "tháo, cởi, giải",
          "màu vàng",
          "vừa, lại",
          "bông (lượng từ)"
        ],
        "answer": "bông (lượng từ)",
        "explanation": "朵 (duǒ, âm Hán Việt: Đóa) nghĩa là 'bông (lượng từ)'. Ví dụ: 我送给妈妈一朵红花。 (Tôi tặng mẹ một bông hoa đỏ.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「笑」 (xiào) trong từ 「微笑」 có nghĩa là gì?",
        "options": [
          "mùa xuân",
          "trợ từ bổ ngữ",
          "cười",
          "thảo nguyên, nguyên bản"
        ],
        "answer": "cười",
        "explanation": "笑 (xiào, âm Hán Việt: Tiếu) nghĩa là 'cười'. Ví dụ: 她笑着对我说谢谢。 (Cô ấy mỉm cười nói cảm ơn tôi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「事」 (shì) trong từ 「事情」 có nghĩa là gì?",
        "options": [
          "liền, thì",
          "việc, sự việc",
          "tháo, cởi, giải",
          "qua, từng"
        ],
        "answer": "việc, sự việc",
        "explanation": "事 (shì, âm Hán Việt: Sự) nghĩa là 'việc, sự việc'. Ví dụ: 今天我有很多事要做。 (Hôm nay tôi có rất nhiều việc phải làm.)."
      }
    ]
  },
  {
    "id": "hsk2-exam-2",
    "level": 2,
    "number": 2,
    "title": "Đề 02 — Đi lại, Đánh giá mức độ & Nguyên nhân",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 20,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "因为昨天下大雪，所以飞机晚点了两个小时。",
        "audioPinyin": "Yīnwèi zuótiān xià dàxuě, suǒyǐ fēijī wǎndiǎn le liǎng gè xiǎoshí.",
        "prompt": "Tại sao máy bay bị trễ chuyến?",
        "options": [
          "Vì mưa giông",
          "Vì tuyết rơi dày",
          "Vì sương mù",
          "Vì đến muộn"
        ],
        "answer": "Vì tuyết rơi dày",
        "explanation": "'因为昨天下大雪' = Bởi vì hôm qua tuyết rơi dày."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "哥哥汉语说得非常流利，还喜欢唱中文歌。",
        "audioPinyin": "Gēge Hànyǔ shuō de fēicháng liúlì, hái xǐhuan chàng Zhōngwén gē.",
        "prompt": "Tiếng Hán của anh trai thế nào?",
        "options": [
          "Nói rất lưu loát",
          "Chưa biết nói",
          "Chỉ biết đọc",
          "Nói rất chậm"
        ],
        "answer": "Nói rất lưu loát",
        "explanation": "'说得非常流利' = nói vô cùng lưu loát."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "八点上课，小明七点半就到教室了。",
        "audioPinyin": "Bā diǎn shàngkè, Xiǎomíng qī diǎn bàn jiù dào jiàoshì le.",
        "prompt": "Tiểu Minh hôm nay đến lớp muộn — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "8h vào học mà 7h30 đã đến ('七点半就到了') → đến sớm."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "这双黑色的鞋比白色的便宜三十块钱。",
        "audioPinyin": "Zhè shuāng hēisè de xié bǐ báisè de piányi sānshí kuài qián.",
        "prompt": "Đôi giày màu nào rẻ hơn?",
        "options": [
          "Màu đen (黑色)",
          "Màu trắng (白色)",
          "Giá bằng nhau",
          "Màu đỏ"
        ],
        "answer": "Màu đen (黑色)",
        "explanation": "'黑色的鞋比白色的便宜' = giày đen rẻ hơn giày trắng."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "自己",
        "audioPinyin": "zìjǐ",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "自 (tự)",
          "具 (đồ dùng)",
          "怕 (sợ)",
          "题 (đề)"
        ],
        "answer": "自 (tự)",
        "explanation": "Từ đọc là 「自己」 (zìjǐ — bản thân), chứa chữ 自 (zì — tự, bản thân)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "太阳",
        "audioPinyin": "tàiyáng",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "或 (hoặc)",
          "步 (bước đi)",
          "阳 (mặt trời)",
          "必 (nhất định)"
        ],
        "answer": "阳 (mặt trời)",
        "explanation": "Từ đọc là 「太阳」 (tàiyáng — mặt trời), chứa chữ 阳 (yáng — mặt trời, dương)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "清楚",
        "audioPinyin": "qīngchu",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "成 (hoàn thành)",
          "步 (bước đi)",
          "朵 (bông (lượng từ))",
          "清 (trong)"
        ],
        "answer": "清 (trong)",
        "explanation": "Từ đọc là 「清楚」 (qīngchu — rõ ràng), chứa chữ 清 (qīng — trong, sạch)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "冰水",
        "audioPinyin": "bīngshuǐ",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "冰 (băng)",
          "运 (vận chuyển)",
          "法 (pháp luật)",
          "直 (thẳng)"
        ],
        "answer": "冰 (băng)",
        "explanation": "Từ đọc là 「冰水」 (bīngshuǐ — nước đá), chứa chữ 冰 (bīng — băng, nước đá)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "___ 很忙，但是他每天都坚持跑步。",
        "prompt": "Chọn liên từ đi cặp với 但是:",
        "options": [
          "虽然",
          "因为",
          "如果",
          "所以"
        ],
        "answer": "虽然",
        "explanation": "Cặp nhượng bộ cố định: 虽然…但是…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "昨天他迟到了，今天他 ___ 迟到了！",
        "prompt": "Lặp lại ĐÃ xảy ra dùng chữ nào?",
        "options": [
          "又",
          "再",
          "才",
          "还"
        ],
        "answer": "又",
        "explanation": "Hành động lặp lại đã xảy ra (có 了) dùng 又."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "外面风大，___ 忘了关窗户。",
        "prompt": "Điền từ khuyên ngăn 'đừng':",
        "options": [
          "别",
          "没",
          "不",
          "让"
        ],
        "answer": "别",
        "explanation": "'别忘了' = đừng quên."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "电影八点开始，他八点二十 ___ 到。",
        "prompt": "Đến muộn hơn dự kiến dùng phó từ nào?",
        "options": [
          "才",
          "就",
          "再",
          "又"
        ],
        "answer": "才",
        "explanation": "Sự việc xảy ra muộn/chậm và không có 了 cuối câu dùng 才."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我每天都 ___ 妈妈打电话。",
        "prompt": "Giới từ 'làm gì cho ai' đặt trước động từ:",
        "options": [
          "给",
          "被",
          "比",
          "离"
        ],
        "answer": "给",
        "explanation": "'给妈妈打电话' = gọi điện cho mẹ."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "图书馆 ___ 宿舍很近，走三分钟就到。",
        "prompt": "Hỏi/nói khoảng cách giữa 2 nơi dùng:",
        "options": [
          "离",
          "在",
          "从",
          "向"
        ],
        "answer": "离",
        "explanation": "Cấu trúc khoảng cách: A 离 B 很近."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「让」 (ràng) trong từ 「让我」 có nghĩa là gì?",
        "options": [
          "đường, đạo",
          "mang, đem theo",
          "tổng, toàn bộ",
          "nhường, để"
        ],
        "answer": "nhường, để",
        "explanation": "让 (ràng, âm Hán Việt: Nhượng) nghĩa là 'nhường, để'. Ví dụ: 老师让我们多读课文。 (Thầy giáo bảo chúng tôi đọc bài khóa nhiều hơn.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「如」 (rú) trong từ 「如果」 có nghĩa là gì?",
        "options": [
          "đừng",
          "rời, cách xa",
          "hoàn thành, thành",
          "như, giống như"
        ],
        "answer": "như, giống như",
        "explanation": "如 (rú, âm Hán Việt: Như) nghĩa là 'như, giống như'. Ví dụ: 如果明天晴天，我们就去爬山。 (Nếu ngày mai trời nắng, chúng ta sẽ đi leo núi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「左」 (zuǒ) trong từ 「左边」 có nghĩa là gì?",
        "options": [
          "so sánh",
          "bên trái",
          "định, xác định",
          "nhưng, chỉ là"
        ],
        "answer": "bên trái",
        "explanation": "左 (zuǒ, âm Hán Việt: Tả) nghĩa là 'bên trái'. Ví dụ: 图书馆在教学楼的左边。 (Thư viện nằm ở bên trái tòa nhà học.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「瘦」 (shòu) trong từ 「瘦肉」 có nghĩa là gì?",
        "options": [
          "mùa thu",
          "biến thành",
          "sống, hoạt động",
          "gầy"
        ],
        "answer": "gầy",
        "explanation": "瘦 (shòu, âm Hán Việt: Sấu) nghĩa là 'gầy'. Ví dụ: 运动以后他比以前瘦了。 (Sau khi tập thể dục anh ấy gầy hơn trước.)."
      }
    ]
  },
  {
    "id": "hsk2-exam-3",
    "level": 2,
    "number": 3,
    "title": "Đề 03 — Sức khỏe, Lời khuyên & Khoảng cách",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 20,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "外面的雨停了，可是风还是很大，别忘了戴帽子。",
        "audioPinyin": "Wàimiàn de yǔ tíng le, kěshì fēng háishi hěn dà, bié wàng le dài màozi.",
        "prompt": "Người nói nhắc đừng quên mang theo gì?",
        "options": [
          "Ô (雨伞)",
          "Mũ (帽子)",
          "Kính mắt (眼镜)",
          "Đồng hồ (手表)"
        ],
        "answer": "Mũ (帽子)",
        "explanation": "'别忘了戴帽子' = đừng quên đội mũ."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "医生让他每天多喝温水，早睡早起。",
        "audioPinyin": "Yīshēng ràng tā měitiān duō hē wēnshuǐ, zǎoshuì zǎoqǐ.",
        "prompt": "Bác sĩ khuyên anh ấy làm gì?",
        "options": [
          "Uống nước đá",
          "Uống nhiều nước ấm, ngủ sớm dậy sớm",
          "Chạy bộ ban đêm",
          "Ăn nhiều kẹo"
        ],
        "answer": "Uống nhiều nước ấm, ngủ sớm dậy sớm",
        "explanation": "'多喝温水，早睡早起'."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "昨天吃了牛肉面，今天他又去那家店吃了。",
        "audioPinyin": "Zuótiān chī le niúròumiàn, jīntiān tā yòu qù nà jiā diàn chī le.",
        "prompt": "Hôm nay anh ấy lại ăn ở quán cũ — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Đúng (对)",
        "explanation": "'今天他又去那家店吃了' (又 = lặp lại đã xảy ra)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我家离地铁站很近，走路五分钟就到了。",
        "audioPinyin": "Wǒ jiā lí dìtiězhàn hěn jìn, zǒulù wǔ fēnzhōng jiù dào le.",
        "prompt": "Từ nhà đi bộ ra ga tàu điện ngầm mất bao lâu?",
        "options": [
          "5 phút",
          "15 phút",
          "30 phút",
          "1 tiếng"
        ],
        "answer": "5 phút",
        "explanation": "'走路五分钟就到了'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "美丽",
        "audioPinyin": "měilì",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "该 (nên)",
          "跳 (nhảy)",
          "紧 (chặt chẽ)",
          "美 (đẹp)"
        ],
        "answer": "美 (đẹp)",
        "explanation": "Từ đọc là 「美丽」 (měilì — xinh đẹp), chứa chữ 美 (měi — đẹp)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "晴天",
        "audioPinyin": "qíngtiān",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "活 (sống)",
          "蕉 (chuối (香蕉))",
          "火 (lửa)",
          "晴 (trời quang)"
        ],
        "answer": "晴 (trời quang)",
        "explanation": "Từ đọc là 「晴天」 (qíngtiān — ngày nắng đẹp), chứa chữ 晴 (qíng — trời quang)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "大海",
        "audioPinyin": "dàhǎi",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "变 (thay đổi)",
          "树 (cây)",
          "海 (biển)",
          "题 (đề)"
        ],
        "answer": "海 (biển)",
        "explanation": "Từ đọc là 「大海」 (dàhǎi — biển lớn), chứa chữ 海 (hǎi — biển)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "又大又红",
        "audioPinyin": "yòu dà yòu hóng",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "理 (sắp xếp)",
          "草 (cỏ)",
          "又 (vừa)",
          "正 (ngay ngắn)"
        ],
        "answer": "又 (vừa)",
        "explanation": "Từ đọc là 「又大又红」 (yòu dà yòu hóng — vừa to vừa đỏ), chứa chữ 又 (yòu — vừa, lại)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "因为生病了，___ 他今天没来上课。",
        "prompt": "Điền liên từ kết quả ghép với 因为:",
        "options": [
          "所以",
          "但是",
          "如果",
          "而且"
        ],
        "answer": "所以",
        "explanation": "Cặp nguyên nhân–kết quả: 因为…所以…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "请你 ___ 说一遍，刚才我没听清楚。",
        "prompt": "Lặp lại CHƯA xảy ra (đề nghị) dùng:",
        "options": [
          "再",
          "又",
          "才",
          "刚"
        ],
        "answer": "再",
        "explanation": "Đề nghị lặp lại trong tương lai/ngay tới dùng 再."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "妹妹今年比我 ___ 两岁。",
        "prompt": "So sánh kém 2 tuổi:",
        "options": [
          "小",
          "很小",
          "太小",
          "非常小"
        ],
        "answer": "小",
        "explanation": "Câu chữ 比 không dùng 很/太/非常 trước tính từ."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "她正在教室里写作业 ___ 。",
        "prompt": "Trợ từ cuối câu tiếp diễn 正在…:",
        "options": [
          "呢",
          "过",
          "的",
          "吧"
        ],
        "answer": "呢",
        "explanation": "Cấu trúc tiếp diễn: 正在 + V + 呢."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "老师 ___ 我们每天大声读课文。",
        "prompt": "Câu cầu khiến 'bảo/để ai làm gì':",
        "options": [
          "让",
          "被",
          "把",
          "比"
        ],
        "answer": "让",
        "explanation": "A 让 B + Động từ."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这件衣服没有那件 ___ 。",
        "prompt": "Câu so sánh kém với 没有:",
        "options": [
          "贵",
          "比贵",
          "更贵",
          "很比贵"
        ],
        "answer": "贵",
        "explanation": "A 没有 B + Tính từ (không đắt bằng)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「便」 (biàn) trong từ 「方便」 có nghĩa là gì?",
        "options": [
          "nho (葡萄)",
          "tiện lợi",
          "thuyền, tàu",
          "nhiên (hậu tố)"
        ],
        "answer": "tiện lợi",
        "explanation": "便 (biàn, âm Hán Việt: Tiện) nghĩa là 'tiện lợi'. Ví dụ: 这里买东西非常方便。 (Ở đây mua sắm rất thuận tiện.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「共」 (gòng) trong từ 「一共」 có nghĩa là gì?",
        "options": [
          "vượt qua, càng",
          "cùng, chung",
          "càng, hơn nữa",
          "vì, cho"
        ],
        "answer": "cùng, chung",
        "explanation": "共 (gòng, âm Hán Việt: Cộng) nghĩa là 'cùng, chung'. Ví dụ: 这些苹果一共二十块。 (Chỗ táo này tổng cộng 20 tệ.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「夏」 (xià) trong từ 「夏天」 có nghĩa là gì?",
        "options": [
          "nhảy",
          "mùa hè",
          "nên, cần",
          "dải, sợi (lượng từ)"
        ],
        "answer": "mùa hè",
        "explanation": "夏 (xià, âm Hán Việt: Hạ) nghĩa là 'mùa hè'. Ví dụ: 夏天天气虽然热，但可以吃西瓜。 (Mùa hè trời tuy nóng nhưng có thể ăn dưa hấu.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「经」 (jīng) trong từ 「已经」 có nghĩa là gì?",
        "options": [
          "đi lại, được",
          "trải qua, đã",
          "cấp, bậc",
          "làm, đảm nhiệm"
        ],
        "answer": "trải qua, đã",
        "explanation": "经 (jīng, âm Hán Việt: Kinh) nghĩa là 'trải qua, đã'. Ví dụ: 我经常去公园跑步。 (Tôi thường xuyên ra công viên chạy bộ.)."
      }
    ]
  },
  {
    "id": "hsk2-exam-4",
    "level": 2,
    "number": 4,
    "title": "Đề 04 — Nhượng bộ, Giả thiết & Thói quen",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 20,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "虽然这道题有点儿难，但是我还是做对了。",
        "audioPinyin": "Suīrán zhè dào tí yǒudiǎnr nán, dànshì wǒ háishi zuòduì le.",
        "prompt": "Kết quả cậu ấy làm bài tập thế nào?",
        "options": [
          "Không làm được",
          "Làm sai",
          "Làm đúng rồi",
          "Bỏ qua"
        ],
        "answer": "Làm đúng rồi",
        "explanation": "'但是我还是做对了' = nhưng tôi vẫn làm đúng rồi."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "如果你周末有时间，就来我家喝茶聊天吧。",
        "audioPinyin": "Rúguǒ nǐ zhōumò yǒu shíjiān, jiù lái wǒ jiā hēchá liáotiān ba.",
        "prompt": "Người nói mời bạn cuối tuần làm gì?",
        "options": [
          "Đi xem phim",
          "Đến nhà uống trà trò chuyện",
          "Đi leo núi",
          "Đi sân bay"
        ],
        "answer": "Đến nhà uống trà trò chuyện",
        "explanation": "'来我家喝茶聊天吧'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我每天晚上复习半个小时汉字再睡觉。",
        "audioPinyin": "Wǒ měitiān wǎnshang fùxí bàn gè xiǎoshí Hànzì zài shuìjiào.",
        "prompt": "Mỗi tối nhân vật ôn chữ Hán bao lâu?",
        "options": [
          "15 phút",
          "30 phút",
          "1 tiếng",
          "2 tiếng"
        ],
        "answer": "30 phút",
        "explanation": "'半个小时' = nửa tiếng (30 phút)."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "她笑着接过我送给她的鲜花。",
        "audioPinyin": "Tā xiàozhe jiēguò wǒ sònggěi tā de xiānhuā.",
        "prompt": "Cô ấy rất tức giận khi nhận hoa — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Sai (错)",
        "explanation": "'她笑着接过' = Cô ấy mỉm cười đón nhận."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "拍照",
        "audioPinyin": "pāizhào",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "拍 (vỗ)",
          "瘦 (gầy)",
          "如 (như)",
          "原 (thảo nguyên)"
        ],
        "answer": "拍 (vỗ)",
        "explanation": "Từ đọc là 「拍照」 (pāizhào — chụp ảnh), chứa chữ 拍 (pāi — vỗ, đập, chụp)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "裤子",
        "audioPinyin": "kùzi",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "海 (biển)",
          "向 (hướng về)",
          "裤 (quần)",
          "肉 (thịt)"
        ],
        "answer": "裤 (quần)",
        "explanation": "Từ đọc là 「裤子」 (kùzi — cái quần), chứa chữ 裤 (kù — quần)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "把握",
        "audioPinyin": "bǎwò",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "表 (biểu)",
          "告 (báo)",
          "把 (cầm)",
          "件 (chiếc (lượng từ))"
        ],
        "answer": "把 (cầm)",
        "explanation": "Từ đọc là 「把握」 (bǎwò — nắm chắc), chứa chữ 把 (bǎ — cầm, nắm (giới từ))."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "一万",
        "audioPinyin": "yíwàn",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "得 (trợ từ bổ ngữ)",
          "短 (ngắn)",
          "万 (vạn (mười nghìn))",
          "进 (vào)"
        ],
        "answer": "万 (vạn (mười nghìn))",
        "explanation": "Từ đọc là 「一万」 (yíwàn — mười nghìn), chứa chữ 万 (wàn — vạn (mười nghìn))."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他五分钟 ___ 把作业写完了。",
        "prompt": "Hoàn thành rất nhanh/sớm dùng:",
        "options": [
          "就",
          "才",
          "又",
          "再"
        ],
        "answer": "就",
        "explanation": "Biểu thị nhanh/sớm hơn dự kiến dùng 就."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "昨天我 ___ 去公园，一直在家里休息。",
        "prompt": "Phủ định hành động quá khứ (bỏ 了):",
        "options": [
          "没",
          "不",
          "没了",
          "别"
        ],
        "answer": "没",
        "explanation": "Phủ định sự việc quá khứ dùng 没 + V (không có 了)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "桌子上放 ___ 很多新鲜水果。",
        "prompt": "Trạng thái vật đang đặt trên bàn:",
        "options": [
          "着",
          "过",
          "得",
          "吗"
        ],
        "answer": "着",
        "explanation": "放着 = đang được đặt sẵn."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "你 ___ 什么时候开始学中文的？",
        "prompt": "Nhấn mạnh thời gian quá khứ (是…的):",
        "options": [
          "是",
          "有",
          "在",
          "被"
        ],
        "answer": "是",
        "explanation": "Cặp nhấn mạnh 是…的."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他跑 ___ 比我快得多。",
        "prompt": "Bổ ngữ đánh giá tốc độ chạy:",
        "options": [
          "得",
          "的",
          "地",
          "了"
        ],
        "answer": "得",
        "explanation": "V + 得 + đánh giá (跑得比我快得多)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这道菜又香 ___ 便宜，大家都爱吃。",
        "prompt": "Cặp cấu trúc song song 'vừa… vừa…':",
        "options": [
          "又",
          "再",
          "还",
          "也"
        ],
        "answer": "又",
        "explanation": "Cấu trúc cố định: 又 Adj1 又 Adj2."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「蓝」 (lán) trong từ 「蓝色」 có nghĩa là gì?",
        "options": [
          "màu xanh lam",
          "băng, nước đá",
          "cùng, chung",
          "nơi, chỗ"
        ],
        "answer": "màu xanh lam",
        "explanation": "蓝 (lán, âm Hán Việt: Lam) nghĩa là 'màu xanh lam'. Ví dụ: 蓝天上有几朵白云。 (Trên bầu trời xanh có vài đám mây trắng.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「所」 (suǒ) trong từ 「所以」 có nghĩa là gì?",
        "options": [
          "nơi, chỗ",
          "phương, phía",
          "trải qua, đã",
          "mùa xuân"
        ],
        "answer": "nơi, chỗ",
        "explanation": "所 (suǒ, âm Hán Việt: Sở) nghĩa là 'nơi, chỗ'. Ví dụ: 因为下雨，所以我没去。 (Vì trời mưa nên tôi không đi.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「头」 (tóu) trong từ 「头发」 có nghĩa là gì?",
        "options": [
          "đầu",
          "vẽ, tranh",
          "xấu, hỏng",
          "âm thanh"
        ],
        "answer": "đầu",
        "explanation": "头 (tóu, âm Hán Việt: Đầu) nghĩa là 'đầu'. Ví dụ: 我今天有点头疼。 (Hôm nay tôi hơi đau đầu.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「带」 (dài) trong từ 「带来」 có nghĩa là gì?",
        "options": [
          "mang, đem theo",
          "chạy",
          "động, chuyển động",
          "mũ"
        ],
        "answer": "mang, đem theo",
        "explanation": "带 (dài, âm Hán Việt: Đới) nghĩa là 'mang, đem theo'. Ví dụ: 要下雨了，带上雨伞吧。 (Sắp mưa rồi, mang theo ô đi nhé.)."
      }
    ]
  },
  {
    "id": "hsk2-exam-5",
    "level": 2,
    "number": 5,
    "title": "Đề 05 — Tổng hợp chuẩn cấu trúc HSK 2 (3.0)",
    "maxScore": 200,
    "passScore": 120,
    "durationMin": 20,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我等了四十分钟，公共汽车才来。",
        "audioPinyin": "Wǒ děng le sìshí fēnzhōng, gōnggòng qìchē cái lái.",
        "prompt": "Người nói cảm thấy xe buýt đến thế nào?",
        "options": [
          "Rất nhanh",
          "Rất muộn / lâu",
          "Rất đúng giờ",
          "Không đến"
        ],
        "answer": "Rất muộn / lâu",
        "explanation": "Phó từ 才 biểu thị cảm giác chậm/muộn sau khi đợi 40 phút."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "这本书是王老师去年送给我的生日礼物。",
        "audioPinyin": "Zhè běn shū shì Wáng lǎoshī qùnián sònggěi wǒ de shēngrì lǐwù.",
        "prompt": "Ai đã tặng quyển sách này?",
        "options": [
          "Bố mẹ",
          "Thầy Vương",
          "Em trai",
          "Bạn học"
        ],
        "answer": "Thầy Vương",
        "explanation": "'是王老师去年送给我的'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "秋天没有夏天热，也没有冬天冷。",
        "audioPinyin": "Qiūtiān méiyǒu xiàtiān rè, yě méiyǒu dōngtiān lěng.",
        "prompt": "Theo câu nghe, mùa thu có nóng hơn mùa hè không?",
        "options": [
          "Có, nóng hơn",
          "Không nóng bằng mùa hè",
          "Lạnh hơn mùa đông",
          "Lúc nào cũng có tuyết"
        ],
        "answer": "Không nóng bằng mùa hè",
        "explanation": "'秋天没有夏天热' = Mùa thu không nóng bằng mùa hè."
      },
      {
        "section": "listening",
        "type": "tf",
        "audioText": "妹妹今年十岁，已经会画很漂亮的中国画了。",
        "audioPinyin": "Mèimei jīnnián shí suì, yǐjīng huì huà hěn piàoliang de Zhōngguóhuà le.",
        "prompt": "Em gái 10 tuổi đã biết vẽ tranh Trung Quốc — Đúng hay Sai?",
        "options": [
          "Đúng (对)",
          "Sai (错)"
        ],
        "answer": "Đúng (对)",
        "explanation": "Khớp hoàn toàn với câu nghe."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "画画",
        "audioPinyin": "huàhuà",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "脸 (mặt)",
          "鸡 (gà)",
          "化 (biến thành)",
          "画 (vẽ)"
        ],
        "answer": "画 (vẽ)",
        "explanation": "Từ đọc là 「画画」 (huàhuà — vẽ tranh), chứa chữ 画 (huà — vẽ, tranh)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "更好",
        "audioPinyin": "gèng hǎo",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "蓝 (màu xanh lam)",
          "位 (vị trí)",
          "更 (càng)",
          "双 (đôi)"
        ],
        "answer": "更 (càng)",
        "explanation": "Từ đọc là 「更好」 (gèng hǎo — tốt hơn), chứa chữ 更 (gèng — càng, hơn nữa)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "经常",
        "audioPinyin": "jīngcháng",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "葡 (nho (葡萄))",
          "离 (rời)",
          "解 (tháo)",
          "常 (thường xuyên)"
        ],
        "answer": "常 (thường xuyên)",
        "explanation": "Từ đọc là 「经常」 (jīngcháng — thường xuyên), chứa chữ 常 (cháng — thường xuyên)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "或者",
        "audioPinyin": "huòzhě",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "当 (làm)",
          "春 (mùa xuân)",
          "或 (hoặc)",
          "动 (động)"
        ],
        "answer": "或 (hoặc)",
        "explanation": "Từ đọc là 「或者」 (huòzhě — hoặc là), chứa chữ 或 (huò — hoặc)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "你看过这部电影吗？——我 ___ 看过。",
        "prompt": "Trả lời phủ định trải nghiệm quá khứ:",
        "options": [
          "没",
          "不",
          "别",
          "无"
        ],
        "answer": "没",
        "explanation": "Phủ định V过 là 没V过."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "爸爸每天早上七点 ___ 起床了。",
        "prompt": "Thức dậy sớm dùng phó từ nào?",
        "options": [
          "就",
          "才",
          "再",
          "又"
        ],
        "answer": "就",
        "explanation": "Biểu thị sớm/nhanh đi kèm 了 dùng 就."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这双鞋穿起来 ___ 轻便又舒服。",
        "prompt": "Hoàn thành cặp 'vừa… vừa…':",
        "options": [
          "既",
          "虽然",
          "因为",
          "如果"
        ],
        "answer": "既",
        "explanation": "既…又… đồng nghĩa với 又…又… (vừa… vừa…)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "从学校到机场坐汽车 ___ 半个小时。",
        "prompt": "Diễn đạt 'mất / cần bao nhiêu thời gian':",
        "options": [
          "要",
          "是",
          "在",
          "给"
        ],
        "answer": "要",
        "explanation": "要 + thời gian = mất/cần chừng đó thời gian."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他一直往前走，___ 路口向左转。",
        "prompt": "Đi tới ngã tư dùng động từ:",
        "options": [
          "到",
          "离",
          "比",
          "被"
        ],
        "answer": "到",
        "explanation": "'到路口向左转' = đến ngã tư rẽ trái."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "今天天气 ___ 昨天更凉快。",
        "prompt": "Tăng cường mức độ trong câu so sánh:",
        "options": [
          "比",
          "没有",
          "跟",
          "和"
        ],
        "answer": "比",
        "explanation": "A 比 B + 更 + Tính từ (càng… hơn)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「越」 (yuè) trong từ 「越来越」 có nghĩa là gì?",
        "options": [
          "vượt qua, càng",
          "đèn",
          "biến thành",
          "sống, hoạt động"
        ],
        "answer": "vượt qua, càng",
        "explanation": "越 (yuè, âm Hán Việt: Việt) nghĩa là 'vượt qua, càng'. Ví dụ: 她的汉语越说越流利。 (Tiếng Hán của cô ấy càng nói càng lưu loát.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「场」 (chǎng) trong từ 「机场」 có nghĩa là gì?",
        "options": [
          "đèn",
          "sân, bãi (lượng từ)",
          "phương, phía",
          "sửa, thay đổi"
        ],
        "answer": "sân, bãi (lượng từ)",
        "explanation": "场 (chǎng, âm Hán Việt: Trường) nghĩa là 'sân, bãi (lượng từ)'. Ví dụ: 我们去机场接朋友。 (Chúng tôi ra sân bay đón bạn.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「重」 (zhòng) trong từ 「重要」 có nghĩa là gì?",
        "options": [
          "đã, rồi",
          "tặng, đưa",
          "nặng, quan trọng",
          "cầm, lấy"
        ],
        "answer": "nặng, quan trọng",
        "explanation": "重 (zhòng, âm Hán Việt: Trọng) nghĩa là 'nặng, quan trọng'. Ví dụ: 这个箱子太重了。 (Cái vali này nặng quá.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「全」 (quán) trong từ 「全部」 có nghĩa là gì?",
        "options": [
          "toàn bộ",
          "lần, thứ",
          "giày",
          "mây"
        ],
        "answer": "toàn bộ",
        "explanation": "全 (quán, âm Hán Việt: Toàn) nghĩa là 'toàn bộ'. Ví dụ: 全家人都很开心。 (Cả nhà ai cũng rất vui.)."
      }
    ]
  },
  {
    "id": "hsk3-exam-1",
    "level": 3,
    "number": 1,
    "title": "Đề 01 — Câu chữ 把 / 被 & Bổ ngữ khả năng",
    "maxScore": 300,
    "passScore": 180,
    "durationMin": 25,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "请你把桌上的那本词典递给我一下，谢谢！",
        "audioPinyin": "Qǐng nǐ bǎ zhuōshàng de nà běn cídiǎn dìgěi wǒ yíxià, xièxie!",
        "prompt": "Người nói nhờ đưa cái gì?",
        "options": [
          "Chiếc cốc trên bàn",
          "Cuốn từ điển trên bàn",
          "Chìa khóa trong túi",
          "Bức tranh trên tường"
        ],
        "answer": "Cuốn từ điển trên bàn",
        "explanation": "'把桌上的那本词典递给我' = đưa cuốn từ điển trên bàn cho tôi."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "字太小了，我坐在最后一排完全看不清楚。",
        "audioPinyin": "Zì tài xiǎo le, wǒ zuò zài zuìhòu yì pái wánquán kànbuqīngchu.",
        "prompt": "Tại sao người nói nhìn không rõ chữ?",
        "options": [
          "Đèn bị tắt",
          "Chữ quá nhỏ và ngồi hàng cuối",
          "Quên mang kính",
          "Bị ốm"
        ],
        "answer": "Chữ quá nhỏ và ngồi hàng cuối",
        "explanation": "'字太小了，我坐在最后一排完全看不清楚'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "天气越来越暖和了，公园里的花都开了。",
        "audioPinyin": "Tiānqì yuèláiyuè nuǎnhuo le, gōngyuán lǐ de huā dōu kāi le.",
        "prompt": "Bây giờ có khả năng cao nhất là mùa nào?",
        "options": [
          "Mùa xuân (春天)",
          "Mùa đông (冬天)",
          "Cuối thu",
          "Giữa mùa đông lạnh giá"
        ],
        "answer": "Mùa xuân (春天)",
        "explanation": "Trời ngày càng ấm áp và hoa nở rộ là đặc trưng mùa xuân."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我的伞被风吹坏了，只好去商店买一把新的。",
        "audioPinyin": "Wǒ de sǎn bèi fēng chuīhuài le, zhǐhǎo qù shāngdiàn mǎi yì bǎ xīn de.",
        "prompt": "Chiếc ô bị làm sao?",
        "options": [
          "Bị bỏ quên ở trường",
          "Bị gió thổi hỏng",
          "Cho bạn mượn",
          "Bị mèo cắn"
        ],
        "answer": "Bị gió thổi hỏng",
        "explanation": "Câu bị động: '被风吹坏了'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "到底",
        "audioPinyin": "dàodǐ",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "雷 (sấm)",
          "战 (chiến đấu)",
          "底 (đáy)",
          "闭 (đóng)"
        ],
        "answer": "底 (đáy)",
        "explanation": "Từ đọc là 「到底」 (dàodǐ — rốt cuộc), chứa chữ 底 (dǐ — đáy, phía dưới)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "导游",
        "audioPinyin": "dǎoyóu",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "领 (lãnh)",
          "确 (chính xác)",
          "处 (nơi)",
          "导 (dẫn)"
        ],
        "answer": "导 (dẫn)",
        "explanation": "Từ đọc là 「导游」 (dǎoyóu — hướng dẫn viên), chứa chữ 导 (dǎo — dẫn, hướng dẫn)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "菊花",
        "audioPinyin": "júhuā",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "菊 (hoa cúc)",
          "社 (xã hội)",
          "丑 (xấu)",
          "片 (miếng)"
        ],
        "answer": "菊 (hoa cúc)",
        "explanation": "Từ đọc là 「菊花」 (júhuā — hoa cúc), chứa chữ 菊 (jú — hoa cúc)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "请 ___ 窗户关上，外面刮大风了。",
        "prompt": "Điền giới từ xử lý tân ngữ:",
        "options": [
          "把",
          "被",
          "比",
          "离"
        ],
        "answer": "把",
        "explanation": "Câu chữ 把: 把 + 窗户 + 关上."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我的手机 ___ 弟弟拿走了。",
        "prompt": "Điền giới từ bị động:",
        "options": [
          "被",
          "把",
          "给",
          "向"
        ],
        "answer": "被",
        "explanation": "Điện thoại bị em trai cầm đi → câu chữ 被."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这么多饺子，我一个人吃 ___ 。",
        "prompt": "Bổ ngữ khả năng 'ăn không hết nổi':",
        "options": [
          "不完",
          "没完",
          "得完",
          "不完了"
        ],
        "answer": "不完",
        "explanation": "吃不完 = ăn không hết nổi."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "汉语 ___ 学 ___ 有意思。",
        "prompt": "Cấu trúc 'càng… càng…':",
        "options": [
          "越…越",
          "越来越",
          "不仅…而且",
          "只要…就"
        ],
        "answer": "越…越",
        "explanation": "越 + V + 越 + Tính từ."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「田」 (tián) trong từ 「田野」 có nghĩa là gì?",
        "options": [
          "dẫn, hướng dẫn",
          "ruộng",
          "thay thế, thời đại",
          "đá"
        ],
        "answer": "ruộng",
        "explanation": "田 (tián, âm Hán Việt: Điền) nghĩa là 'ruộng'. Ví dụ: 夏天绿油油的稻田真好看。 (Mùa hè cánh đồng lúa xanh mướt thật đẹp mắt.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「木」 (mù) trong từ 「木头」 có nghĩa là gì?",
        "options": [
          "bậc, cấp",
          "gỗ, cây",
          "chiếu, chỗ ngồi",
          "ngã, đổ, rót"
        ],
        "answer": "gỗ, cây",
        "explanation": "木 (mù, âm Hán Việt: Mộc) nghĩa là 'gỗ, cây'. Ví dụ: 这张木桌非常结实。 (Chiếc bàn gỗ này rất chắc chắn.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「猪」 (zhū) trong từ 「猪肉」 có nghĩa là gì?",
        "options": [
          "kẻ thù, đối lập",
          "lợn, heo",
          "chết",
          "lưỡi"
        ],
        "answer": "lợn, heo",
        "explanation": "猪 (zhū, âm Hán Việt: Trư) nghĩa là 'lợn, heo'. Ví dụ: 这只粉红色的小猪很可爱。 (Chú heo con màu hồng này rất đáng yêu.)."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Hãy đặt quyển sách lên bàn.\"",
        "tokens": [
          "桌子上",
          "把书",
          "请",
          "放在"
        ],
        "answer": "请把书放在桌子上",
        "explanation": "请 + 把 + Tân ngữ (书) + 放在 + Địa điểm (桌子上)."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Quả táo bị em trai ăn rồi.\"",
        "tokens": [
          "吃了",
          "苹果",
          "弟弟",
          "被"
        ],
        "answer": "苹果被弟弟吃了",
        "explanation": "Chủ ngữ chịu tác động (苹果) + 被 + 弟弟 + 吃了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Trời ngày càng lạnh rồi.\"",
        "tokens": [
          "冷了",
          "天气",
          "越来越"
        ],
        "answer": "天气越来越冷了",
        "explanation": "Chủ ngữ + 越来越 + Tính từ + 了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tôi đã làm xong bài tập rồi.\"",
        "tokens": [
          "写完了",
          "作业",
          "已经",
          "我"
        ],
        "answer": "我已经写完了作业",
        "explanation": "我 + 已经 + 写完了 + 作业."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Bạn uống trà hay uống nước?\"",
        "tokens": [
          "喝水",
          "喝茶",
          "你",
          "还是"
        ],
        "answer": "你喝茶还是喝水",
        "explanation": "Câu hỏi lựa chọn: 你 + 喝茶 + 还是 + 喝水."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Hôm nay lạnh hơn hôm qua nhiều.\"",
        "tokens": [
          "冷得多",
          "昨天",
          "今天",
          "比"
        ],
        "answer": "今天比昨天冷得多",
        "explanation": "A (今天) + 比 + B (昨天) + 冷得多."
      }
    ]
  },
  {
    "id": "hsk3-exam-2",
    "level": 3,
    "number": 2,
    "title": "Đề 02 — Điều kiện 只要/只有 & Thời điểm 刚/就要",
    "maxScore": 300,
    "passScore": 180,
    "durationMin": 25,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "下个星期我就要参加HSK三级考试了，现在每天都在认真复习。",
        "audioPinyin": "Xià gè xīngqī wǒ jiùyào cānjiā HSK sānjí kǎoshì le, xiànzài měitiān dōu zài rènzhēn fùxí.",
        "prompt": "Tuần sau nhân vật sắp làm gì?",
        "options": [
          "Đi du lịch",
          "Thi HSK cấp 3",
          "Tốt nghiệp đại học",
          "Chuyển nhà"
        ],
        "answer": "Thi HSK cấp 3",
        "explanation": "'下个星期我就要参加HSK三级考试了'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "只要每天坚持练写十五分钟汉字，三个月后就能看到明显进步。",
        "audioPinyin": "Zhǐyào měitiān jiānchí liànxiě shíwǔ fēnzhōng Hànzì, sān gè yuè hòu jiù néng kàndào míngxiǎn jìnbù.",
        "prompt": "Mỗi ngày cần kiên trì luyện viết bao lâu?",
        "options": [
          "5 phút",
          "15 phút",
          "1 tiếng",
          "2 tiếng"
        ],
        "answer": "15 phút",
        "explanation": "'每天坚持练写十五分钟汉字'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "刚才谁给你打电话了？——是王经理，他说下午的会议改到三点了。",
        "audioPinyin": "Gāngcái shéi gěi nǐ dǎ diànhuà le? Shì Wáng jīnglǐ, tā shuō xiàwǔ de huìyì gǎidào sān diǎn le.",
        "prompt": "Cuộc họp buổi chiều được đổi sang mấy giờ?",
        "options": [
          "1 giờ",
          "2 giờ",
          "3 giờ",
          "4 giờ"
        ],
        "answer": "3 giờ",
        "explanation": "'会议改到三点了'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "这家餐厅不仅菜好吃，而且服务员也非常热情。",
        "audioPinyin": "Zhè jiā cāntīng bùjǐn cài hǎochī, érqiě fúwùyuán yě fēicháng rèqíng.",
        "prompt": "Người nói đánh giá quán ăn này thế nào?",
        "options": [
          "Đồ ăn ngon nhưng phục vụ kém",
          "Vừa ngon vừa phục vụ rất nhiệt tình",
          "Rất đắt",
          "Xa nhà"
        ],
        "answer": "Vừa ngon vừa phục vụ rất nhiệt tình",
        "explanation": "'不仅菜好吃，而且服务员也非常热情'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "低头",
        "audioPinyin": "dītóu",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "低 (thấp)",
          "鹅 (ngỗng)",
          "巾 (khăn)",
          "并 (và)"
        ],
        "answer": "低 (thấp)",
        "explanation": "Từ đọc là 「低头」 (dītóu — cúi đầu), chứa chữ 低 (dī — thấp)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "相反",
        "audioPinyin": "xiāngfǎn",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "反 (ngược lại)",
          "验 (kiểm tra)",
          "团 (nhóm)",
          "夜 (đêm)"
        ],
        "answer": "反 (ngược lại)",
        "explanation": "Từ đọc là 「相反」 (xiāngfǎn — trái ngược), chứa chữ 反 (fǎn — ngược lại)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "社会",
        "audioPinyin": "shèhuì",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "夜 (đêm)",
          "田 (ruộng)",
          "社 (xã hội)",
          "父 (cha)"
        ],
        "answer": "社 (xã hội)",
        "explanation": "Từ đọc là 「社会」 (shèhuì — xã hội), chứa chữ 社 (shè — xã hội, tổ chức)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "___ 坚持每天复习，就能考过HSK。",
        "prompt": "Điền cặp điều kiện với 就:",
        "options": [
          "只要",
          "只有",
          "虽然",
          "不仅"
        ],
        "answer": "只要",
        "explanation": "Cặp cố định: 只要…就…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "只有多练习，口语 ___ 能提高。",
        "prompt": "Điền phó từ đi cặp với 只有:",
        "options": [
          "才",
          "就",
          "再",
          "又"
        ],
        "answer": "才",
        "explanation": "Cặp cố định: 只有…才…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "下个月我们 ___ 毕业了！",
        "prompt": "Có mốc thời gian cụ thể 下个月 dùng:",
        "options": [
          "就要",
          "快要",
          "刚才",
          "刚刚"
        ],
        "answer": "就要",
        "explanation": "Trước có mốc thời gian cụ thể chỉ dùng 就要…了."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "___ 谁在门口找你呢？",
        "prompt": "Đứng trước chủ ngữ 谁 chỉ có thể dùng:",
        "options": [
          "刚才",
          "刚",
          "快要",
          "已经"
        ],
        "answer": "刚才",
        "explanation": "刚才 là danh từ thời gian, đứng đầu câu trước chủ ngữ được."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「森」 (sēn) trong từ 「森林」 có nghĩa là gì?",
        "options": [
          "tre, trúc",
          "đào",
          "rừng rậm",
          "thỏ"
        ],
        "answer": "rừng rậm",
        "explanation": "森 (sēn, âm Hán Việt: Sâm) nghĩa là 'rừng rậm'. Ví dụ: 森林里住着许多小动物。 (Trong rừng rậm có rất nhiều động vật nhỏ sinh sống.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「嘴」 (zuǐ) trong từ 「嘴巴」 có nghĩa là gì?",
        "options": [
          "cổ, xưa",
          "sinh mệnh",
          "miệng",
          "lãnh, nhận"
        ],
        "answer": "miệng",
        "explanation": "嘴 (zuǐ, âm Hán Việt: Chủy) nghĩa là 'miệng'. Ví dụ: 读拼音时要注意嘴型。 (Khi đọc Pinyin cần chú ý khẩu hình miệng.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「鹅」 (é) trong từ 「天鹅」 có nghĩa là gì?",
        "options": [
          "mơ",
          "rừng rậm",
          "ngược lại",
          "ngỗng"
        ],
        "answer": "ngỗng",
        "explanation": "鹅 (é, âm Hán Việt: Nga) nghĩa là 'ngỗng'. Ví dụ: 湖里有两只美丽的天鹅。 (Trong hồ có hai chú thiên nga xinh đẹp.)."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Chỉ cần cố gắng thì nhất định thành công.\"",
        "tokens": [
          "就会成功",
          "努力",
          "只要"
        ],
        "answer": "只要努力就会成功",
        "explanation": "Cặp điều kiện 只要…就…"
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Chỉ có nói nhiều mới nâng cao được.\"",
        "tokens": [
          "才能提高",
          "多说",
          "只有"
        ],
        "answer": "只有多说才能提高",
        "explanation": "Cặp điều kiện duy nhất 只有…才…"
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Vừa nãy thầy giáo tìm cậu đấy.\"",
        "tokens": [
          "找你",
          "刚才",
          "老师"
        ],
        "answer": "刚才老师找你",
        "explanation": "刚才 đứng đầu câu trước chủ ngữ 老师."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tháng sau chúng ta sắp nghỉ lễ rồi.\"",
        "tokens": [
          "放假了",
          "下个月",
          "就要",
          "我们"
        ],
        "answer": "下个月我们就要放假了",
        "explanation": "Có mốc thời gian cụ thể 下个月 → dùng 就要…了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Cậu ấy vừa hát vừa nhảy.\"",
        "tokens": [
          "一边跳舞",
          "他",
          "一边唱歌"
        ],
        "answer": "他一边唱歌一边跳舞",
        "explanation": "Chủ ngữ + 一边 V1 + 一边 V2."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Quả dưa hấu này vừa to vừa ngọt.\"",
        "tokens": [
          "又甜",
          "这个西瓜",
          "又大"
        ],
        "answer": "这个西瓜又大又甜",
        "explanation": "Chủ ngữ + 又 Adj1 + 又 Adj2."
      }
    ]
  },
  {
    "id": "hsk3-exam-3",
    "level": 3,
    "number": 3,
    "title": "Đề 03 — Lựa chọn 还是/或者 & Song song 一边…一边",
    "maxScore": 300,
    "passScore": 180,
    "durationMin": 25,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "你喝绿茶还是喝红茶？——都可以，我其实更喜欢菊花茶。",
        "audioPinyin": "Nǐ hē lǜchá háishi hē hóngchá? Dōu kěyǐ, wǒ qíshí gèng xǐhuan júhuāchá.",
        "prompt": "Người trả lời thực ra thích trà gì hơn?",
        "options": [
          "Trà xanh",
          "Hồng trà",
          "Trà hoa cúc",
          "Trà sữa"
        ],
        "answer": "Trà hoa cúc",
        "explanation": "'我其实更喜欢菊花茶'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "他一边听中文广播，一边在公园里散步。",
        "audioPinyin": "Tā yìbiān tīng Zhōngwén guǎngbō, yìbiān zài gōngyuán lǐ sànbù.",
        "prompt": "Anh ấy đang làm hai việc gì cùng lúc?",
        "options": [
          "Vừa ăn vừa xem TV",
          "Vừa nghe đài tiếng Trung vừa đi dạo",
          "Vừa đọc sách vừa hát",
          "Vừa chạy vừa nói chuyện"
        ],
        "answer": "Vừa nghe đài tiếng Trung vừa đi dạo",
        "explanation": "'一边听中文广播，一边在公园里散步'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "箱子太重了，我一个人搬不动，你能帮我一下吗？",
        "audioPinyin": "Xiāngzi tài zhòng le, wǒ yí gè rén bānbudòng, nǐ néng bāng wǒ yíxià ma?",
        "prompt": "Tại sao người nói cần giúp đỡ?",
        "options": [
          "Vali bị hỏng",
          "Vali quá nặng bê một mình không nổi",
          "Quên chìa khóa vali",
          "Muốn mua vali mới"
        ],
        "answer": "Vali quá nặng bê một mình không nổi",
        "explanation": "'太重了，我一个人搬不动' (bổ ngữ khả năng)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "妈妈从超市买回来很多新鲜的蔬菜和水果。",
        "audioPinyin": "Māma cóng chāoshì mǎi huílái hěn duō xīnxiān de shūcài hé shuǐguǒ.",
        "prompt": "Mẹ đã mua mang về thứ gì?",
        "options": [
          "Quần áo và giày",
          "Rau củ và hoa quả tươi",
          "Sách và bút",
          "Bàn và ghế"
        ],
        "answer": "Rau củ và hoa quả tươi",
        "explanation": "'买回来很多新鲜的蔬菜和水果'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "烤鸭",
        "audioPinyin": "kǎoyā",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "鸭 (vịt)",
          "梨 (lê)",
          "民 (người dân)",
          "昏 (hoàng hôn)"
        ],
        "answer": "鸭 (vịt)",
        "explanation": "Từ đọc là 「烤鸭」 (kǎoyā — vịt quay), chứa chữ 鸭 (yā — vịt)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "水果刀",
        "audioPinyin": "shuǐguǒdāo",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "刀 (dao)",
          "未 (chưa)",
          "民 (người dân)",
          "切 (cắt)"
        ],
        "answer": "刀 (dao)",
        "explanation": "Từ đọc là 「水果刀」 (shuǐguǒdāo — dao gọt hoa quả), chứa chữ 刀 (dāo — dao)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "自由",
        "audioPinyin": "zìyóu",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "之 (của)",
          "并 (và)",
          "由 (do)",
          "晨 (buổi sáng sớm)"
        ],
        "answer": "由 (do)",
        "explanation": "Từ đọc là 「自由」 (zìyóu — tự do), chứa chữ 由 (yóu — do, bởi)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "你喜欢喝茶 ___ 喝咖啡？",
        "prompt": "Câu hỏi lựa chọn A hay B dùng:",
        "options": [
          "还是",
          "或者",
          "而且",
          "并且"
        ],
        "answer": "还是",
        "explanation": "Câu hỏi lựa chọn bắt buộc dùng 还是."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "喝茶 ___ 喝咖啡都可以。",
        "prompt": "Câu trần thuật nêu lựa chọn dùng:",
        "options": [
          "或者",
          "还是",
          "但是",
          "虽然"
        ],
        "answer": "或者",
        "explanation": "Câu trần thuật nêu lựa chọn dùng 或者."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他 ___ 听音乐 ___ 做作业。",
        "prompt": "Làm 2 việc cùng lúc:",
        "options": [
          "一边…一边",
          "又…又",
          "先…再",
          "越…越"
        ],
        "answer": "一边…一边",
        "explanation": "一边 V1 一边 V2 = vừa làm V1 vừa làm V2."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "秋天到了，天气 ___ 凉快了。",
        "prompt": "Thay đổi tăng tiến theo thời gian:",
        "options": [
          "越来越",
          "越…越",
          "更加越",
          "越来越很"
        ],
        "answer": "越来越",
        "explanation": "越来越 + Tính từ (không dùng 很)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「彩」 (cǎi) trong từ 「精彩」 có nghĩa là gì?",
        "options": [
          "binh sĩ, học giả",
          "màu sắc, rực rỡ",
          "giống",
          "khăn"
        ],
        "answer": "màu sắc, rực rỡ",
        "explanation": "彩 (cǎi, âm Hán Việt: Thải) nghĩa là 'màu sắc, rực rỡ'. Ví dụ: 雨后天边出现了彩虹。 (Sau cơn mưa phía chân trời xuất hiện cầu vồng.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「似」 (sì) trong từ 「似乎」 có nghĩa là gì?",
        "options": [
          "giống",
          "thỏ",
          "khiến, làm cho",
          "nóng bức"
        ],
        "answer": "giống",
        "explanation": "似 (sì, âm Hán Việt: Tự) nghĩa là 'giống'. Ví dụ: 这两个字长得非常相似。 (Hai chữ này trông rất giống nhau.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「史」 (shǐ) trong từ 「历史」 có nghĩa là gì?",
        "options": [
          "lịch sử",
          "mà, còn",
          "đáy, phía dưới",
          "vách, tường"
        ],
        "answer": "lịch sử",
        "explanation": "史 (shǐ, âm Hán Việt: Sử) nghĩa là 'lịch sử'. Ví dụ: 中国有着悠久的历史。 (Trung Quốc có lịch sử lâu đời.)."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Xin hãy đóng cửa sổ lại.\"",
        "tokens": [
          "关上",
          "请",
          "窗户",
          "把"
        ],
        "answer": "请把窗户关上",
        "explanation": "请 + 把 + 窗户 + 关上."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Cái cốc bị mèo con làm hỏng rồi.\"",
        "tokens": [
          "打坏了",
          "杯子",
          "被小猫"
        ],
        "answer": "杯子被小猫打坏了",
        "explanation": "Câu bị động chữ 被."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Chữ nhỏ quá tôi nhìn không rõ.\"",
        "tokens": [
          "看不清楚",
          "字太小了",
          "我"
        ],
        "answer": "字太小了我看不清楚",
        "explanation": "Bổ ngữ khả năng phủ định 看不清楚."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Cửa hàng này không những rẻ mà còn ngon.\"",
        "tokens": [
          "而且好吃",
          "这家店",
          "不仅便宜"
        ],
        "answer": "这家店不仅便宜而且好吃",
        "explanation": "Cặp tăng tiến 不仅…而且…"
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Mưa càng rơi càng to rồi.\"",
        "tokens": [
          "越大了",
          "雨",
          "越下"
        ],
        "answer": "雨越下越大了",
        "explanation": "Chủ ngữ (雨) + 越下 + 越大 + 了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tôi vừa mới về đến nhà.\"",
        "tokens": [
          "回到家",
          "刚",
          "我"
        ],
        "answer": "我刚回到家",
        "explanation": "Phó từ 刚 đứng ngay trước động từ 回到家."
      }
    ]
  },
  {
    "id": "hsk3-exam-4",
    "level": 3,
    "number": 4,
    "title": "Đề 04 — Bổ ngữ kết quả, Xu hướng & Tăng tiến",
    "maxScore": 300,
    "passScore": 180,
    "durationMin": 25,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "雨越下越大，我们先到旁边的茶馆里休息一会儿吧。",
        "audioPinyin": "Yǔ yuè xià yuè dà, wǒmen xiān dào pángbiān de cháguǎn lǐ xiūxi yíhuìr ba.",
        "prompt": "Họ quyết định làm gì khi trời mưa ngày càng to?",
        "options": [
          "Chạy về nhà ngay",
          "Vào quán trà bên cạnh nghỉ một lát",
          "Mua ô mới",
          "Gọi taxi"
        ],
        "answer": "Vào quán trà bên cạnh nghỉ một lát",
        "explanation": "'先到旁边的茶馆里休息一会儿吧'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "只有认真听课、按时完成作业，才能考出好成绩。",
        "audioPinyin": "Zhǐyǒu rènzhēn tīngkè, ànshí wánchéng zuòyè, cái néng kǎochū hǎo chéngjì.",
        "prompt": "Theo người nói, điều kiện cần để thi điểm cao là gì?",
        "options": [
          "Nghe giảng chăm chỉ và làm bài tập đúng hạn",
          "Chỉ cần đọc lướt trước khi thi",
          "Đi du lịch nhiều",
          "Không cần làm bài tập"
        ],
        "answer": "Nghe giảng chăm chỉ và làm bài tập đúng hạn",
        "explanation": "'只有认真听课、按时完成作业，才能考出好成绩'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我的电脑刚才突然关机了，幸好文件已经保存好了。",
        "audioPinyin": "Wǒ de diànnǎo gāngcái tūrán guānjī le, xìnghǎo wénjiàn yǐjīng bǎocúnhǎo le.",
        "prompt": "Tài liệu trên máy tính có bị mất không?",
        "options": [
          "Bị mất hết rồi",
          "May mắn đã lưu xong rồi",
          "Chưa kịp viết",
          "Đã in ra giấy"
        ],
        "answer": "May mắn đã lưu xong rồi",
        "explanation": "'幸好文件已经保存好了'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "我刚从越南回到北京，给大家带了一些咖啡和特产。",
        "audioPinyin": "Wǒ gāng cóng Yuènán huídào Běijīng, gěi dàjiā dài le yìxiē kāfēi hé tèchǎn.",
        "prompt": "Nhân vật mang quà gì về cho mọi người?",
        "options": [
          "Trà xanh và bánh bao",
          "Cà phê và đặc sản",
          "Hoa quả và kẹo",
          "Sách và tranh"
        ],
        "answer": "Cà phê và đặc sản",
        "explanation": "'带了一些咖啡和特产'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "金色",
        "audioPinyin": "jīnsè",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "而 (mà)",
          "研 (nghiên cứu)",
          "并 (và)",
          "金 (vàng)"
        ],
        "answer": "金 (vàng)",
        "explanation": "Từ đọc là 「金色」 (jīnsè — màu vàng kim), chứa chữ 金 (jīn — vàng, kim loại)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "土地",
        "audioPinyin": "tǔdì",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "土 (đất)",
          "荷 (hoa sen)",
          "指 (chỉ)",
          "田 (ruộng)"
        ],
        "answer": "土 (đất)",
        "explanation": "Từ đọc là 「土地」 (tǔdì — đất đai), chứa chữ 土 (tǔ — đất)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "奋斗",
        "audioPinyin": "fèndòu",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "研 (nghiên cứu)",
          "夜 (đêm)",
          "治 (trị)",
          "斗 (cái phễu / dòu: đấu)"
        ],
        "answer": "斗 (cái phễu / dòu: đấu)",
        "explanation": "Từ đọc là 「奋斗」 (fèndòu — phấn đấu), chứa chữ 斗 (dǒu — cái phễu / dòu: đấu)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "他 ___ 会说英语，而且会说汉语。",
        "prompt": "Cấu trúc tăng tiến 'không những… mà còn…':",
        "options": [
          "不仅",
          "虽然",
          "如果",
          "只要"
        ],
        "answer": "不仅",
        "explanation": "Cặp cố định: 不仅…而且…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "外面下雪了，快进 ___ 暖和一下吧！",
        "prompt": "Bạn ở TRONG nhà mời khách vào:",
        "options": [
          "来",
          "去",
          "起",
          "下"
        ],
        "answer": "来",
        "explanation": "Hướng tiến về phía người nói dùng 进来."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我终于找 ___ 了那把钥匙！",
        "prompt": "Bổ ngữ kết quả 'tìm thấy':",
        "options": [
          "到",
          "完",
          "错",
          "走"
        ],
        "answer": "到",
        "explanation": "找到 = tìm thấy."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "这道题我写 ___ 了，马上改过来。",
        "prompt": "Bổ ngữ kết quả 'viết sai':",
        "options": [
          "错",
          "对",
          "见",
          "住"
        ],
        "answer": "错",
        "explanation": "写错 = viết sai."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「灰」 (huī) trong từ 「灰色」 có nghĩa là gì?",
        "options": [
          "khăn",
          "ruộng",
          "màu xám, tro",
          "nghiên cứu"
        ],
        "answer": "màu xám, tro",
        "explanation": "灰 (huī, âm Hán Việt: Hôi) nghĩa là 'màu xám, tro'. Ví dụ: 我买了一条灰色的裤子。 (Tôi mua một chiếc quần màu xám.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「指」 (zhǐ) trong từ 「手指」 có nghĩa là gì?",
        "options": [
          "kéo",
          "chỉ, ngón tay",
          "hoa cúc",
          "lóe, chớp"
        ],
        "answer": "chỉ, ngón tay",
        "explanation": "指 (zhǐ, âm Hán Việt: Chỉ) nghĩa là 'chỉ, ngón tay'. Ví dụ: 请看我指的方向。 (Hãy nhìn theo hướng tôi chỉ.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「响」 (xiǎng) trong từ 「影响」 có nghĩa là gì?",
        "options": [
          "vang, kêu",
          "ấm áp",
          "màu cam, quả cam",
          "thay thế, thời đại"
        ],
        "answer": "vang, kêu",
        "explanation": "响 (xiǎng, âm Hán Việt: Hưởng) nghĩa là 'vang, kêu'. Ví dụ: 电话响了，快去接吧。 (Điện thoại reo rồi, mau ra nghe đi.)."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Xin hãy vào trong phòng ngồi.\"",
        "tokens": [
          "坐吧",
          "请进",
          "房间来"
        ],
        "answer": "请进房间来坐吧",
        "explanation": "Bổ ngữ xu hướng với tân ngữ địa điểm: 进 + 房间 + 来."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Con chim nhỏ bay ra ngoài rồi.\"",
        "tokens": [
          "飞出去了",
          "那只",
          "小鸟"
        ],
        "answer": "那只小鸟飞出去了",
        "explanation": "Chủ ngữ + 飞 + 出去 + 了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Nhiều cơm thế tôi ăn không hết.\"",
        "tokens": [
          "吃不完",
          "这么多饭",
          "我"
        ],
        "answer": "这么多饭我吃不完",
        "explanation": "Bổ ngữ khả năng phủ định 吃不完."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Đi tàu hoặc đi máy bay đều được.\"",
        "tokens": [
          "都可以",
          "坐火车",
          "或者坐飞机"
        ],
        "answer": "坐火车或者坐飞机都可以",
        "explanation": "Câu trần thuật lựa chọn dùng 或者."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tôi đã sửa xong chữ viết sai rồi.\"",
        "tokens": [
          "改好了",
          "错字",
          "我把"
        ],
        "answer": "我把错字改好了",
        "explanation": "Câu chữ 把 + bổ ngữ kết quả 改好了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Trước tiên đọc bài, sau đó luyện viết.\"",
        "tokens": [
          "再练写字",
          "先读课文",
          "然后"
        ],
        "answer": "先读课文然后再练写字",
        "explanation": "Trình tự 先…然后再…"
      }
    ]
  },
  {
    "id": "hsk3-exam-5",
    "level": 3,
    "number": 5,
    "title": "Đề 05 — Tổng hợp chuẩn cấu trúc HSK 3 (3.0)",
    "maxScore": 300,
    "passScore": 180,
    "durationMin": 25,
    "questions": [
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "先刷牙洗脸，再吃早饭，然后骑车去学校，这就是我每天的早晨。",
        "audioPinyin": "Xiān shuāyá xǐliǎn, zài chī zǎofàn, ránhòu qíchē qù xuéxiào, zhè jiùshì wǒ měitiān de zǎochén.",
        "prompt": "Nhân vật đi học bằng gì?",
        "options": [
          "Đi bộ",
          "Đạp xe (骑车)",
          "Đi tàu điện ngầm",
          "Đi xe buýt"
        ],
        "answer": "Đạp xe (骑车)",
        "explanation": "'然后骑车去学校'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "这个地方变化真大，我几乎认不出来了！",
        "audioPinyin": "Zhège dìfang biànhuà zhēn dà, wǒ jīhū rènbuchūlái le!",
        "prompt": "Người nói cảm thấy nơi này thế nào?",
        "options": [
          "Không thay đổi gì",
          "Thay đổi lớn đến mức suýt không nhận ra",
          "Rất nhỏ",
          "Quá cũ kỹ"
        ],
        "answer": "Thay đổi lớn đến mức suýt không nhận ra",
        "explanation": "'变化真大，我几乎认不出来了'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "周末我打算去图书馆看书，或者和朋友去爬山。",
        "audioPinyin": "Zhōumò wǒ dǎsuàn qù túshūguǎn kànshū, huòzhě hé péngyou qù páshān.",
        "prompt": "Cuối tuần nhân vật có kế hoạch gì?",
        "options": [
          "Đi làm thêm",
          "Đọc sách ở thư viện hoặc đi leo núi",
          "Ở nhà ngủ cả ngày",
          "Đi bệnh viện"
        ],
        "answer": "Đọc sách ở thư viện hoặc đi leo núi",
        "explanation": "'去图书馆看书，或者和朋友去爬山'."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "你把那封信寄出去了吗？——早就寄出去了，放心吧。",
        "audioPinyin": "Nǐ bǎ nà fēng xìn jìchūqù le ma? Zǎojiù jìchūqù le, fàngxīn ba.",
        "prompt": "Bức thư đã được gửi đi chưa?",
        "options": [
          "Chưa gửi",
          "Đã gửi đi từ lâu rồi",
          "Làm mất rồi",
          "Ngày mai mới gửi"
        ],
        "answer": "Đã gửi đi từ lâu rồi",
        "explanation": "'早就寄出去了' = gửi đi từ sớm rồi."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "竞争",
        "audioPinyin": "jìngzhēng",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "治 (trị)",
          "究 (nghiên cứu)",
          "丑 (xấu)",
          "争 (tranh giành)"
        ],
        "answer": "争 (tranh giành)",
        "explanation": "Từ đọc là 「竞争」 (jìngzhēng — cạnh tranh), chứa chữ 争 (zhēng — tranh giành)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "农民",
        "audioPinyin": "nóngmín",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "农 (nông nghiệp)",
          "无 (không có)",
          "棕 (màu nâu)",
          "低 (thấp)"
        ],
        "answer": "农 (nông nghiệp)",
        "explanation": "Từ đọc là 「农民」 (nóngmín — nông dân), chứa chữ 农 (nóng — nông nghiệp)."
      },
      {
        "section": "listening",
        "type": "mcq",
        "audioText": "桃子",
        "audioPinyin": "táozi",
        "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
        "options": [
          "桃 (đào)",
          "松 (cây thông)",
          "轻 (nhẹ)",
          "并 (và)"
        ],
        "answer": "桃 (đào)",
        "explanation": "Từ đọc là 「桃子」 (táozi — quả đào), chứa chữ 桃 (táo — đào)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我把全部生词都记 ___ 了！",
        "prompt": "Bổ ngữ kết quả 'nhớ kỹ/chắc':",
        "options": [
          "住",
          "见",
          "开",
          "走"
        ],
        "answer": "住",
        "explanation": "记住 = ghi nhớ chắc chắn."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "老师讲的话我听 ___ 懂。",
        "prompt": "Bổ ngữ khả năng 'nghe hiểu':",
        "options": [
          "得",
          "的",
          "地",
          "着"
        ],
        "answer": "得",
        "explanation": "听得懂 = nghe hiểu được."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "请大家站 ___ 来迎接老师。",
        "prompt": "Bổ ngữ xu hướng 'đứng dậy':",
        "options": [
          "起",
          "下",
          "出",
          "回"
        ],
        "answer": "起",
        "explanation": "站起来 = đứng dậy."
      },
      {
        "section": "reading",
        "type": "mcq",
        "sentence": "我先吃早饭，___ 再去学校。",
        "prompt": "Trình tự thời gian 'trước tiên… sau đó…':",
        "options": [
          "然后",
          "因为",
          "虽然",
          "但是"
        ],
        "answer": "然后",
        "explanation": "先…然后再… = trước tiên… sau đó mới…"
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「使」 (shǐ) trong từ 「使用」 có nghĩa là gì?",
        "options": [
          "khiến, làm cho",
          "tre, trúc",
          "người dân",
          "trận, đợt"
        ],
        "answer": "khiến, làm cho",
        "explanation": "使 (shǐ, âm Hán Việt: Sử) nghĩa là 'khiến, làm cho'. Ví dụ: 请正确使用这个词语。 (Hãy sử dụng từ ngữ này thật chính xác.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「丑」 (chǒu) trong từ 「丑小鸭」 có nghĩa là gì?",
        "options": [
          "kẻ thù, đối lập",
          "và, lại còn",
          "xấu",
          "cắt, thiết tha"
        ],
        "answer": "xấu",
        "explanation": "丑 (chǒu, âm Hán Việt: Sửu) nghĩa là 'xấu'. Ví dụ: 丑小鸭最后变成了白天鹅。 (Vịt con xấu xí cuối cùng đã biến thành thiên nga trắng.)."
      },
      {
        "section": "reading",
        "type": "mcq",
        "prompt": "Chữ Hán 「寒」 (hán) trong từ 「寒冷」 có nghĩa là gì?",
        "options": [
          "lạnh, rét",
          "binh sĩ, học giả",
          "do, bởi",
          "miệng"
        ],
        "answer": "lạnh, rét",
        "explanation": "寒 (hán, âm Hán Việt: Hàn) nghĩa là 'lạnh, rét'. Ví dụ: 寒假我们打算去旅游。 (Kỳ nghỉ đông chúng tôi dự định đi du lịch.)."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tôi đã ghi nhớ hết 500 chữ Hán rồi.\"",
        "tokens": [
          "记住了",
          "五百个汉字",
          "我把",
          "都"
        ],
        "answer": "我把五百个汉字都记住了",
        "explanation": "我把 + Tân ngữ + 都 + 记住了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tiếng Hán của cậu ngày càng lưu loát.\"",
        "tokens": [
          "流利了",
          "越来越",
          "你的汉语"
        ],
        "answer": "你的汉语越来越流利了",
        "explanation": "Chủ ngữ + 越来越 + 流利了."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Cái bàn nặng quá tôi bê không nổi.\"",
        "tokens": [
          "搬不动",
          "桌子太重",
          "我"
        ],
        "answer": "桌子太重我搬不动",
        "explanation": "Bổ ngữ khả năng 搬不动."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Mẹ từ chợ mua mang về rất nhiều táo.\"",
        "tokens": [
          "很多苹果",
          "妈妈",
          "买回来"
        ],
        "answer": "妈妈买回来很多苹果",
        "explanation": "Động từ + bổ ngữ xu hướng 买回来 + Tân ngữ."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Bức thư đã bị gió thổi bay rồi.\"",
        "tokens": [
          "吹走了",
          "信",
          "被风"
        ],
        "answer": "信被风吹走了",
        "explanation": "Câu bị động chữ 被."
      },
      {
        "section": "writing",
        "type": "order",
        "prompt": "Sắp xếp các từ thành câu chuẩn: \"Tôi gọi điện cho bố ngay bây giờ.\"",
        "tokens": [
          "打电话",
          "现在",
          "给爸爸",
          "我"
        ],
        "answer": "我现在给爸爸打电话",
        "explanation": "我 + Thời gian (现在) + 给爸爸 + 打电话."
      }
    ]
  }
];
