import { GrammarPoint } from './grammar';

/** 15 additional deep interactive HSK 3.0 grammar lessons (expanding total from 30 -> 45 interactive lessons!) */
export const EXTRA_GRAMMAR_DATA: GrammarPoint[] = [
  // ==================== EXTRA HSK 1 (5 bài: 31-35) ====================
  {
    id: 'hsk1-approx-numbers',
    level: 1,
    order: 31,
    title: 'Số ước lượng chuẩn HSK 3.0: 多 (hơn), 几 (vài), 左右 (khoảng)',
    pattern: 'Số chẵn chục + 多 + Lượng từ  |  Số < 10 + Lượng từ + 多  |  Số + Lượng từ + 左右',
    summary: 'Cách nói "hơn 20 tuổi", "hơn 3 tiếng", "khoảng 10 phút" cực chuẩn trong HSK 1 (3.0).',
    explanation:
      '• Vị trí chữ 多 (duō — hơn/lẻ): Nếu số tròn chục (10, 20, 50, 100), đặt 多 TRƯỚC lượng từ (二十多岁 — hơn 20 tuổi, 一百多块 — hơn 100 tệ). Nếu số nhỏ dưới 10 (1–9), đặt 多 SAU lượng từ (三个多小时 — hơn 3 tiếng đồng hồ).\n• 左右 (zuǒyòu — khoảng chừng): đặt SAU cả cụm Số + Lượng từ (十分钟左右 — khoảng 10 phút).',
    vnTip:
      'Cực kỳ dễ nhầm vị trí 多! Nhớ mẹo: Số TO (10, 20, 100) → 多 đứng TRƯỚC lượng từ (二十多个人); Số NHỎ (1–9) → 多 đứng SAU lượng từ (两个多月).',
    relatedChars: ['多', '几', '左', '右', '十', '百'],
    examples: [
      { zh: '我爷爷今年七十多岁了。', py: 'Wǒ yéye jīnnián qīshí duō suì le.', vi: 'Ông nội tôi năm nay hơn 70 tuổi rồi.', highlight: '七十多岁' },
      { zh: '我学汉语学了一年多了。', py: 'Wǒ xué Hànyǔ xué le yì nián duō le.', vi: 'Tôi học tiếng Hán được hơn 1 năm rồi.', highlight: '一年多' },
      { zh: '从我家到学校走路十五分钟左右。', py: 'Cóng wǒ jiā dào xuéxiào zǒulù shíwǔ fēnzhōng zuǒyòu.', vi: 'Từ nhà tôi đi bộ đến trường khoảng 15 phút.', highlight: '十五分钟左右' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Cách nói chuẩn cho "hơn 2 tiếng đồng hồ":',
        sentence: '这部电影长 ___ 。',
        pinyinHint: 'Zhè bù diànyǐng cháng ___ .',
        options: ['两个多小时', '两多个小时', '多两个小时', '两个小时左右多'],
        answer: '两个多小时',
        explanation: 'Số nhỏ hơn 10 (两) → 多 đặt SAU lượng từ 个: 两个多小时.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Trong lớp có hơn 30 học sinh."',
        tokens: ['学生', '班里有', '三十多个'],
        answer: '班里有三十多个学生',
        explanation: 'Số tròn chục 三十 → 多 đặt trước lượng từ 个 (三十多个).',
      },
    ],
  },
  {
    id: 'hsk1-v-not-v',
    level: 1,
    order: 32,
    title: 'Câu hỏi chính phản (V不V / Adj不Adj / 有没有)',
    pattern: 'Chủ ngữ + Động từ + 不 + Động từ?  |  Chủ ngữ + 有没有 + Tân ngữ?',
    summary: 'Hỏi Có/Không tự nhiên bằng cách ghép dạng khẳng định và phủ định — KHÔNG dùng 吗!',
    explanation:
      'Thay vì đặt 吗 ở cuối câu, người Trung rất hay đặt câu hỏi bằng cách lặp khẳng định + phủ định: 是不是 (có phải không), 去不去 (có đi không), 好不好 (có được không), 有没有 (có hay không), 忙不忙 (có bận không). Với từ 2 âm tiết (喜欢, 高兴), có thể rút gọn âm tiết đầu: 喜不喜欢 / 高不高兴!',
    vnTip:
      'QUY TẮC THÉP: Đã dùng câu hỏi chính phản (去不去 / 是不是) thì TUYỆT ĐỐI KHÔNG thêm 吗 ở cuối câu!',
    relatedChars: ['是', '不', '有', '没', '去', '忙'],
    examples: [
      { zh: '你明天去不去学校？', py: 'Nǐ míngtiān qù bu qù xuéxiào?', vi: 'Ngày mai bạn có đi học không?', highlight: '去不去' },
      { zh: '你有没有时间帮我一下？', py: 'Nǐ yǒu méiyǒu shíjiān bāng wǒ yíxià?', vi: 'Bạn có thời gian giúp tôi một chút không?', highlight: '有没有' },
      { zh: '你喜不喜欢喝中国茶？', py: 'Nǐ xǐ bu xǐhuan hē Zhōngguó chá?', vi: 'Bạn có thích uống trà Trung Quốc không?', highlight: '喜不喜欢' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn câu hỏi chính phản ĐÚNG ngữ pháp:',
        sentence: '今天天气 ___ ？',
        pinyinHint: 'Jīntiān tiānqì ___ ?',
        options: ['冷不冷', '冷不冷吗', '冷没冷', '不冷冷'],
        answer: '冷不冷',
        explanation: 'Câu hỏi chính phản với tính từ dùng Adj + 不 + Adj và không thêm 吗.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bạn có phải là người Việt Nam không?"',
        tokens: ['越南人', '是不是', '你'],
        answer: '你是不是越南人',
        explanation: 'Chủ ngữ (你) + 是不是 + Danh từ (越南人).',
      },
    ],
  },
  {
    id: 'hsk1-v-yixia',
    level: 1,
    order: 33,
    title: 'Động từ + 一下 (Làm thử một chút / nói nhẹ nhàng lịch sự)',
    pattern: 'Động từ + 一下 (+ Tân ngữ)',
    summary: 'Làm cho lời nhờ vả, đề nghị trở nên cực kỳ mềm mại và lịch sự.',
    explanation:
      'Đặt 一下 (yíxià) ngay sau động từ diễn tả hành động diễn ra trong thời gian ngắn, nhẹ nhàng hoặc mang tính thử nghiệm ("một chút, một lát"): 看一下 (xem một chút), 等一下 (đợi một lát), 介绍一下 (giới thiệu một chút), 问一下 (hỏi thăm một chút).',
    vnTip:
      'So sánh: "你等我！" (Nghe hơi gắt) → "请等我一下！" (Xin đợi tôi một lát nhé — cực lịch sự!).',
    relatedChars: ['一', '下', '看', '等', '问', '用'],
    examples: [
      { zh: '请等我一下，我马上就来。', py: 'Qǐng děng wǒ yíxià, wǒ mǎshàng jiù lái.', vi: 'Xin đợi tôi một chút, tôi tới ngay.', highlight: '等我一下' },
      { zh: '我可以看一下你的新书吗？', py: 'Wǒ kěyǐ kàn yíxià nǐ de xīn shū ma?', vi: 'Tôi có thể xem qua quyển sách mới của bạn một chút không?', highlight: '看一下' },
      { zh: '请问一下，车站怎么走？', py: 'Qǐngwèn yíxià, chēzhàn zěnme zǒu?', vi: 'Xin hỏi thăm một chút, bến xe đi lối nào ạ?', highlight: '问一下' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền cụm lịch sự: "Tôi muốn nghỉ ngơi một chút."',
        sentence: '我累了，想休息 ___ 。',
        pinyinHint: 'Wǒ lèi le, xiǎng xiūxi ___ .',
        options: ['一下', '一点', '一些', '一半'],
        answer: '一下',
        explanation: 'Động từ (休息) + 一下 diễn tả làm hành động đó trong chốc lát.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bạn nghe thử bài hát này một chút đi."',
        tokens: ['这首歌', '听一下', '你'],
        answer: '你听一下这首歌',
        explanation: 'Chủ ngữ (你) + V一下 (听一下) + Tân ngữ (这首歌).',
      },
    ],
  },
  {
    id: 'hsk1-haiyou-he',
    level: 1,
    order: 34,
    title: 'Liên kết danh từ 和 (và), 还有 (còn có) & Phó từ 都 (đều)',
    pattern: 'A 和 B + 都 + V  |  A，还有 B',
    summary: 'Nối nhiều sự vật tự nhiên và tránh lỗi dùng 和 để nối hai câu hoàn chỉnh.',
    explanation:
      '• 和 (hé) chủ yếu nối 2 DANH TỪ hoặc cụm danh từ (我和妈妈, 苹果和香蕉), KHÔNG dùng để nối hai mệnh đề có động từ riêng biệt!\n• 还有 (háiyǒu — còn có thêm): bổ sung thông tin ở cuối danh sách.\n• 都 (dōu — đều) LUÔN đứng TRƯỚC động từ/tính từ và dùng cho đối tượng số nhiều đứng phía trước nó.',
    vnTip:
      'Sai kinh điển: "我喜欢看书和我喜欢听音乐" → Đừng dùng 和 nối 2 câu! Hãy sửa: "我喜欢看书，也喜欢听音乐。"',
    relatedChars: ['和', '还', '有', '都', '也', '全'],
    examples: [
      { zh: '我和妹妹都很喜欢小猫。', py: 'Wǒ hé mèimei dōu hěn xǐhuan xiǎomāo.', vi: 'Tôi và em gái đều rất thích mèo con.', highlight: '和…都' },
      { zh: '桌上有茶、水，还有新鲜的苹果。', py: 'Zhuōshàng yǒu chá, shuǐ, háiyǒu xīnxiān de píngguǒ.', vi: 'Trên bàn có trà, nước, còn có táo tươi nữa.', highlight: '还有' },
      { zh: '这些汉字我都记住了。', py: 'Zhèxiē Hànzì wǒ dōu jìzhù le.', vi: 'Những chữ Hán này tôi đều nhớ hết rồi.', highlight: '都' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng: "Cả nhà chúng tôi ___ thích ăn dưa hấu."',
        sentence: '我们全家 ___ 喜欢吃西瓜。',
        pinyinHint: 'Wǒmen quánjiā ___ xǐhuan chī xīguā.',
        options: ['都', '和', '还', '把'],
        answer: '都',
        explanation: '都 (đều) đặt ngay trước động từ 喜欢 để bao quát chủ ngữ số nhiều 我们全家.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Trong cặp có sách, còn có bút."',
        tokens: ['还有笔', '书包里有书，'],
        answer: '书包里有书，还有笔',
        explanation: 'Liệt kê bổ sung ở vế sau dùng 还有.',
      },
    ],
  },
  {
    id: 'hsk1-youdianr-yidianr',
    level: 1,
    order: 35,
    title: 'Phân biệt 有点儿 (hơi — chê nhẹ) và 一点儿 (một chút — số lượng)',
    pattern: '有点儿 + Tính từ (hơi…)  vs  Động từ / Tính từ + 一点儿',
    summary: 'Cặp từ dễ nhầm nhất HSK 1–2 (3.0) chỉ khác nhau đúng vị trí đứng!',
    explanation:
      '• 有点儿 (yǒudiǎnr — hơi): đứng TRƯỚC tính từ, thường mang sắc thái hơi không hài lòng/than nhẹ (今天有点儿冷 — Hôm nay hơi lạnh; 这件衣服有点儿大 — Chiếc áo này hơi rộng).\n• 一点儿 (yìdiǎnr — một chút): đứng SAU động từ (喝一点儿茶 — uống một chút trà) hoặc SAU tính từ (便宜一点儿 — rẻ hơn một chút; 说慢一点儿 — nói chậm chút).',
    vnTip:
      'Mẹo nhớ trong 1 giây: TRƯỚC tính từ → 有点儿 (有点儿累); SAU động từ/tính từ → 一点儿 (吃一点儿 / 快一点儿)!',
    relatedChars: ['有', '一', '点', '儿', '冷', '慢'],
    examples: [
      { zh: '今天工作太忙了，我有点儿累。', py: 'Jīntiān gōngzuò tài máng le, wǒ yǒudiǎnr lèi.', vi: 'Hôm nay công việc bận quá, tôi hơi mệt.', highlight: '有点儿累' },
      { zh: '请说慢一点儿，我没听清。', py: 'Qǐng shuō màn yìdiǎnr, wǒ méi tīngqīng.', vi: 'Xin nói chậm lại một chút, tôi nghe chưa rõ.', highlight: '慢一点儿' },
      { zh: '我会说一点儿汉语。', py: 'Wǒ huì shuō yìdiǎnr Hànyǔ.', vi: 'Tôi biết nói một chút tiếng Hán.', highlight: '一点儿汉语' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng: "Đôi giày này hơi đắt."',
        sentence: '这双鞋 ___ 贵。',
        pinyinHint: 'Zhè shuāng xié ___ guì.',
        options: ['有点儿', '一点儿', '一下', '一些'],
        answer: '有点儿',
        explanation: 'Đứng TRƯỚC tính từ 贵 với ý hơi không ưng dùng 有点儿.',
      },
      {
        type: 'fill',
        promptVi: 'Điền đúng: "Hôm nay ấm hơn hôm qua một chút."',
        sentence: '今天比昨天暖和 ___ 。',
        pinyinHint: 'Jīntiān bǐ zuótiān nuǎnhuo ___ .',
        options: ['一点儿', '有点儿', '太', '非常'],
        answer: '一点儿',
        explanation: 'Đứng SAU tính từ 暖和 trong câu so sánh dùng 一点儿.',
      },
    ],
  },

  // ==================== EXTRA HSK 2 (5 bài: 36-40) ====================
  {
    id: 'hsk2-verb-redup',
    level: 2,
    order: 36,
    title: 'Động từ lặp lại chuẩn HSK 2 (AA / A一A / A了A / ABAB)',
    pattern: '看看 / 看一看 / 看了看  |  休息休息 / 学习学习',
    summary: 'Diễn tả hành động ngắn, thoải mái, "thử làm xem sao" như người Trung bản địa.',
    explanation:
      '• Động từ 1 âm tiết: lặp dạng AA (看看, 听听, 试试), A一A (看一看, 想一想), hoặc quá khứ A了A (看了看 — nhìn qua một cái).\n• Động từ 2 âm tiết: lặp dạng ABAB (休息休息 — nghỉ ngơi một chút; 讨论讨论 — thảo luận xem; 练习练习 — luyện tập chút).',
    vnTip:
      'Đừng nhầm với tính từ! Động từ 2 âm tiết lặp kiểu ABAB (休息休息), còn tính từ 2 âm tiết mới lặp kiểu AABB (高高兴兴)!',
    relatedChars: ['看', '听', '想', '走', '试', '习'],
    examples: [
      { zh: '这道题我们一起讨论讨论吧。', py: 'Zhè dào tí wǒmen yìqǐ tǎolùn tǎolùn ba.', vi: 'Câu hỏi này chúng ta cùng thảo luận một chút nhé.', highlight: '讨论讨论' },
      { zh: '你先想一想，不用着急回答。', py: 'Nǐ xiān xiǎng yi xiǎng, búyòng zháojí huídá.', vi: 'Bạn cứ suy nghĩ chút đi, không cần vội trả lời.', highlight: '想一想' },
      { zh: '周末我打算去公园走走。', py: 'Zhōumò wǒ dǎsuàn qù gōngyuán zǒuzou.', vi: 'Cuối tuần tôi định ra công viên đi dạo chút.', highlight: '走走' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Dạng lặp lại ĐÚNG của động từ 2 âm tiết 练习 (luyện tập):',
        sentence: '每天早上我们都 ___ 发音。',
        pinyinHint: 'Měitiān zǎoshang wǒmen dōu ___ fāyīn.',
        options: ['练习练习', '练练习习', '练一习', '练习了一练习'],
        answer: '练习练习',
        explanation: 'Động từ 2 âm tiết lặp theo mẫu ABAB → 练习练习.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bạn xem qua quyển sách này một chút đi."',
        tokens: ['这本书吧', '看看', '你'],
        answer: '你看看这本书吧',
        explanation: 'Chủ ngữ (你) + Động từ lặp lại (看看) + Tân ngữ (这本书) + 吧.',
      },
    ],
  },
  {
    id: 'hsk2-adj-redup',
    level: 2,
    order: 37,
    title: 'Tính từ lặp lại (AA的 / AABB) & Trạng ngữ với 地 (de)',
    pattern: '胖胖的 / 长长的  |  高高兴兴地 / 认认真真地 + Động từ',
    summary: 'Tăng sắc thái sinh động, dễ thương khi miêu tả ngoại hình và cách thực hiện hành động.',
    explanation:
      '• Tính từ 1 âm tiết lặp lại AA + 的: 胖胖的 (tròn mũm mĩm), 长长的 (dài thượt), 甜甜的 (ngọt lịm).\n• Tính từ 2 âm tiết lặp lại AABB: 高兴 → 高高兴兴 (vui vẻ hớn hở), 认真 → 认认真真 (cực kỳ chăm chỉ), 干净 → 干干净净 (sạch bong kin kít).\n• Khi dùng tính từ/phó từ đứng TRƯỚC động từ để miêu tả cách thức làm việc, nối bằng trợ từ 地 (de): 认真地写字 (viết chữ một cách chăm chỉ).',
    vnTip:
      'Bí kíp phân biệt 3 chữ "de": 的 + Danh từ (红色的花); 地 + Động từ (开心地笑); Động từ + 得 + Đánh giá (笑得很开心)!',
    relatedChars: ['地', '认', '真', '高', '慢', '胖'],
    examples: [
      { zh: '兔子有长长的耳朵。', py: 'Tùzi yǒu chángcháng de ěrduo.', vi: 'Chú thỏ có đôi tai dài thật dài.', highlight: '长长的' },
      { zh: '孩子们高高兴兴地去公园玩。', py: 'Háizimen gāogāoxìngxìng de qù gōngyuán wán.', vi: 'Bọn trẻ vui vẻ hớn hở đi công viên chơi.', highlight: '高高兴兴地' },
      { zh: '房间收拾得干干净净。', py: 'Fángjiān shōushi de gāngānjìngjìng.', vi: 'Căn phòng được dọn dẹp sạch bong kin kít.', highlight: '干干净净' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng trợ từ trước động từ 学习:',
        sentence: '他每天都认真 ___ 学习汉字。',
        pinyinHint: 'Tā měitiān dōu rènzhēn ___ xuéxí Hànzì.',
        options: ['地', '的', '得', '了'],
        answer: '地',
        explanation: 'Miêu tả cách thức làm hành động (trước động từ 学习) dùng trạng ngữ 地.',
      },
      {
        type: 'fill',
        promptVi: 'Dạng lặp lại ĐÚNG của tính từ 2 âm tiết 清楚 (rõ ràng):',
        sentence: '老师讲得 ___ 。',
        pinyinHint: 'Lǎoshī jiǎng de ___ .',
        options: ['清清楚楚', '清楚清楚', '清一楚', '清了楚'],
        answer: '清清楚楚',
        explanation: 'Tính từ 2 âm tiết lặp lại theo dạng AABB → 清清楚楚.',
      },
    ],
  },
  {
    id: 'hsk2-duration-complement',
    level: 2,
    order: 38,
    title: 'Bổ ngữ thời lượng (Làm việc gì trong bao lâu)',
    pattern: 'Chủ ngữ + V + 了 + Thời lượng (+ 的) + Tân ngữ  |  V + Tân ngữ + V + 了 + Thời lượng',
    summary: 'Cách nói "Tôi đã học tiếng Trung 2 năm", "Tôi ngủ 8 tiếng" đúng chuẩn HSK 2–3.',
    explanation:
      'Khoảng thời gian kéo dài hành động (十分钟, 两个小时, 两年) LUÔN đặt SAU động từ! Nếu động từ mang tân ngữ (ví dụ 学汉语, 看书), ta có 2 cách nói chuẩn:\n1) Lặp động từ: 我学汉语学了两年了。\n2) Chèn thời lượng trước tân ngữ: 我学了两年(的)汉语了。',
    vnTip:
      'TUYỆT ĐỐI tránh đặt thời lượng ra cuối sau tân ngữ kiểu tiếng Việt! Sai: "我学汉语两年" → Đúng: "我学了两年汉语" hoặc "我学汉语学了两年"!',
    relatedChars: ['时', '年', '月', '天', '半', '刻'],
    examples: [
      { zh: '我每天晚上看半个小时书。', py: 'Wǒ měitiān wǎnshang kàn bàn gè xiǎoshí shū.', vi: 'Mỗi tối tôi đọc sách nửa tiếng đồng hồ.', highlight: '看半个小时书' },
      { zh: '他在北京住了三年了。', py: 'Tā zài Běijīng zhù le sān nián le.', vi: 'Anh ấy đã sống ở Bắc Kinh được 3 năm rồi (và vẫn đang sống).', highlight: '住了三年了' },
      { zh: '我等了你二十分钟！', py: 'Wǒ děng le nǐ èrshí fēnzhōng!', vi: 'Mình đợi cậu suốt 20 phút rồi đấy!', highlight: '等了你二十分钟' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn câu ĐÚNG cho "Tôi đã học tiếng Trung một năm":',
        sentence: '我 ___ 。',
        pinyinHint: 'Wǒ ___ .',
        options: ['学了一年中文', '学中文了一年', '一年学了中文', '学了中文一年'],
        answer: '学了一年中文',
        explanation: 'Thời lượng (一年) đặt giữa V了 và Tân ngữ (中文): 学了一年中文.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Tối qua tôi ngủ 8 tiếng."',
        tokens: ['八个小时', '昨天晚上', '我睡了'],
        answer: '昨天晚上我睡了八个小时',
        explanation: 'Thời điểm (昨天晚上) + Chủ ngữ + V了 (睡了) + Thời lượng (八个小时).',
      },
    ],
  },
  {
    id: 'hsk2-frequency-complement',
    level: 2,
    order: 39,
    title: 'Bổ ngữ động lượng (Số lần: 次, 遍, 下)',
    pattern: 'V + 了 / 过 + Số từ + 次 / 遍 + Tân ngữ (vật)  |  V + 了 / 过 + Đại từ + Số từ + 次',
    summary: 'Phân biệt chính xác 次 (số lần chung) và 遍 (từ đầu đến cuối một lượt trọn vẹn).',
    explanation:
      '• 次 (cì): đếm số lần xảy ra (去过两次中国 — đã đi Trung Quốc 2 lần).\n• 遍 (biàn): nhấn mạnh làm TRỌN VẸN TỪ ĐẦU ĐẾN CUỐI (这篇文章我读了三遍 — bài văn này tôi đọc suốt 3 lượt từ đầu tới cuối; 请再说一遍 — xin nói lại một lượt).\n• Lưu ý vị trí tân ngữ: nếu tân ngữ là đại từ nhân xưng (我, 你, 他), đặt đại từ TRƯỚC số lần (找过你两次); nếu là danh từ địa điểm/vật, đặt SAU số lần (去过两次北京).',
    vnTip:
      'Khi luyện viết chữ hay đọc bài khóa từ đầu đến cuối, dùng 遍 (写三遍 — viết 3 lượt; 听两遍 — nghe 2 lượt) chuẩn bản xứ hơn hẳn 次!',
    relatedChars: ['次', '过', '读', '写', '听', '找'],
    examples: [
      { zh: '每个新汉字我都写三遍。', py: 'Měi gè xīn Hànzì wǒ dōu xiě sān biàn.', vi: 'Mỗi chữ Hán mới tôi đều viết 3 lượt.', highlight: '三遍' },
      { zh: '我去过三次北京。', py: 'Wǒ qùguo sān cì Běijīng.', vi: 'Tôi đã từng đi Bắc Kinh 3 lần.', highlight: '三次北京' },
      { zh: '刚才老师找了你两次。', py: 'Gāngcái lǎoshī zhǎo le nǐ liǎng cì.', vi: 'Vừa nãy thầy giáo tìm cậu 2 lần đấy.', highlight: '找了你两次' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Đọc trọn vẹn bài khóa từ đầu đến cuối 2 lượt dùng lượng từ nào?',
        sentence: '请把这篇课文读两 ___ 。',
        pinyinHint: 'Qǐng bǎ zhè piān kèwén dú liǎng ___ .',
        options: ['遍', '本', '个', '张'],
        answer: '遍',
        explanation: '遍 nhấn mạnh thực hiện trọn vẹn từ đầu tới cuối một lượt.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp đúng vị trí đại từ: "Tôi đã gặp anh ấy hai lần."',
        tokens: ['两次', '见过', '我', '他'],
        answer: '我见过他两次',
        explanation: 'Tân ngữ là đại từ nhân xưng (他) phải đặt TRƯỚC số lần (两次): 见过他两次.',
      },
    ],
  },
  {
    id: 'hsk2-yi-jiu',
    level: 2,
    order: 40,
    title: 'Cấu trúc 一…就… (Hễ… là… / Vừa… liền…)',
    pattern: 'Chủ ngữ + 一 + V1 + 就 + V2  |  S1 + 一 + V1，S2 + 就 + V2',
    summary: 'Diễn tả 2 hành động nối tiếp sát nút nhau hoặc quy luật điều kiện tự nhiên.',
    explanation:
      'Cấu trúc 一…就… có 2 nghĩa cực kỳ hữu dụng:\n1) Vừa làm xong V1 là lập tức làm V2 ngay (我一回家就做饭 — Tôi vừa về tới nhà là nấu cơm ngay).\n2) Quy luật "Hễ cứ… là…" (我一喝咖啡就睡不着 — Tôi hễ uống cà phê là không ngủ được).',
    vnTip:
      'Nếu 2 vế CÙNG 1 chủ ngữ thì đặt chủ ngữ trước 一 (他一下课就回家); nếu 2 vế KHÁC chủ ngữ thì mỗi chủ ngữ đứng trước chữ của vế mình (天一黑，路灯就亮了).',
    relatedChars: ['一', '就', '回', '到', '看', '笑'],
    examples: [
      { zh: '我一到家就给你打电话。', py: 'Wǒ yí dàojiā jiù gěi nǐ dǎ diànhuà.', vi: 'Vừa về đến nhà tôi sẽ gọi điện cho bạn ngay.', highlight: '一…就' },
      { zh: '她一听见这个消息就笑了。', py: 'Tā yì tīngjiàn zhège xiāoxi jiù xiào le.', vi: 'Cô ấy vừa nghe tin này liền bật cười ngay.', highlight: '一…就' },
      { zh: '冬天一到，这里就下大雪。', py: 'Dōngtiān yí dào, zhèlǐ jiù xià dàxuě.', vi: 'Hễ mùa đông đến là ở đây lại có tuyết rơi dày.', highlight: '一…就' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Hoàn thành câu: "Vừa ra khỏi cửa thì trời đổ mưa."',
        sentence: '我 ___ 出门，天 ___ 下雨了。',
        pinyinHint: 'Wǒ ___ chūmén, tiān ___ xià yǔ le.',
        options: ['一…就', '因为…所以', '虽然…但是', '越…越'],
        answer: '一…就',
        explanation: 'Hai sự việc diễn ra nối tiếp ngay lập tức dùng cấu trúc 一…就…',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Cậu ấy vừa về nhà liền làm bài tập."',
        tokens: ['就写作业', '他', '一回家'],
        answer: '他一回家就写作业',
        explanation: 'Chủ ngữ (他) + 一 V1 (一回家) + 就 V2 (就写作业).',
      },
    ],
  },

  // ==================== EXTRA HSK 3 (5 bài: 41-45) ====================
  {
    id: 'hsk3-separable-verbs',
    level: 3,
    order: 41,
    title: 'Động từ ly hợp chuẩn HSK 3 (见面, 睡觉, 洗澡, 帮忙, 放假)',
    pattern: 'A + B (hợp)  ↔  A + 了 / 过 / Thời lượng / Tân ngữ + B (tách ra!)',
    summary: 'Hiểu bản chất động từ ly hợp để không bao giờ nói sai "见面他" hay "帮忙我"!',
    explanation:
      'Trong HSK 3.0 có nhóm Động từ ly hợp (离合词 — cấu tạo Động từ + Tân ngữ sẵn bên trong như 见面 gặp mặt, 睡觉 ngủ, 洗澡 tắm, 帮忙 giúp đỡ, 结婚 kết hôn, 唱歌 hát). Vì phía sau đã mang sẵn tân ngữ rồi nên:\n1) KHÔNG ĐƯỢC gắn trực tiếp thêm tân ngữ ở cuối (Sai: 见面你 / 帮忙我 → Đúng: 跟你见面 / 帮我的忙!).\n2) Khi thêm 了, 过, thời lượng hay số lần, phải TÁCH đôi chèn vào GIỮA: 见了一次面 (gặp mặt 1 lần), 睡了八个小时觉 (ngủ 8 tiếng), 洗个澡 (tắm một cái)!',
    vnTip:
      'Điểm bẫy số 1 của đề thi HSK 3! Nhớ bộ 5 từ hay ra thi nhất: 帮忙 (帮我一个忙), 见面 (跟朋友见面), 睡觉 (睡了个好觉), 洗澡 (洗个热水澡), 唱歌 (唱一首歌)!',
    relatedChars: ['见', '面', '澡', '忙', '唱', '假'],
    examples: [
      { zh: '我明天想跟老朋友见个面。', py: 'Wǒ míngtiān xiǎng gēn lǎo péngyou jiàn gè miàn.', vi: 'Ngày mai tôi muốn gặp mặt người bạn cũ.', highlight: '见个面' },
      { zh: '谢谢你帮了我这么大一个忙！', py: 'Xièxie nǐ bāng le wǒ zhème dà yí gè máng!', vi: 'Cảm ơn bạn đã giúp tôi một việc lớn đến vậy!', highlight: '帮了…忙' },
      { zh: '跑步回来，我去洗个澡吧。', py: 'Pǎobù huílái, wǒ qù xǐ gè zǎo ba.', vi: 'Chạy bộ về rồi, tôi đi tắm một cái nhé.', highlight: '洗个澡' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn câu ĐÚNG ngữ pháp với động từ ly hợp 帮忙:',
        sentence: '你能 ___ 吗？',
        pinyinHint: 'Nǐ néng ___ ma?',
        options: ['帮我一个忙', '帮忙我', '帮忙一个我', '我帮忙'],
        answer: '帮我一个忙',
        explanation: '帮忙 là động từ ly hợp, không mang tân ngữ trực tiếp phía sau — phải tách thành 帮我一个忙 (hoặc 帮我一下).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp chuẩn HSK 3: "Cuối tuần tôi gặp mặt bạn học."',
        tokens: ['见面', '周末', '跟同学', '我'],
        answer: '周末我跟同学见面',
        explanation: 'Dùng giới từ 跟 + Người + 见面 thay vì 见面同学.',
      },
    ],
  },
  {
    id: 'hsk3-non-interrogative',
    level: 3,
    order: 42,
    title: 'Đại từ nghi vấn dùng phi nghi vấn (谁都…, 什么也不…, 哪儿都…)',
    pattern: '谁 / 什么 / 哪儿 / 怎么 + 都 / 也 + Động từ / Tính từ',
    summary: 'Biến 谁, 什么, 哪儿 thành nghĩa "ai cũng…", "gì cũng không…", "đâu cũng…" cực đỉnh!',
    explanation:
      'Trong HSK 3, đại từ nghi vấn kết hợp với 都 hoặc 也 không còn để hỏi nữa mà mang nghĩa BAO QUÁT tuyệt đối (mọi / bất cứ… nào):\n• 谁都知道 (Ai cũng biết)\n• 什么都不怕 (Gì cũng không sợ)\n• 哪儿都很干净 (Chỗ nào cũng rất sạch sẽ)\n• 什么时候都可以 (Lúc nào cũng được).',
    vnTip:
      'Rất tự nhiên với tư duy tiếng Việt ("ai cũng biết", "cái gì cũng thích")! Chỉ nhớ đặt 都 hoặc 也 ngay trước động từ/tính từ nhé.',
    relatedChars: ['谁', '什', '么', '哪', '都', '也'],
    examples: [
      { zh: '这件事全班同学谁都知道。', py: 'Zhè jiàn shì quánbān tóngxué shéi dōu zhīdào.', vi: 'Chuyện này cả lớp ai cũng biết cả.', highlight: '谁都' },
      { zh: '他太累了，什么也不想吃。', py: 'Tā tài lèi le, shénme yě bù xiǎng chī.', vi: 'Anh ấy mệt quá, chẳng muốn ăn gì cả.', highlight: '什么也不' },
      { zh: '春天来了，公园里哪儿都很美。', py: 'Chūntiān lái le, gōngyuán lǐ nǎr dōu hěn měi.', vi: 'Mùa xuân đến rồi, trong công viên chỗ nào cũng đẹp.', highlight: '哪儿都' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng: "Cậu ấy chẳng sợ khó khăn gì cả."',
        sentence: '他勇敢极了，___ 都不怕。',
        pinyinHint: 'Tā yǒnggǎn jí le, ___ dōu bú pà.',
        options: ['什么', '哪儿', '几', '多'],
        answer: '什么',
        explanation: '什么都不怕 = cái gì cũng không sợ.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Cuốn sách này ai cũng thích đọc."',
        tokens: ['都喜欢看', '谁', '这本书'],
        answer: '这本书谁都喜欢看',
        explanation: 'Chủ đề (这本书) + 谁都 + 喜欢看.',
      },
    ],
  },
  {
    id: 'hsk3-lian-dou',
    level: 3,
    order: 43,
    title: 'Nhấn mạnh cực độ 连…都 / 也… (Đến cả… cũng…)',
    pattern: 'Chủ ngữ + 连 + [Trường hợp cực đoan] + 都 / 也 + V / 不 V',
    summary: 'Nhấn mạnh sự ngạc nhiên: "Đến cả trẻ con cũng biết", "Bận đến cơm cũng chưa kịp ăn".',
    explanation:
      'Đưa một ví dụ cực đoan nhất vào giữa 连 (lián) và 都 / 也 để nhấn mạnh mức độ cao hoặc sự bất ngờ. Phủ định đặt 不 / 没 sau 都 / 也: 连饭也没吃 (đến cả cơm cũng chưa ăn), 连一个字也没写错 (đến một chữ cũng không viết sai).',
    vnTip:
      'Cực hay dùng trong bài nói HSK 3 để tăng cảm xúc! Ví dụ: "他太聪明了，连最难的汉字都会写！" (Cậu ấy thông minh quá, đến cả chữ Hán khó nhất cũng biết viết!).',
    relatedChars: ['连', '都', '也', '没', '字', '懂'],
    examples: [
      { zh: '这道题太简单了，连小学生都会做。', py: 'Zhè dào tí tài jiǎndān le, lián xiǎoxuésheng dōu huì zuò.', vi: 'Câu này dễ quá, đến học sinh tiểu học cũng biết làm.', highlight: '连…都' },
      { zh: '他今天忙得连午饭也没吃。', py: 'Tā jīntiān máng de lián wǔfàn yě méi chī.', vi: 'Hôm nay anh ấy bận đến nỗi bữa trưa cũng chưa ăn.', highlight: '连…也没' },
      { zh: '我连一分钟也不想浪费。', py: 'Wǒ lián yì fēnzhōng yě bù xiǎng làngfèi.', vi: 'Tôi đến một phút cũng không muốn lãng phí.', highlight: '连…也不' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền cấu trúc nhấn mạnh: "Đến cả tên cậu ấy tôi cũng quên mất rồi."',
        sentence: '我 ___ 他的名字 ___ 忘了。',
        pinyinHint: 'Wǒ ___ tā de míngzi ___ wàng le.',
        options: ['连…都', '越…越', '一边…一边', '不仅…而且'],
        answer: '连…都',
        explanation: 'Nhấn mạnh trường hợp ngạc nhiên "đến cả… cũng…" dùng 连…都…',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Anh ấy đến cả tiếng Trung cũng nói rất lưu loát."',
        tokens: ['说得很流利', '连中文也', '他'],
        answer: '他连中文也说得很流利',
        explanation: 'Chủ ngữ (他) + 连 + 中文 + 也 + 说得很流利.',
      },
    ],
  },
  {
    id: 'hsk3-chule-yiwai',
    level: 3,
    order: 44,
    title: 'Cấu trúc 除了…以外，都 / 还 / 也… (Ngoài… ra)',
    pattern: '除了 A (以外)，… 都… (Loại trừ A)  vs  除了 A (以外)，… 还 / 也… (Bao gồm thêm cả A)',
    summary: 'Phân biệt chính xác "Ngoại trừ A ra thì tất cả đều..." và "Ngoài A ra còn có thêm...".',
    explanation:
      'Chỉ cần nhìn phó từ ở vế 2 là biết ngay nghĩa của 除了…以外:\n• Vế 2 dùng 都 (đều): LOẠI TRỪ A (除了小明以外，大家都去了 — Trừ Tiểu Minh ra thì mọi người đều đi).\n• Vế 2 dùng 还 / 也 (còn / cũng): BAO GỒM CẢ A (除了汉语以外，我还会说英语 — Ngoài tiếng Hán ra, tôi còn biết nói cả tiếng Anh).',
    vnTip:
      'Gặp đề thi HSK 3 hỏi "Tiểu Minh có đi không?" → Thấy 除了小明…都去了 → KHÔNG đi! Thấy 除了唱歌…还会跳舞 → Biết CẢ HAI!',
    relatedChars: ['外', '都', '还', '也', '以', '会'],
    examples: [
      { zh: '除了西瓜以外，我还喜欢吃葡萄。', py: 'Chúle xīguā yǐwài, wǒ hái xǐhuan chī pútao.', vi: 'Ngoài dưa hấu ra, tôi còn thích ăn nho nữa (thích cả 2).', highlight: '除了…以外，还' },
      { zh: '除了星期天以外，我每天都要上班。', py: 'Chúle xīngqītiān yǐwài, wǒ měitiān dōu yào shàngbān.', vi: 'Ngoại trừ Chủ nhật ra, ngày nào tôi cũng phải đi làm.', highlight: '除了…以外，都' },
      { zh: '除了他，全班同学都来参加了。', py: 'Chúle tā, quánbān tóngxué dōu lái cānjiā le.', vi: 'Trừ cậu ấy ra, cả lớp đều tới tham gia.', highlight: '除了…都' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Muốn diễn đạt "biết cả tiếng Trung LẪN tiếng Anh", vế 2 điền chữ nào?',
        sentence: '除了中文以外，她 ___ 会说英语。',
        pinyinHint: 'Chúle Zhōngwén yǐwài, tā ___ huì shuō Yīngyǔ.',
        options: ['还', '不', '才', '刚'],
        answer: '还',
        explanation: 'Dùng 还 (còn) ở vế sau để biểu thị bao gồm thêm cả đối tượng trong 除了.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Ngoài đọc sách ra, tôi cũng thích vẽ tranh."',
        tokens: ['也喜欢画画', '除了看书以外，', '我'],
        answer: '除了看书以外，我也喜欢画画',
        explanation: '除了 A 以外，+ Chủ ngữ + 也 + B.',
      },
    ],
  },
  {
    id: 'hsk3-wulun-dou',
    level: 3,
    order: 45,
    title: 'Câu điều kiện vô điều kiện 无论 / 不管…都… & Giới từ 对 / 关于',
    pattern: '无论 / 不管 + [A 还是 B / Từ nghi vấn]，Chủ ngữ + 都 / 也 + Kết quả',
    summary: 'Diễn đạt quyết tâm "Bất kể thế nào cũng…" và dùng chuẩn giới từ 对 (đối với) vs 关于 (về).',
    explanation:
      '• 无论 (wúlùn — trang trọng) / 不管 (bùguǎn — khẩu ngữ) + vế lựa chọn (晴天还是下雨 / 多难) + 都 / 也: "Bất kể thế nào thì kết quả vẫn không đổi".\n• 对 (duì — đối với ai/việc gì): 多喝水对身体好 (Uống nhiều nước tốt cho cơ thể).\n• 关于 (guānyú — về chủ đề gì): 一本关于历史的书 (Một quyển sách về lịch sử).',
    vnTip:
      'Sau 无论 / 不管 KHÔNG dùng một mệnh đề khẳng định đơn lẻ — luôn phải có lựa chọn (A还是B) hoặc từ nghi vấn (多难, 什么时候, 谁)!',
    relatedChars: ['无', '论', '管', '都', '对', '关', '于'],
    examples: [
      { zh: '不管刮风还是下雨，他每天都坚持跑步。', py: 'Bùguǎn guāfēng háishi xiàyǔ, tā měitiān dōu jiānchí pǎobù.', vi: 'Bất kể gió hay mưa, mỗi ngày anh ấy đều kiên trì chạy bộ.', highlight: '不管…都' },
      { zh: '无论汉字多难，我都要学会。', py: 'Wúlùn Hànzì duō nán, wǒ dōu yào xuéhuì.', vi: 'Dù chữ Hán có khó đến đâu tôi cũng quyết học cho biết.', highlight: '无论…都' },
      { zh: '每天运动对身体健康很有好处。', py: 'Měitiān yùndòng duì shēntǐ jiànkāng hěn yǒu hǎochù.', vi: 'Tập thể dục mỗi ngày rất có lợi đối với sức khỏe.', highlight: '对…有好处' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng: "Bất kể nóng hay lạnh, cửa hàng đều mở cửa đúng giờ."',
        sentence: '___ 天气热还是冷，商店 ___ 准时开门。',
        pinyinHint: '___ tiānqì rè háishi lěng, shāngdiàn ___ zhǔnshí kāimén.',
        options: ['不管…都', '因为…所以', '虽然…但是', '只要…才'],
        answer: '不管…都',
        explanation: 'Cặp cố định chỉ sự bất biến trước mọi điều kiện: 不管/无论…都…',
      },
      {
        type: 'fill',
        promptVi: 'Chọn giới từ đúng: "Tôi rất hứng thú đối với văn hóa Trung Quốc."',
        sentence: '我 ___ 中国文化非常感兴趣。',
        pinyinHint: 'Wǒ ___ Zhōngguó wénhuà fēicháng gǎn xìngqù.',
        options: ['对', '被', '把', '比'],
        answer: '对',
        explanation: 'Cấu trúc cố định: 对 + Sự vật + 感兴趣 (hứng thú đối với...).',
      },
    ],
  },
];
