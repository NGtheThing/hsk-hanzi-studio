export interface GrammarExample {
  zh: string;
  py: string;
  vi: string;
  highlight: string;
}

export interface GrammarExercise {
  type: 'fill' | 'order';
  promptVi: string;
  // For 'fill': sentence with ___ placeholder, options array, answer string
  sentence?: string;
  pinyinHint?: string;
  options?: string[];
  // For 'order': scrambled tokens array, answer string (joined without spaces)
  tokens?: string[];
  answer: string;
  explanation: string;
}

export interface GrammarPoint {
  id: string;
  level: 1 | 2 | 3;
  order: number;
  title: string;
  pattern: string;
  summary: string;
  explanation: string;
  vnTip: string;
  relatedChars: string[];
  examples: GrammarExample[];
  exercises: GrammarExercise[];
}

export const GRAMMAR_DATA: GrammarPoint[] = [
  // ==================== HSK 1 (10 bài) ====================
  {
    id: 'hsk1-shi-bu',
    level: 1,
    order: 1,
    title: 'Câu chữ 是 (là) & phủ định 不',
    pattern: 'Chủ ngữ + (不) 是 + Danh từ',
    summary: 'Giới thiệu danh tính, nghề nghiệp, quốc tịch và định nghĩa sự vật.',
    explanation:
      'Trong tiếng Trung, 是 (shì) dùng để nối chủ ngữ với danh từ. Để phủ định, đặt 不 (bù) ngay trước 是 tạo thành 不是 (bú shì — lưu ý biến điệu: 不 đọc thành thanh 2 "bú" khi đứng trước thanh 4!). Không dùng 是 trực tiếp trước tính từ đơn thuần như tiếng Anh.',
    vnTip:
      'Người Việt hay nói "Tôi là cao" -> KHÔNG dịch "我是高", mà phải nói "我很高" (dùng phó từ 很 thay cho 是 khi miêu tả tính từ).',
    relatedChars: ['是', '不', '我', '他', '她', '人'],
    examples: [
      { zh: '我是越南人。', py: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.', highlight: '是' },
      { zh: '他不是老师，他是学生。', py: 'Tā bú shì lǎoshī, tā shì xuésheng.', vi: 'Anh ấy không phải giáo viên, anh ấy là học sinh.', highlight: '不是' },
      { zh: '这是我的中文书。', py: 'Zhè shì wǒ de Zhōngwén shū.', vi: 'Đây là quyển sách tiếng Trung của tôi.', highlight: '是' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền từ thích hợp: "Cô ấy không phải bác sĩ."',
        sentence: '她 ___ 医生。',
        pinyinHint: 'Tā ___ yīshēng.',
        options: ['不是', '没有', '不', '没是'],
        answer: '不是',
        explanation: 'Phủ định của 是 luôn là 不是 (bú shì), không dùng 没是.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Anh ấy là bạn học tốt của tôi."',
        tokens: ['我的', '他', '好同学', '是'],
        answer: '他是我的好同学',
        explanation: 'Cấu trúc: Chủ ngữ (他) + 是 + Định ngữ (我的) + Danh từ (好同学).',
      },
    ],
  },
  {
    id: 'hsk1-ma-ne',
    level: 1,
    order: 2,
    title: 'Câu hỏi Có/Không với 吗 & hỏi tiếp với 呢',
    pattern: 'Câu trần thuật + 吗？ / Danh từ + 呢？',
    summary: 'Biến bất kỳ câu khẳng định nào thành câu hỏi Có/Không chỉ bằng chữ 吗.',
    explanation:
      'Đặt trợ từ nghi vấn 吗 (ma) ở cuối câu trần thuật để hỏi "phải không / không?". Không cần đảo ngữ như tiếng Anh! Còn 呢 (ne) đặt sau danh từ hoặc đại từ để hỏi ngược lại "còn ... thì sao?" hoặc hỏi vị trí "... đâu rồi?".',
    vnTip:
      'Không bao giờ dùng 吗 cùng với đại từ nghi vấn như 什么, 谁, 哪儿! Sai: "你叫什么名字吗？" -> Đúng: "你叫什么名字？".',
    relatedChars: ['吗', '呢', '你', '好', '吃', '去'],
    examples: [
      { zh: '你喜欢喝茶吗？', py: 'Nǐ xǐhuan hē chá ma?', vi: 'Bạn có thích uống trà không?', highlight: '吗' },
      { zh: '我很好，你呢？', py: 'Wǒ hěn hǎo, nǐ ne?', vi: 'Tôi rất khỏe, còn bạn thì sao?', highlight: '呢' },
      { zh: '我的手机呢？', py: 'Wǒ de shǒujī ne?', vi: 'Điện thoại của tôi đâu rồi?', highlight: '呢' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền trợ từ đúng: "Tôi muốn ăn táo, còn bạn thì sao?"',
        sentence: '我想吃苹果，你 ___ ？',
        pinyinHint: 'Wǒ xiǎng chī píngguǒ, nǐ ___ ?',
        options: ['吗', '呢', '吧', '了'],
        answer: '呢',
        explanation: 'Dùng 呢 sau đại từ 你 để hỏi ngược lại "còn bạn thì sao?".',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bạn là học sinh phải không?"',
        tokens: ['学生', '吗', '你', '是'],
        answer: '你是学生吗',
        explanation: 'Câu trần thuật 你是学生 + trợ từ nghi vấn 吗 ở cuối câu.',
      },
    ],
  },
  {
    id: 'hsk1-question-words',
    level: 1,
    order: 3,
    title: 'Đại từ nghi vấn: 什么, 谁, 哪, 几, 怎么',
    pattern: 'Giữ nguyên trật tự câu trần thuật, thay chỗ cần hỏi bằng từ nghi vấn',
    summary: 'Hỏi cái gì, ai, ở đâu, mấy và như thế nào cực kỳ dễ nhớ.',
    explanation:
      'Khác với tiếng Anh phải đưa What/Who/Where lên đầu câu, tiếng Trung GIỮ NGUYÊN trật tự câu khẳng định — vị trí câu trả lời nằm ở đâu thì đặt đại từ nghi vấn (什么 cái gì, 谁 ai, 哪儿 đâu, 几 mấy < 10, 怎么 thế nào) đúng vị trí đó!',
    vnTip:
      'Rất giống tiếng Việt! "Bạn ăn cái gì?" = "你吃什么？", "Bạn đi đâu?" = "你去哪儿？". Lưu ý 几 thường dùng cho số lượng nhỏ dưới 10 và bắt buộc có lượng từ đi kèm (几个人).',
    relatedChars: ['什', '么', '谁', '哪', '几', '怎'],
    examples: [
      { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?', highlight: '什么' },
      { zh: '那个女孩是谁？', py: 'Nà gè nǚhái shì shéi?', vi: 'Cô bé kia là ai?', highlight: '谁' },
      { zh: '这个汉字怎么写？', py: 'Zhège Hànzì zěnme xiě?', vi: 'Chữ Hán này viết như thế nào?', highlight: '怎么' },
      { zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?', highlight: '几' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền từ để hỏi: "Bạn là người nước nào?"',
        sentence: '你是 ___ 国人？',
        pinyinHint: 'Nǐ shì ___ guó rén?',
        options: ['哪', '谁', '怎么', '几'],
        answer: '哪',
        explanation: '哪 (nǎ) mang nghĩa "nào" -> 哪国人 (người nước nào).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Chữ này đọc như thế nào?"',
        tokens: ['读', '这个字', '怎么'],
        answer: '这个字怎么读',
        explanation: '怎么 đứng ngay trước động từ 读 để hỏi phương thức thực hiện.',
      },
    ],
  },
  {
    id: 'hsk1-de-measure',
    level: 1,
    order: 4,
    title: 'Định ngữ với 的 & Hệ thống Lượng từ cơ bản',
    pattern: 'Định ngữ + 的 + Danh từ  |  Số từ + Lượng từ + Danh từ',
    summary: 'Cách diễn đạt sở hữu, miêu tả danh từ và dùng đúng lượng từ (个, 本, 只, 条, 张, 件).',
    explanation:
      'Chữ 的 (de) nối phần bổ nghĩa (sở hữu, tính chất) với danh từ chính — LUÔN đặt phần miêu tả TRƯỚC danh từ chính. Khi đếm sự vật, bắt buộc phải có Lượng từ giữa Số từ và Danh từ: 个 (dùng chung), 本 (sách), 只 (động vật nhỏ), 条 (vật dài/cá/quần), 张 (giấy/bàn), 件 (áo/việc), 双 (đôi giày), 朵 (bông hoa).',
    vnTip:
      'Trật tự NGƯỢC với tiếng Việt! Tiếng Việt: "Sách [của tôi]" -> Tiếng Trung: "[我的] 书". Tiếng Việt: "Áo [màu đỏ]" -> Tiếng Trung: "[红色的] 衣服".',
    relatedChars: ['个', '本', '只', '条', '张', '件', '朵', '双'],
    examples: [
      { zh: '我有一本新书。', py: 'Wǒ yǒu yì běn xīn shū.', vi: 'Tôi có một quyển sách mới.', highlight: '本' },
      { zh: '树上有两只小鸟。', py: 'Shù shàng yǒu liǎng zhī xiǎo niǎo.', vi: 'Trên cây có hai chú chim nhỏ.', highlight: '只' },
      { zh: '她穿着一件红色的衣服。', py: 'Tā chuānzhe yí jiàn hóngsè de yīfu.', vi: 'Cô ấy đang mặc một chiếc áo màu đỏ.', highlight: '件' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn lượng từ đúng cho "một con cá":',
        sentence: '河里有一 ___ 鱼。',
        pinyinHint: 'Hé lǐ yǒu yì ___ yú.',
        options: ['条', '本', '张', '件'],
        answer: '条',
        explanation: '条 (tiáo) dùng cho vật thon dài như cá (鱼), sông (河), quần (裤子), con đường (路).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Quả táo màu đỏ rất ngọt."',
        tokens: ['苹果', '很甜', '红色的'],
        answer: '红色的苹果很甜',
        explanation: 'Tính từ + 的 (红色的) phải đứng TRƯỚC danh từ chính (苹果).',
      },
    ],
  },
  {
    id: 'hsk1-you-meiyou',
    level: 1,
    order: 5,
    title: 'Động từ 有 (có) & Phủ định 没有',
    pattern: 'Chủ ngữ + 有 / 没有 + Tân ngữ  |  Địa điểm + 有 + Danh từ',
    summary: 'Diễn đạt sở hữu ("tôi có...") và sự tồn tại ("ở đây có...").',
    explanation:
      '有 (yǒu) vừa mang nghĩa sở hữu (ai có cái gì) vừa mang nghĩa tồn tại (nơi nào có cái gì). Quy tắc VÀNG: phủ định của 有 LUÔN LÀ 没有 (méiyǒu) hoặc 没 (méi) — TUYỆT ĐỐI không bao giờ nói 不有!',
    vnTip:
      'Phân biệt nhanh 不 và 没: 不 dùng cho hiện tại/tương lai/thói quen và chữ 是; 没 dùng để phủ định 有 và hành động chưa xảy ra trong quá khứ.',
    relatedChars: ['有', '没', '里', '上', '多', '些'],
    examples: [
      { zh: '我有两个哥哥。', py: 'Wǒ yǒu liǎng gè gēge.', vi: 'Tôi có hai người anh trai.', highlight: '有' },
      { zh: '我今天没有时间。', py: 'Wǒ jīntiān méiyǒu shíjiān.', vi: 'Hôm nay tôi không có thời gian.', highlight: '没有' },
      { zh: '桌子上有一杯热茶。', py: 'Zhuōzi shàng yǒu yì bēi rè chá.', vi: 'Trên bàn có một tách trà nóng.', highlight: '有' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn từ phủ định đúng: "Trong túi không có tiền."',
        sentence: '包里 ___ 钱。',
        pinyinHint: 'Bāo lǐ ___ qián.',
        options: ['没有', '不有', '不是', '别有'],
        answer: '没有',
        explanation: 'Phủ định của 有 bắt buộc phải dùng 没有, không bao giờ dùng 不有.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Trong công viên có rất nhiều hoa."',
        tokens: ['很多花', '公园里', '有'],
        answer: '公园里有很多花',
        explanation: 'Câu tồn tại: Địa điểm (公园里) + 有 + Sự vật (很多花).',
      },
    ],
  },
  {
    id: 'hsk1-hen-tai',
    level: 1,
    order: 6,
    title: 'Câu vị ngữ tính từ với 很 & Cấu trúc cảm thán 太…了',
    pattern: 'Chủ ngữ + 很 / 非常 / 真 + Tính từ  |  太 + Tính từ + 了！',
    summary: 'Cách miêu tả tính chất tự nhiên như người bản xứ và thốt lên cảm thán.',
    explanation:
      'Khi tính từ làm vị ngữ trong câu khẳng định, tiếng Trung thường thêm 很 (hěn) vào trước tính từ để câu nghe tự nhiên (lúc này 很 mất bớt nghĩa "rất", chỉ mang tính đệm ngữ pháp; nếu bỏ 很 câu mang hàm ý so sánh). Cấu trúc 太 + Tính từ + 了 diễn tả mức độ cao hoặc cảm thán "quá đi mất!".',
    vnTip:
      'Khi muốn phủ định "không lạnh lắm", dùng 不太冷 (bú tài lěng — không thêm 了 ở cuối!).',
    relatedChars: ['很', '太', '真', '非', '常', '了'],
    examples: [
      { zh: '今天天气很冷。', py: 'Jīntiān tiānqì hěn lěng.', vi: 'Thời tiết hôm nay lạnh.', highlight: '很' },
      { zh: '这个西瓜太甜了！', py: 'Zhège xīguā tài tián le!', vi: 'Quả dưa hấu này ngọt quá đi!', highlight: '太…了' },
      { zh: '这个字不太难。', py: 'Zhège zì bú tài nán.', vi: 'Chữ này không khó lắm.', highlight: '不太' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Hoàn thành câu cảm thán: "Hôm nay nóng quá!"',
        sentence: '今天 ___ 热 ___ ！',
        pinyinHint: 'Jīntiān ___ rè ___ !',
        options: ['太...了', '很...了', '是...的', '不...吗'],
        answer: '太...了',
        explanation: 'Cấu trúc cảm thán chuẩn: 太 + Tính từ + 了!',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Cảnh đẹp ở đây rất đẹp."',
        tokens: ['很美', '这里', '的风景'],
        answer: '这里的风景很美',
        explanation: 'Chủ ngữ (这里的风景) + 很 + Tính từ (美), không dùng 是.',
      },
    ],
  },
  {
    id: 'hsk1-zai-location',
    level: 1,
    order: 7,
    title: 'Giới từ 在 & Các phương vị từ (上, 下, 里, 外, 前, 后, 左, 右)',
    pattern: 'Chủ ngữ + 在 + Địa điểm  |  Chủ ngữ + 在 + Địa điểm + Động từ',
    summary: 'Nói vị trí của người/vật và nơi diễn ra hành động.',
    explanation:
      '在 (zài) có 2 vai trò cực quan trọng: (1) Làm động từ chính: "ở tại đâu đó" (我在家); (2) Làm giới từ chỉ nơi diễn ra hành động: đặt cụm [在 + Địa điểm] TRƯỚC động từ! Phương vị từ (上 trên, 下 dưới, 里 trong, 外 ngoài, 前面 phía trước, 后面 phía sau, 左边 bên trái, 右边 bên phải) đặt SAU danh từ.',
    vnTip:
      'Cực kỳ chú ý trật tự câu! Tiếng Việt: "Tôi ăn cơm [ở nhà]" -> Tiếng Trung: "我 [在家] 吃饭" (Địa điểm LUÔN đứng trước động từ!).',
    relatedChars: ['在', '上', '下', '里', '外', '前', '后', '左', '右'],
    examples: [
      { zh: '小猫在椅子下面。', py: 'Xiǎo māo zài yǐzi xiàmiàn.', vi: 'Con mèo nhỏ ở dưới cái ghế.', highlight: '在…下面' },
      { zh: '我在学校学习中文。', py: 'Wǒ zài xuéxiào xuéxí Zhōngwén.', vi: 'Tôi học tiếng Trung ở trường.', highlight: '在学校' },
      { zh: '书店在银行的左边。', py: 'Shūdiàn zài yínháng de zuǒbiān.', vi: 'Hiệu sách ở bên trái ngân hàng.', highlight: '左边' },
    ],
    exercises: [
      {
        type: 'order',
        promptVi: 'Sắp xếp đúng trật tự tiếng Trung: "Bố đọc sách ở trong phòng."',
        tokens: ['看书', '爸爸', '在房间里'],
        answer: '爸爸在房间里看书',
        explanation: 'Trạng ngữ chỉ nơi chốn (在房间里) phải đứng TRƯỚC động từ (看书).',
      },
      {
        type: 'fill',
        promptVi: 'Điền phương vị từ: "Quyển sách ở trên bàn."',
        sentence: '书在桌子 ___ 。',
        pinyinHint: 'Shū zài zhuōzi ___ .',
        options: ['上', '在', '里头', '前'],
        answer: '上',
        explanation: 'Trên bề mặt của cái bàn dùng 桌子上 (hoặc 桌子上面).',
      },
    ],
  },
  {
    id: 'hsk1-modals',
    level: 1,
    order: 8,
    title: 'Động từ năng nguyện: 会, 能, 可以, 想, 要',
    pattern: 'Chủ ngữ + 会 / 能 / 可以 / 想 / 要 + Động từ',
    summary: 'Phân biệt chính xác "biết", "có thể", "muốn" và "cần/phải".',
    explanation:
      '• 会 (huì): biết kỹ năng thông qua học tập (会写汉字) hoặc sẽ xảy ra (明天会下雨).\n• 能 (néng): có năng lực hoặc điều kiện khách quan cho phép.\n• 可以 (kěyǐ): được phép (xin phép lịch sự).\n• 想 (xiǎng): muốn (nguyện vọng nhẹ nhàng).\n• 要 (yào): muốn/cần (quyết tâm mạnh hơn, gọi món) — phủ định của 要 khi mang nghĩa "không cần" là 不用 (búyòng), còn 不要 mang nghĩa "đừng!".',
    vnTip:
      'Nếu muốn nói "Tôi biết nói tiếng Trung" hãy dùng 我会说中文 (kỹ năng học được), không dùng 我知道说中文!',
    relatedChars: ['会', '能', '可', '以', '想', '要'],
    examples: [
      { zh: '我会写五百个汉字。', py: 'Wǒ huì xiě wǔbǎi gè Hànzì.', vi: 'Tôi biết viết 500 chữ Hán.', highlight: '会' },
      { zh: '我可以开一下窗户吗？', py: 'Wǒ kěyǐ kāi yíxià chuānghu ma?', vi: 'Tôi có thể mở cửa sổ một chút không?', highlight: '可以' },
      { zh: '我想去中国旅游。', py: 'Wǒ xiǎng qù Zhōngguó lǚyóu.', vi: 'Tôi muốn đi du lịch Trung Quốc.', highlight: '想' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn từ đúng để nói kỹ năng học được: "Em gái biết hát tiếng Trung."',
        sentence: '妹妹 ___ 唱中文歌。',
        pinyinHint: 'Mèimei ___ chàng Zhōngwén gē.',
        options: ['会', '知道', '认识', '有'],
        answer: '会',
        explanation: '会 diễn đạt kỹ năng có được nhờ học tập hoặc luyện tập.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Tôi muốn uống một ly trà nóng."',
        tokens: ['一杯热茶', '想', '我', '喝'],
        answer: '我想喝一杯热茶',
        explanation: 'Chủ ngữ (我) + Động từ năng nguyện (想) + Động từ (喝) + Tân ngữ (一杯热茶).',
      },
    ],
  },
  {
    id: 'hsk1-time-date',
    level: 1,
    order: 9,
    title: 'Cách nói Thời gian, Giờ giấc & Ngày tháng (Từ LỚN đến NHỎ)',
    pattern: 'Năm 年 + Tháng 月 + Ngày 日/号 + Buổi + Giờ 点 + Phút 分 (半/刻)',
    summary: 'Quy tắc vàng "Từ lớn đến nhỏ" cho mọi mốc thời gian trong tiếng Trung.',
    explanation:
      'Tiếng Trung luôn sắp xếp thời gian từ đơn vị LỚN nhất đến NHỎ nhất: Năm → Tháng → Ngày → Thứ → Buổi (早上/上午/中午/下午/晚上) → Giờ (点) → Phút (分 / 半 30 phút / 一刻 15 phút). Cụm thời gian đặt ở ĐẦU CÂU hoặc ngay SAU chủ ngữ (trước động từ!).',
    vnTip:
      'Trái ngược với tiếng Việt ("8 giờ sáng mai")! Tiếng Trung phải nói: "明天上午八点" (Ngày mai → buổi sáng → 8 giờ). Và 2 giờ phải nói 两点 (liǎng diǎn), không nói 二点!',
    relatedChars: ['年', '月', '日', '午', '早', '晚', '点', '半', '刻'],
    examples: [
      { zh: '现在是下午三点一刻。', py: 'Xiànzài shì xiàwǔ sān diǎn yí kè.', vi: 'Bây giờ là 3 giờ 15 phút chiều.', highlight: '三点一刻' },
      { zh: '我明天上午八点半去学校。', py: 'Wǒ míngtiān shàngwǔ bā diǎn bàn qù xuéxiào.', vi: '8 giờ rưỡi sáng mai tôi đến trường.', highlight: '明天上午八点半' },
      { zh: '今天是五月十日。', py: 'Jīntiān shì wǔyuè shírì.', vi: 'Hôm nay là ngày 10 tháng 5.', highlight: '五月十日' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Cách nói chuẩn cho "2 giờ 30 phút":',
        sentence: '现在 ___ 。',
        pinyinHint: 'Xiànzài ___ .',
        options: ['两点半', '二点半', '半两点', '二点刻'],
        answer: '两点半',
        explanation: 'Giờ "2 giờ" luôn dùng 两 (liǎng), "30 phút" dùng 半 (bàn).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Tối nay tôi ăn cơm lúc 7 giờ."',
        tokens: ['吃晚饭', '我', '七点', '今天晚上'],
        answer: '我今天晚上七点吃晚饭',
        explanation: 'Thời gian từ lớn đến nhỏ (今天晚上 → 七点) đặt trước động từ (吃晚饭).',
      },
    ],
  },
  {
    id: 'hsk1-ba-ya',
    level: 1,
    order: 10,
    title: 'Trợ từ ngữ khí cuối câu: 吧, 啊, 呀',
    pattern: 'Câu + 吧 (đề nghị/phỏng đoán)  |  Câu + 啊 / 呀 (cảm thán/thân mật)',
    summary: 'Làm câu tiếng Trung trở nên mềm mại, tự nhiên và giàu cảm xúc.',
    explanation:
      '• 吧 (ba): (1) Rủ rê, đề nghị nhẹ nhàng ("...nhé / đi thôi"); (2) Phỏng đoán ("chắc là...nhỉ?").\n• 啊 (a) / 呀 (ya): Dùng ở cuối câu cảm thán để tăng sắc thái ngạc nhiên, khen ngợi hoặc làm câu nói thân thiện hơn.',
    vnTip:
      'Thêm 吧 vào cuối câu mệnh lệnh giúp câu trở nên cực kỳ lịch sự thay vì ra lệnh khô khan: "坐！" (Ngồi!) → "请坐吧！" (Mời ngồi nhé!).',
    relatedChars: ['吧', '啊', '呀', '走', '好', '真'],
    examples: [
      { zh: '我们一起回家吧！', py: 'Wǒmen yìqǐ huíjiā ba!', vi: 'Chúng ta cùng về nhà nhé!', highlight: '吧' },
      { zh: '外面很冷吧？', py: 'Wàimiàn hěn lěng ba?', vi: 'Bên ngoài chắc lạnh lắm nhỉ?', highlight: '吧' },
      { zh: '这朵花真美呀！', py: 'Zhè duǒ huā zhēn měi ya!', vi: 'Bông hoa này đẹp quá đi nha!', highlight: '呀' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền trợ từ rủ rê: "Chúng ta đi uống trà nhé!"',
        sentence: '我们去喝茶 ___ ！',
        pinyinHint: 'Wǒmen qù hē chá ___ !',
        options: ['吧', '吗', '了', '的'],
        answer: '吧',
        explanation: '吧 ở cuối câu biểu thị lời đề nghị, rủ rê thân mật.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Hôm nay thật sự quá nóng đi!"',
        tokens: ['热啊', '今天', '真'],
        answer: '今天真热啊',
        explanation: 'Chủ ngữ (今天) + 真 + Tính từ (热) + trợ từ cảm thán (啊).',
      },
    ],
  },

  // ==================== HSK 2 (10 bài) ====================
  {
    id: 'hsk2-le',
    level: 2,
    order: 11,
    title: 'Trợ từ 了 — Hoàn thành động tác & Biến đổi trạng thái',
    pattern: 'V + 了 + Tân ngữ (đã hoàn thành)  |  Câu + 了 (tình huống mới thay đổi)',
    summary: 'Nắm vững 2 cách dùng quan trọng nhất của chữ 了 để không bị nhầm với thì quá khứ.',
    explanation:
      '• 了 1 (ngay sau động từ): hành động đã hoàn thành (我买了三个苹果 — Tôi đã mua 3 quả táo).\n• 了 2 (cuối câu): trạng thái mới xuất hiện hoặc thay đổi (下雨了 — Trời mưa rồi; 我二十岁了 — Tôi 20 tuổi rồi).\n• Phủ định của hành động đã xảy ra dùng 没(有) + V và BỎ 了 đi!',
    vnTip:
      'Lỗi kinh điển: "我没吃了" -> SAI! Đã dùng 没 thì phải bỏ 了: "我没吃" (Tôi chưa ăn).',
    relatedChars: ['了', '没', '已', '经', '完', '变'],
    examples: [
      { zh: '我早上吃了两个鸡蛋。', py: 'Wǒ zǎoshang chī le liǎng gè jīdàn.', vi: 'Sáng nay tôi đã ăn 2 quả trứng gà.', highlight: '吃了' },
      { zh: '天气变暖和了。', py: 'Tiānqì biàn nuǎnhuo le.', vi: 'Thời tiết trở nên ấm áp rồi.', highlight: '了' },
      { zh: '昨天我没去学校。', py: 'Zuótiān wǒ méi qù xuéxiào.', vi: 'Hôm qua tôi không đến trường.', highlight: '没去' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn câu phủ định ĐÚNG cho "Hôm qua tôi chưa đọc cuốn sách đó":',
        sentence: '昨天我 ___ 那本书。',
        pinyinHint: 'Zuótiān wǒ ___ nà běn shū.',
        options: ['没看', '没看了', '不看了', '看了没'],
        answer: '没看',
        explanation: 'Khi phủ định bằng 没 (méi), bắt buộc phải lược bỏ trợ từ 了.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bên ngoài trời mưa rồi."',
        tokens: ['下雨', '外面', '了'],
        answer: '外面下雨了',
        explanation: '了 ở cuối câu báo hiệu sự thay đổi trạng thái mới (trước chưa mưa, giờ đã mưa).',
      },
    ],
  },
  {
    id: 'hsk2-zhengzai-zhe',
    level: 2,
    order: 12,
    title: 'Tiếp diễn 正在…呢 & Trạng thái duy trì 着',
    pattern: 'Chủ ngữ + (正)在 + V + (呢)  |  V + 着 (trạng thái đang giữ nguyên)',
    summary: 'Phân biệt hành động đang diễn ra (正在) và trạng thái đang duy trì tĩnh (着).',
    explanation:
      '• 正在 + V + 呢 (hoặc 在 + V): nhấn mạnh hành động ĐỘNG đang diễn ra tại thời điểm nói (他在跑步 — Anh ấy đang chạy bộ).\n• V + 着 (zhe): nhấn mạnh kết quả trạng thái đang DUY TRÌ (门开着 — Cửa đang mở; 他手里拿着一本书 — Tay anh ấy đang cầm một cuốn sách). Còn dùng trong cấu trúc V1着 + V2 (làm V2 trong trạng thái V1: 笑着说 — vừa cười vừa nói).',
    vnTip:
      'Tiếng Việt đều dịch là "đang", nhưng nhớ mẹo: đang làm động tác -> 在/正在; đang ở nguyên trạng thái (mở, đóng, mặc, cầm, treo, ngồi) -> V + 着!',
    relatedChars: ['正', '在', '着', '呢', '开', '穿', '拿'],
    examples: [
      { zh: '他正在房间里写汉字呢。', py: 'Tā zhèngzài fángjiān lǐ xiě Hànzì ne.', vi: 'Cậu ấy đang viết chữ Hán trong phòng đấy.', highlight: '正在…呢' },
      { zh: '窗户开着，很凉快。', py: 'Chuānghu kāizhe, hěn liángkuai.', vi: 'Cửa sổ đang mở, rất mát mẻ.', highlight: '开着' },
      { zh: '她笑着对我说再见。', py: 'Tā xiàozhe duì wǒ shuō zàijiàn.', vi: 'Cô ấy mỉm cười nói tạm biệt với tôi.', highlight: '笑着' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền trợ từ trạng thái: "Trên tường đang treo một bức tranh."',
        sentence: '墙上挂 ___ 一幅画。',
        pinyinHint: 'Qiángshàng guà ___ yì fú huà.',
        options: ['着', '过', '的', '得'],
        answer: '着',
        explanation: '挂着 diễn tả trạng thái bức tranh đang được treo cố định trên tường.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Mẹ đang nấu cơm trong bếp."',
        tokens: ['做饭呢', '妈妈', '正在'],
        answer: '妈妈正在做饭呢',
        explanation: 'Cấu trúc tiếp diễn: Chủ ngữ + 正在 + Động từ + 呢.',
      },
    ],
  },
  {
    id: 'hsk2-guo',
    level: 2,
    order: 13,
    title: 'Trải nghiệm quá khứ với 过 (đã từng)',
    pattern: 'Chủ ngữ + V + 过 + Tân ngữ  |  Phủ định: 没(有) + V + 过',
    summary: 'Kể về những trải nghiệm bạn đã từng hoặc chưa từng thử qua trong đời.',
    explanation:
      'Đặt 过 (guo — thanh nhẹ) ngay sau động từ để diễn tả một trải nghiệm đã từng có trong quá khứ và hành động đó hiện đã kết thúc. Khác với 了, khi phủ định với 没(有), ta VẪN GIỮ NGUYÊN chữ 过: 没去过 (chưa từng đi).',
    vnTip:
      'So sánh nhanh: "他去北京了" (Anh ấy đi Bắc Kinh rồi — có thể vẫn đang ở đó) vs "他去过北京" (Anh ấy đã từng đi Bắc Kinh — giờ đã về rồi).',
    relatedChars: ['过', '没', '去', '吃', '看', '见'],
    examples: [
      { zh: '我去过北京和上海。', py: 'Wǒ qùguo Běijīng hé Shànghǎi.', vi: 'Tôi đã từng đi Bắc Kinh và Thượng Hải.', highlight: '去过' },
      { zh: '你吃过北京烤鸭吗？', py: 'Nǐ chīguo Běijīng kǎoyā ma?', vi: 'Bạn đã từng ăn vịt quay Bắc Kinh chưa?', highlight: '吃过' },
      { zh: '我从来没见过雪。', py: 'Wǒ cónglái méi jiànguo xuě.', vi: 'Tôi chưa từng thấy tuyết bao giờ.', highlight: '没见过' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng cho "Tôi chưa từng học tiếng Pháp":',
        sentence: '我 ___ 法语。',
        pinyinHint: 'Wǒ ___ Fǎyǔ.',
        options: ['没学过', '不学过', '没学了', '学没过'],
        answer: '没学过',
        explanation: 'Phủ định trải nghiệm dùng 没 + Động từ + 过 (giữ nguyên 过).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bạn đã từng xem bộ phim này chưa?"',
        tokens: ['看过', '你', '这部电影', '吗'],
        answer: '你看过这部电影吗',
        explanation: 'Chủ ngữ (你) + V过 (看过) + Tân ngữ (这部电影) + 吗.',
      },
    ],
  },
  {
    id: 'hsk2-bi-compare',
    level: 2,
    order: 14,
    title: 'Câu so sánh hơn với 比 & So sánh kém với 没有',
    pattern: 'A + 比 + B + Tính từ (+ 一点儿 / 得多 / Số lượng)  |  A + 没有 + B + Tính từ',
    summary: 'So sánh hơn kém về chiều cao, thời tiết, giá cả, tốc độ cực chuẩn.',
    explanation:
      '• A 比 B + Tính từ: A hơn B ở điểm nào đó. Nếu muốn nói rõ hơn bao nhiêu, đặt mức độ (一点儿 một chút, 得多 nhiều, 五岁 5 tuổi) SAU tính từ!\n• Phủ định dùng A 没有 B + (那么) + Tính từ (A không ... bằng B).\n• TUYỆT ĐỐI không dùng 很, 非常, 真 trước tính từ trong câu chữ 比! (Có thể dùng 更 "càng" hoặc 还 "còn").',
    vnTip:
      'Lỗi người Việt hay mắc: "今天比昨天很冷" -> SAI! Phải sửa thành "今天比昨天冷得多" (lạnh hơn nhiều) hoặc "今天比昨天更冷" (càng lạnh hơn).',
    relatedChars: ['比', '更', '没', '有', '高', '快', '冷'],
    examples: [
      { zh: '今天比昨天冷一点儿。', py: 'Jīntiān bǐ zuótiān lěng yìdiǎnr.', vi: 'Hôm nay lạnh hơn hôm qua một chút.', highlight: '比…一点儿' },
      { zh: '哥哥比我高五厘米。', py: 'Gēge bǐ wǒ gāo wǔ límǐ.', vi: 'Anh trai cao hơn tôi 5 cm.', highlight: '比' },
      { zh: '秋天没有夏天热。', py: 'Qiūtiān méiyǒu xiàtiān rè.', vi: 'Mùa thu không nóng bằng mùa hè.', highlight: '没有' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn câu so sánh ĐÚNG ngữ pháp:',
        sentence: '坐飞机比坐火车 ___ 。',
        pinyinHint: 'Zuò fēijī bǐ zuò huǒchē ___ .',
        options: ['快得多', '很快', '非常快', '太快了'],
        answer: '快得多',
        explanation: 'Trong câu chữ 比 không dùng 很/非常/太 trước tính từ; dùng 得多 sau tính từ để chỉ "hơn nhiều".',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Quả táo này to hơn quả táo kia."',
        tokens: ['那个苹果', '这个苹果', '大', '比'],
        answer: '这个苹果比那个苹果大',
        explanation: 'Cấu trúc: A (这个苹果) + 比 + B (那个苹果) + Tính từ (大).',
      },
    ],
  },
  {
    id: 'hsk2-shi-de',
    level: 2,
    order: 15,
    title: 'Cấu trúc nhấn mạnh 是…的 (Thời gian, Địa điểm, Cách thức)',
    pattern: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Cách thức / Ai] + V + 的',
    summary: 'Nhấn mạnh chi tiết KHI NÀO, Ở ĐÂU, BẰNG CÁCH NÀO của một việc ĐÃ XẢY RA.',
    explanation:
      'Khi hai người đều đã biết một sự việc đã xảy ra (ví dụ: biết bạn đã đến Bắc Kinh), và bạn muốn hỏi hoặc nhấn mạnh CHI TIẾT (đến bằng gì? đến khi nào? đi cùng ai?), ta bọc phần cần nhấn mạnh trong 是…的. Phần nằm ngay sau 是 chính là trọng tâm được nhấn mạnh!',
    vnTip:
      'Rất hữu ích khi giao tiếp hằng ngày: "你是怎么来的？" (Bạn đến bằng cách nào thế?) → "我是坐地铁来的。" (Tôi đi tàu điện ngầm đến.).',
    relatedChars: ['是', '的', '怎', '么', '坐', '来'],
    examples: [
      { zh: '我是昨天晚上到北京的。', py: 'Wǒ shì zuótiān wǎnshang dào Běijīng de.', vi: 'Tôi đến Bắc Kinh vào tối hôm qua đấy.', highlight: '是…的' },
      { zh: '你是坐飞机来的吗？', py: 'Nǐ shì zuò fēijī lái de ma?', vi: 'Bạn đi máy bay đến phải không?', highlight: '是…的' },
      { zh: '这件衣服是在网上买的。', py: 'Zhè jiàn yīfu shì zài wǎngshàng mǎi de.', vi: 'Chiếc áo này là mua trên mạng đấy.', highlight: '是…的' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Hoàn thành câu nhấn mạnh: "Tôi đi xe buýt đến trường đấy."',
        sentence: '我 ___ 坐公共汽车来学校的。',
        pinyinHint: 'Wǒ ___ zuò gōnggòng qìchē lái xuéxiào de.',
        options: ['是', '在', '有', '被'],
        answer: '是',
        explanation: 'Dùng cặp 是…的 để nhấn mạnh phương tiện đã di chuyển (坐公共汽车).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Quyển sách này là thầy giáo tặng đấy."',
        tokens: ['送的', '这本书', '是', '老师'],
        answer: '这本书是老师送的',
        explanation: 'Nhấn mạnh chủ thể tặng (老师): 这本书 + 是 + 老师 + 送 + 的.',
      },
    ],
  },
  {
    id: 'hsk2-de-complement',
    level: 2,
    order: 16,
    title: 'Bổ ngữ trạng thái với 得 (Đánh giá mức độ hành động)',
    pattern: 'Chủ ngữ + (Tân ngữ) + V + 得 + 很 / 非常 + Tính từ',
    summary: 'Khen ngợi hoặc nhận xét ai đó làm việc gì giỏi, nhanh, đẹp hay chậm.',
    explanation:
      'Dùng trợ từ kết cấu 得 (de) nối sau động từ để đánh giá kết quả/mức độ của hành động (nói giỏi, viết đẹp, chạy nhanh, ngủ muộn). Nếu động từ có mang tân ngữ (như 说汉语, 写汉字), ta phải lặp lại động từ (他说汉语说得很好) hoặc đưa tân ngữ lên trước (他汉语说得很好).',
    vnTip:
      'Phân biệt 3 chữ "de": 的 (+ Danh từ), 地 (+ Động từ phía sau), 得 (sau Động từ + đánh giá). Sai: "他说汉语得很好" -> Đúng: "他汉语说得很好"!',
    relatedChars: ['得', '说', '写', '跑', '唱', '快'],
    examples: [
      { zh: '他跑得非常快。', py: 'Tā pǎo de fēicháng kuài.', vi: 'Cậu ấy chạy cực kỳ nhanh.', highlight: '跑得' },
      { zh: '你汉字写得真漂亮！', py: 'Nǐ Hànzì xiě de zhēn piàoliang!', vi: 'Bạn viết chữ Hán đẹp thật đấy!', highlight: '写得' },
      { zh: '今天早上我起得很早。', py: 'Jīntiān zǎoshang wǒ qǐ de hěn zǎo.', vi: 'Sáng nay tôi dậy rất sớm.', highlight: '起得' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng trợ từ "de": "Cô ấy hát rất hay."',
        sentence: '她唱 ___ 很好听。',
        pinyinHint: 'Tā chàng ___ hěn hǎotīng.',
        options: ['得', '的', '地', '了'],
        answer: '得',
        explanation: 'Đứng sau động từ (唱) để dẫn ra tính từ đánh giá (很好听) phải dùng 得.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Thầy giáo giảng bài rất rõ ràng."',
        tokens: ['很清楚', '老师', '讲得'],
        answer: '老师讲得很清楚',
        explanation: 'Chủ ngữ (老师) + Động từ + 得 (讲得) + Mức độ (很清楚).',
      },
    ],
  },
  {
    id: 'hsk2-conjunctions',
    level: 2,
    order: 17,
    title: 'Các cặp liên từ vàng: 因为…所以…, 虽然…但是…, 如果…就…',
    pattern: '因为 A，所以 B  |  虽然 A，但是 B  |  如果 A，就 B',
    summary: 'Ghép hai vế câu logic (Nguyên nhân–Kết quả, Nhượng bộ, Giả thiết) trôi chảy.',
    explanation:
      'Trong tiếng Trung, các cặp liên từ thường được dùng ĐI ĐÔI cùng nhau (khác tiếng Anh không dùng Because cùng So hay Although cùng But):\n• 因为…所以… (Bởi vì... cho nên...)\n• 虽然…但是… (Tuy rằng... nhưng mà...)\n• 如果…就… (Nếu như... thì... — lưu ý 就 luôn đặt SAU chủ ngữ vế 2!).',
    vnTip:
      'Rất thuận tai với người Việt vì tiếng Việt cũng nói "Tuy... nhưng...", "Vì... nên..."! Chỉ cần nhớ: 就 luôn đứng sau chủ ngữ (如果明天晴天，我们就去 — KHÔNG nói 就我们去).',
    relatedChars: ['因', '为', '所', '以', '但', '如', '果', '就'],
    examples: [
      { zh: '因为下大雨，所以我没出门。', py: 'Yīnwèi xià dàyǔ, suǒyǐ wǒ méi chūmén.', vi: 'Vì trời mưa to nên tôi không ra ngoài.', highlight: '因为…所以' },
      { zh: '虽然汉字有点难，但是很有趣。', py: 'Suīrán Hànzì yǒudiǎn nán, dànshì hěn yǒuqù.', vi: 'Tuy chữ Hán hơi khó nhưng rất thú vị.', highlight: '虽然…但是' },
      { zh: '如果你有时间，就来我家玩吧。', py: 'Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā wán ba.', vi: 'Nếu bạn có thời gian thì qua nhà tôi chơi nhé.', highlight: '如果…就' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn cặp liên từ phù hợp: "___ mùa đông rất lạnh, ___ tôi vẫn thích tuyết."',
        sentence: '___ 冬天很冷，___ 我还是很喜欢雪。',
        pinyinHint: '___ dōngtiān hěn lěng, ___ wǒ háishi hěn xǐhuan xuě.',
        options: ['虽然…但是', '因为…所以', '如果…就', '不但…而且'],
        answer: '虽然…但是',
        explanation: 'Hai vế mang ý đối lập/nhượng bộ nên dùng 虽然…但是…',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Nếu trời nắng thì chúng ta đi công viên."',
        tokens: ['就去公园', '如果', '我们', '晴天'],
        answer: '如果晴天我们就去公园',
        explanation: 'Vế điều kiện (如果晴天) + Chủ ngữ (我们) + 就 + Hành động (去公园).',
      },
    ],
  },
  {
    id: 'hsk2-jiu-cai',
    level: 2,
    order: 18,
    title: 'Phân biệt 就 (sớm, nhanh) và 才 (muộn, lâu)',
    pattern: 'Thời gian + 就 + V (+ 了)  vs  Thời gian + 才 + V (không có 了)',
    summary: 'Bày tỏ thái độ chủ quan của người nói: việc xảy ra nhanh/sớm hay chậm/muộn.',
    explanation:
      '• 就 (jiù): người nói cảm thấy sự việc xảy ra SỚM, NHANH, DỄ DÀNG hơn dự kiến (Thường kết hợp 了 ở cuối câu).\n• 才 (cái): người nói cảm thấy sự việc xảy ra MUỘN, CHẬM, KHÓ KHĂN hơn dự kiến (Lưu ý: câu dùng 才 biểu thị muộn KHÔNG thêm 了 ở cuối!).',
    vnTip:
      'So sánh cực dễ nhớ: "八点上课，他七点半就来了。" (8h học mà 7h30 đã đến -> sớm -> 就) vs "他八点半才来。" (8h30 mới đến -> muộn -> 才).',
    relatedChars: ['就', '才', '早', '晚', '快', '慢'],
    examples: [
      { zh: '他五分钟就写完作业了。', py: 'Tā wǔ fēnzhōng jiù xiěwán zuòyè le.', vi: 'Mới 5 phút cậu ấy đã làm xong bài tập rồi (nhanh).', highlight: '就' },
      { zh: '我等了一个小时，车才来。', py: 'Wǒ děng le yí gè xiǎoshí, chē cái lái.', vi: 'Tôi đợi tận một tiếng đồng hồ xe mới đến (lâu).', highlight: '才' },
      { zh: '她六点就起床了。', py: 'Tā liù diǎn jiù qǐchuáng le.', vi: '6 giờ cô ấy đã dậy rồi.', highlight: '就' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền phó từ phù hợp: "Tận 12 giờ đêm anh ấy mới về đến nhà."',
        sentence: '他半夜十二点 ___ 回到家。',
        pinyinHint: 'Tā bànyè shí\'èr diǎn ___ huídào jiā.',
        options: ['才', '就', '再', '又'],
        answer: '才',
        explanation: '12 giờ đêm về nhà là rất muộn, và cuối câu không có 了 -> dùng 才.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Tôi 10 phút là ăn xong cơm rồi."',
        tokens: ['就', '我', '吃完了', '十分钟'],
        answer: '我十分钟就吃完了',
        explanation: 'Chủ ngữ (我) + Thời gian ngắn (十分钟) + 就 + 吃完了.',
      },
    ],
  },
  {
    id: 'hsk2-zai-you',
    level: 2,
    order: 19,
    title: 'Phân biệt 再 (lại - chưa xảy ra) và 又 (lại - đã xảy ra)',
    pattern: 'Chủ ngữ + 再 + V (tương lai / đề nghị)  vs  Chủ ngữ + 又 + V + 了 (đã lặp lại)',
    summary: 'Cả hai đều nghĩa là "lại", nhưng ranh giới giữa tương lai và quá khứ vô cùng rõ ràng.',
    explanation:
      '• 再 (zài): hành động lặp lại CHƯA xảy ra (trong tương lai, kế hoạch hoặc câu mệnh lệnh lịch sự: 请再说一遍 — Xin nói lại một lần nữa; 明天再来 — Ngày mai lại đến nhé).\n• 又 (yòu): hành động lặp lại ĐÃ xảy ra trong quá khứ hoặc đang xảy ra ngay lúc này (昨天吃面，今天又吃面 — Hôm qua ăn mì, hôm nay lại ăn mì nữa).',
    vnTip:
      'Mẹo nhớ trong 2 giây: 再 = Tạm biệt hẹn GẶP LẠI tương lai (再见); 又 = ĐÃ lại xảy ra rồi (thường đi với 了)!',
    relatedChars: ['再', '又', '次', '来', '见', '说'],
    examples: [
      { zh: '今天太晚了，明天再学习吧。', py: 'Jīntiān tài wǎn le, míngtiān zài xuéxí ba.', vi: 'Hôm nay muộn quá rồi, ngày mai học tiếp nhé.', highlight: '再' },
      { zh: '刚才停雨了，现在又下了。', py: 'Gāngcái tíng yǔ le, xiànzài yòu xià le.', vi: 'Vừa nãy tạnh mưa rồi, giờ lại mưa nữa.', highlight: '又' },
      { zh: '这个菜太好吃了，下次我还要再来！', py: 'Zhège cài tài hǎochī le, xià cì wǒ hái yào zài lái!', vi: 'Món này ngon quá, lần sau tôi nhất định sẽ đến nữa!', highlight: '再' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền 再 hoặc 又: "Hôm qua anh ấy đến muộn, hôm nay anh ấy lại đến muộn nữa rồi!"',
        sentence: '昨天他迟到了，今天他 ___ 迟到了！',
        pinyinHint: 'Zuótiān tā chídào le, jīntiān tā ___ chídào le!',
        options: ['又', '再', '还', '才'],
        answer: '又',
        explanation: 'Việc đến muộn hôm nay ĐÃ xảy ra (có 了), nên dùng 又.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Làm ơn đọc lại một lần nữa."',
        tokens: ['一次', '请', '读', '再'],
        answer: '请再读一次',
        explanation: 'Lời đề nghị cho hành động sắp tới dùng 再 trước động từ 读.',
      },
    ],
  },
  {
    id: 'hsk2-bie-rang-gei',
    level: 2,
    order: 20,
    title: 'Câu cầu khiến với 别 (đừng), 让 (bảo/để), 给 (cho)',
    pattern: '别 + V (+ 了)  |  A + 让 + B + V  |  A + 给 + B + V / Danh từ',
    summary: 'Khuyên nhủ, ngăn cản, nhờ vả và làm việc gì đó cho ai.',
    explanation:
      '• 别 (bié) = 不要 (búyào): "Đừng làm gì đó!" (别忘了 — Đừng quên; 别紧张 — Đừng căng thẳng).\n• 让 (ràng): "bảo / cho phép / khiến ai làm gì" (老师让我们多练习).\n• 给 (gěi): vừa là động từ "đưa cho" (给我一杯水), vừa là giới từ "làm gì cho ai" — đặt [给 + Người] TRƯỚC động từ (我给你打电话 — Tôi gọi điện cho bạn).',
    vnTip:
      'Đừng dịch từng chữ kiểu "我打电话给你" nhé (tuy vẫn hiểu nhưng không chuẩn HSK bằng "我给你打电话" — luôn đưa 给你 lên trước động từ!).',
    relatedChars: ['别', '让', '给', '忘', '紧', '送'],
    examples: [
      { zh: '别怕，写错了可以改。', py: 'Bié pà, xiěcuò le kěyǐ gǎi.', vi: 'Đừng sợ, viết sai có thể sửa mà.', highlight: '别' },
      { zh: '妈妈让我早点睡觉。', py: 'Māma ràng wǒ zǎodiǎn shuìjiào.', vi: 'Mẹ bảo tôi đi ngủ sớm một chút.', highlight: '让' },
      { zh: '爷爷常给我们讲故事。', py: 'Yéye cháng gěi wǒmen jiǎng gùshi.', vi: 'Ông nội thường kể chuyện cho chúng tôi nghe.', highlight: '给' },
    ],
    exercises: [
      {
        type: 'order',
        promptVi: 'Sắp xếp đúng chuẩn HSK: "Tôi gọi điện thoại cho mẹ."',
        tokens: ['打电话', '我', '给妈妈'],
        answer: '我给妈妈打电话',
        explanation: 'Cụm giới từ 给妈妈 đặt TRƯỚC cụm động từ 打电话.',
      },
      {
        type: 'fill',
        promptVi: 'Điền từ khuyên nhủ: "Trời sắp mưa rồi, đừng quên mang ô nhé!"',
        sentence: '要下雨了，___ 忘了带伞！',
        pinyinHint: 'Yào xià yǔ le, ___ wàng le dài sǎn!',
        options: ['别', '没', '不', '让'],
        answer: '别',
        explanation: '别 + Động từ biểu thị lời khuyên ngăn "đừng...".',
      },
    ],
  },

  // ==================== HSK 3 (10 bài) ====================
  {
    id: 'hsk3-ba-sentence',
    level: 3,
    order: 21,
    title: 'Câu chữ 把 (Xử lý & di chuyển tân ngữ)',
    pattern: 'Chủ ngữ + 把 + Tân ngữ (xác định) + Động từ + Thành phần khác (了 / 在 / 到 / Kết quả)',
    summary: 'Cấu trúc quan trọng bậc nhất của HSK 3 để diễn đạt tác động làm thay đổi vị trí/trạng thái của sự vật.',
    explanation:
      'Câu chữ 把 (bǎ) đưa Tân ngữ lên TRƯỚC động từ để nhấn mạnh hành động đã XỬ LÝ, DI CHUYỂN hoặc LÀM THAY ĐỔI đối tượng đó ra sao. Lưu ý 2 quy tắc thép:\n1) Tân ngữ phải xác định (người nghe biết rõ cái nào).\n2) Sau động từ KHÔNG ĐƯỢC đứng trơ trụi một mình — phải có bổ ngữ kết quả (完/好/干净), nơi chốn (放在桌子上), hoặc 了/着.',
    vnTip:
      'Sai kinh điển: "我把苹果吃。" (thiếu kết quả sau 吃!) -> Đúng: "我把苹果吃完了。" (Tôi ăn hết quả táo rồi!). Phủ định 没/别 đứng TRƯỚC 把: "别把门关上！"',
    relatedChars: ['把', '放', '关', '完', '改', '洗'],
    examples: [
      { zh: '请把书放在桌子上。', py: 'Qǐng bǎ shū fàng zài zhuōzi shàng.', vi: 'Xin hãy đặt quyển sách lên trên bàn.', highlight: '把…放在' },
      { zh: '我已经把今天的作业写完了。', py: 'Wǒ yǐjīng bǎ jīntiān de zuòyè xiěwán le.', vi: 'Tôi đã viết xong bài tập hôm nay rồi.', highlight: '把…写完了' },
      { zh: '风太大了，快把窗户关上吧。', py: 'Fēng tài dà le, kuài bǎ chuānghu guānshàng ba.', vi: 'Gió to quá, mau đóng cửa sổ lại đi.', highlight: '把…关上' },
    ],
    exercises: [
      {
        type: 'order',
        promptVi: 'Sắp xếp câu chữ 把: "Hãy cất điện thoại vào trong túi."',
        tokens: ['放进包里', '手机', '把', '请'],
        answer: '请把手机放进包里',
        explanation: '请 + 把 + Tân ngữ (手机) + Động từ + kết quả vị trí (放进包里).',
      },
      {
        type: 'fill',
        promptVi: 'Hoàn thành câu chữ 把 đúng ngữ pháp: "Tôi đã sửa xong chữ viết sai rồi."',
        sentence: '我把错字 ___ 。',
        pinyinHint: 'Wǒ bǎ cuòzì ___ .',
        options: ['改好了', '改', '正在改', '没改'],
        answer: '改好了',
        explanation: 'Trong câu chữ 把, sau động từ 改 cần có bổ ngữ kết quả + 了 (改好了).',
      },
    ],
  },
  {
    id: 'hsk3-bei-passive',
    level: 3,
    order: 22,
    title: 'Câu bị động với 被 (và khẩu ngữ 让 / 叫)',
    pattern: 'Đối tượng chịu tác động + 被 (+ Chủ thể gây ra) + Động từ + Thành phần khác',
    summary: 'Diễn tả sự việc "bị" hoặc "được" ai đó tác động lên (thường là việc ngoài ý muốn).',
    explanation:
      'Câu chữ 被 (bèi) là "hình ảnh phản chiếu" của câu chữ 把: đưa đối tượng chịu tác động lên làm chủ ngữ. Chủ thể gây ra hành động sau 被 có thể lược bỏ nếu không cần nêu rõ (我的伞被拿走了 — Chiếc ô của tôi bị lấy mất rồi). Trong khẩu ngữ thường dùng 让 hoặc 叫 thay cho 被 (lúc này bắt buộc phải nêu chủ thể).',
    vnTip:
      'Phó từ phủ định (没) và động từ năng nguyện luôn đặt TRƯỚC 被: "苹果没被猫吃掉。" (Quả táo chưa bị con mèo ăn mất.).',
    relatedChars: ['被', '让', '叫', '吃', '拿', '坏'],
    examples: [
      { zh: '我的蛋糕被弟弟吃光了。', py: 'Wǒ de dàngāo bèi dìdi chīguāng le.', vi: 'Bánh kem của tôi bị em trai ăn sạch rồi.', highlight: '被' },
      { zh: '我的书包被人拿错了。', py: 'Wǒ de shūbāo bèi rén nácuò le.', vi: 'Cặp sách của tôi bị người khác cầm nhầm rồi.', highlight: '被' },
      { zh: '杯子被小猫打碎了。', py: 'Bēizi bèi xiǎomāo dǎsuì le.', vi: 'Cái cốc bị con mèo nhỏ làm vỡ rồi.', highlight: '被' },
    ],
    exercises: [
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu bị động: "Con cá bị con mèo ăn mất rồi."',
        tokens: ['吃了', '鱼', '小猫', '被'],
        answer: '鱼被小猫吃了',
        explanation: 'Đối tượng bị tác động (鱼) + 被 + Chủ thể (小猫) + Động từ + 了 (吃了).',
      },
      {
        type: 'fill',
        promptVi: 'Chọn giới từ bị động đúng: "Bức thư bị gió thổi bay rồi."',
        sentence: '那封信 ___ 风吹走了。',
        pinyinHint: 'Nà fēng xìn ___ fēng chuīzǒu le.',
        options: ['被', '把', '比', '给'],
        answer: '被',
        explanation: 'Chủ ngữ (那封信) chịu tác động từ gió (风) nên dùng câu bị động chữ 被.',
      },
    ],
  },
  {
    id: 'hsk3-result-complement',
    level: 3,
    order: 23,
    title: 'Bổ ngữ kết quả (完, 见, 到, 对, 错, 好, 住, 清楚)',
    pattern: 'Động từ + Bổ ngữ kết quả (+ 了 / Tân ngữ)',
    summary: 'Ghép 2 chữ tạo nên ý nghĩa chính xác tuyệt đối: nhìn thấy, nghe rõ, làm xong, nhớ kỹ.',
    explanation:
      'Trong tiếng Trung, động từ đơn thuần chỉ diễn tả hành động (看 = nhìn, 听 = nghe, 找 = tìm), còn để nói ĐẠT ĐƯỢC KẾT QUẢ hay chưa ta gắn ngay một chữ kết quả phía sau:\n• 看见 (nhìn thấy), 听见 (nghe thấy), 找到 (tìm thấy), 买到 (mua được)\n• 做完 (làm xong), 做好 (làm tốt/xong), 写对 (viết đúng), 写错 (viết sai)\n• 记住 (nhớ kỹ), 听清楚 (nghe rõ).',
    vnTip:
      'Người Việt hay nói "Tôi tìm không thấy" -> Tiếng Trung: "我没找到" (dùng 没 + V + Kết quả, KHÔNG đặt 没 vào giữa!).',
    relatedChars: ['完', '见', '到', '对', '错', '好', '住', '清'],
    examples: [
      { zh: '我终于找到我的钥匙了！', py: 'Wǒ zhōngyú zhǎodào wǒ de yàoshi le!', vi: 'Cuối cùng tôi cũng tìm thấy chìa khóa rồi!', highlight: '找到' },
      { zh: '这个字我写错了，马上改过来。', py: 'Zhège zì wǒ xiěcuò le, mǎshàng gǎi guòlái.', vi: 'Chữ này tôi viết sai rồi, sửa lại ngay đây.', highlight: '写错' },
      { zh: '你记住这些汉字了吗？', py: 'Nǐ jìzhù zhèxiē Hànzì le ma?', vi: 'Bạn đã nhớ kỹ những chữ Hán này chưa?', highlight: '记住' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền bổ ngữ kết quả phù hợp: "Mẹ nấu cơm xong xuôi rồi."',
        sentence: '妈妈把晚饭做 ___ 了。',
        pinyinHint: 'Māma bǎ wǎnfàn zuò ___ le.',
        options: ['好', '见', '住', '错'],
        answer: '好',
        explanation: '做好 diễn tả hoàn thành một việc một cách chu đáo, sẵn sàng (nấu cơm xong xuôi).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Tôi vẫn chưa đọc xong cuốn sách này."',
        tokens: ['这本书', '没看完', '我', '还'],
        answer: '我还没看完这本书',
        explanation: 'Phủ định bổ ngữ kết quả: 没 + 看完 + Tân ngữ.',
      },
    ],
  },
  {
    id: 'hsk3-direction-complement',
    level: 3,
    order: 24,
    title: 'Bổ ngữ xu hướng đơn & kép (来, 去, 进来, 出去, 起来, 下去)',
    pattern: 'V + 来 / 去  |  V + 上/下/进/出/回/过/起 + 来/去',
    summary: 'Miêu tả phương hướng di chuyển rõ nét như một thước phim.',
    explanation:
      '• 来 (lái): hướng TIẾN VỀ phía người nói (请进来 — Mời đi vào đây).\n• 去 (qù): hướng ĐI RA XA khỏi người nói (我出去一下 — Tôi đi ra ngoài một lát).\n• Kết hợp 2 yếu tố: 上来 (lên đây), 下去 (xuống kia), 回来 (quay về đây), 站起来 (đứng dậy). Nếu có tân ngữ chỉ địa điểm, đặt địa điểm TRƯỚC 来/去 (走进教室来, 回到家里去)!',
    vnTip:
      'Nhớ công thức vị trí địa điểm: 进 + [Địa điểm] + 来/去 -> "走进房间来" (Bước vào trong phòng — phía người nói).',
    relatedChars: ['来', '去', '上', '下', '进', '出', '回', '起'],
    examples: [
      { zh: '请大家站起来。', py: 'Qǐng dàjiā zhàn qǐlái.', vi: 'Xin mời mọi người đứng dậy.', highlight: '站起来' },
      { zh: '妈妈从商店买回来很多水果。', py: 'Māma cóng shāngdiàn mǎi huílái hěn duō shuǐguǒ.', vi: 'Mẹ từ cửa hàng mua mang về rất nhiều hoa quả.', highlight: '买回来' },
      { zh: '天气突然冷下来了。', py: 'Tiānqì tūrán lěng xiàlái le.', vi: 'Thời tiết đột nhiên trở lạnh xuống rồi.', highlight: '冷下来' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Bạn đang ở TRONG phòng và mời khách vào, bạn nói:',
        sentence: '外面冷，快进 ___ 吧！',
        pinyinHint: 'Wàimiàn lěng, kuài jìn ___ ba!',
        options: ['来', '去', '到', '起'],
        answer: '来',
        explanation: 'Khách di chuyển hướng về phía bạn (người nói ở trong phòng) nên dùng 进来.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Con chim nhỏ bay ra ngoài rồi."',
        tokens: ['飞出去了', '小鸟'],
        answer: '小鸟飞出去了',
        explanation: 'Động từ (飞) + xu hướng ra xa người nói (出去) + 了.',
      },
    ],
  },
  {
    id: 'hsk3-potential-complement',
    level: 3,
    order: 25,
    title: 'Bổ ngữ khả năng (V + 得 / 不 + Kết quả)',
    pattern: 'V + 得 + Kết quả (có thể đạt được)  |  V + 不 + Kết quả (không thể đạt được)',
    summary: 'Nói "làm nổi / không nổi", "nhìn rõ / không thấy", "hiểu được / không hiểu nổi".',
    explanation:
      'Chèn 得 (khẳng định) hoặc 不 (phủ định) vào GIỮA động từ và bổ ngữ kết quả/xu hướng để biểu thị CÓ KHẢ NĂNG đạt được kết quả đó hay không:\n• 看得见 (nhìn thấy được) ↔ 看不见 (không nhìn thấy nổi)\n• 听得懂 (nghe hiểu) ↔ 听不懂 (nghe không hiểu)\n• 吃得完 (ăn hết nổi) ↔ 吃不完 (ăn không hết)\n• 买得到 (mua được) ↔ 买不到 (không mua được).',
    vnTip:
      'Siêu hay dùng trong đời sống! Khi nghe không hiểu người Trung nói gì, chỉ cần nói: "对不起，我听不懂，请说慢一点！" (Xin lỗi tôi nghe không hiểu, xin nói chậm một chút!).',
    relatedChars: ['得', '不', '完', '见', '到', '清'],
    examples: [
      { zh: '这么多米饭，我吃不完。', py: 'Zhème duō mǐfàn, wǒ chībuwán.', vi: 'Nhiều cơm thế này tôi ăn không hết nổi.', highlight: '吃不完' },
      { zh: '字太小了，我看不清楚。', py: 'Zì tài xiǎo le, wǒ kànbuqīngchu.', vi: 'Chữ nhỏ quá, tôi nhìn không rõ.', highlight: '看不清楚' },
      { zh: '你今天写得完作业吗？', py: 'Nǐ jīntiān xiědewán zuòyè ma?', vi: 'Hôm nay bạn có viết xong nổi bài tập không?', highlight: '写得完' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng cho "Bàn nặng quá, một mình tôi bê không nổi":',
        sentence: '桌子太重了，我一个人搬 ___ 。',
        pinyinHint: 'Zhuōzi tài zhòng le, wǒ yí gè rén bān ___ .',
        options: ['不动', '没动', '得动', '动不了'],
        answer: '不动',
        explanation: '搬不动 (V + 不 + 动) mang nghĩa không đủ sức để dịch chuyển nổi.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Bạn ngồi phía sau có nhìn rõ không?"',
        tokens: ['看得清楚吗', '坐在后面', '你'],
        answer: '你坐在后面看得清楚吗',
        explanation: 'Bổ ngữ khả năng dạng khẳng định + 吗: 看得清楚吗.',
      },
    ],
  },
  {
    id: 'hsk3-yue-yue',
    level: 3,
    order: 26,
    title: 'Cấu trúc tăng tiến 越来越… & 越 A 越 B',
    pattern: 'Chủ ngữ + 越来越 + Tính từ / V tâm lý  |  越 + A + 越 + B',
    summary: 'Diễn tả mức độ thay đổi theo thời gian ("ngày càng...") hoặc tỷ lệ thuận ("càng... càng...").',
    explanation:
      '• 越来越 + Tính từ: "ngày càng..." (天气越来越热了 — Trời ngày càng nóng; Lưu ý KHÔNG thêm 很/非常 trước tính từ!).\n• 越 A 越 B: "càng A càng B" (汉语越学越有意思 — Tiếng Hán càng học càng thú vị; 雨越下越大 — Mưa càng rơi càng to).',
    vnTip:
      'Một trong những cấu trúc ghi điểm nhất khi thi nói HSK 3! Tránh sai sót thêm 很: Sai "越来越很好" -> Đúng "越来越好".',
    relatedChars: ['越', '来', '好', '快', '多', '大'],
    examples: [
      { zh: '你的汉语说得越来越流利了！', py: 'Nǐ de Hànyǔ shuō de yuèláiyuè liúlì le!', vi: 'Tiếng Hán của bạn nói ngày càng lưu loát rồi!', highlight: '越来越' },
      { zh: '风越刮越大，快回家吧。', py: 'Fēng yuè guā yuè dà, kuài huíjiā ba.', vi: 'Gió càng thổi càng lớn, mau về nhà thôi.', highlight: '越…越' },
      { zh: '我越来越喜欢写汉字了。', py: 'Wǒ yuèláiyuè xǐhuan xiě Hànzì le.', vi: 'Tôi ngày càng thích viết chữ Hán rồi.', highlight: '越来越' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn câu đúng ngữ pháp cho "Trời ngày càng lạnh rồi":',
        sentence: '冬天到了，天气 ___ 。',
        pinyinHint: 'Dōngtiān dào le, tiānqì ___ .',
        options: ['越来越冷了', '越来越很冷了', '越冷越来了', '很越来越冷'],
        answer: '越来越冷了',
        explanation: '越来越 + Tính từ (không dùng 很), thường có 了 cuối câu chỉ sự biến đổi.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Chữ Hán càng luyện càng đẹp."',
        tokens: ['越好看', '越练', '汉字'],
        answer: '汉字越练越好看',
        explanation: 'Chủ ngữ (汉字) + 越 + Hành động (练) + 越 + Kết quả (好看).',
      },
    ],
  },
  {
    id: 'hsk3-choice-parallel',
    level: 3,
    order: 27,
    title: 'Lựa chọn 或者 vs 还是 & Song song 一边…一边…, 又…又…',
    pattern: 'A 还是 B？ (câu hỏi) vs A 或者 B (câu trần thuật)  |  一边 V1 一边 V2  |  又 Adj1 又 Adj2',
    summary: 'Phân biệt cực chuẩn hai chữ "hoặc/hay là" và cách ghép hai hành động/tính chất song song.',
    explanation:
      '• 还是 (háishi): dùng trong CÂU HỎI lựa chọn (你喝茶还是喝咖啡？ — Bạn uống trà hay cà phê?).\n• 或者 (huòzhě): dùng trong CÂU TRẦN THUẬT (喝茶或者喝咖啡都可以 — Uống trà hoặc cà phê đều được).\n• 一边…一边…: làm 2 việc CÙNG LÚC (一边听音乐一边写字).\n• 又…又…: có 2 tính chất CÙNG LÚC (这个西瓜又大又甜 — vừa to vừa ngọt).',
    vnTip:
      'Đừng dùng 还是 để trả lời "đều được" và đừng dùng 或者 để đặt câu hỏi trực tiếp chọn A hay B!',
    relatedChars: ['或', '者', '还', '是', '边', '又'],
    examples: [
      { zh: '你喜欢猫还是喜欢狗？', py: 'Nǐ xǐhuan māo háishi xǐhuan gǒu?', vi: 'Bạn thích mèo hay thích chó?', highlight: '还是' },
      { zh: '周末我常去爬山或者看书。', py: 'Zhōumò wǒ cháng qù páshān huòzhě kànshū.', vi: 'Cuối tuần tôi thường đi leo núi hoặc đọc sách.', highlight: '或者' },
      { zh: '这双鞋又轻又舒服。', py: 'Zhè shuāng xié yòu qīng yòu shūfu.', vi: 'Đôi giày này vừa nhẹ vừa êm.', highlight: '又…又' },
      { zh: '他喜欢一边听歌一边跑步。', py: 'Tā xǐhuan yìbiān tīnggē yìbiān pǎobù.', vi: 'Anh ấy thích vừa nghe nhạc vừa chạy bộ.', highlight: '一边…一边' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Điền đúng cho câu hỏi: "Bạn đi tàu hỏa hay đi máy bay?"',
        sentence: '你坐火车 ___ 坐飞机？',
        pinyinHint: 'Nǐ zuò huǒchē ___ zuò fēijī?',
        options: ['还是', '或者', '而且', '并且'],
        answer: '还是',
        explanation: 'Câu hỏi lựa chọn A hay B bắt buộc dùng 还是.',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Quả táo này vừa đỏ vừa ngọt."',
        tokens: ['又红', '这个苹果', '又甜'],
        answer: '这个苹果又红又甜',
        explanation: 'Cấu trúc song song hai tính từ cùng lúc: 又 + Adj1 + 又 + Adj2.',
      },
    ],
  },
  {
    id: 'hsk3-condition-progressive',
    level: 3,
    order: 28,
    title: 'Điều kiện 只要…就…, 只有…才… & Tăng tiến 不仅…而且…',
    pattern: '只要 A，就 B (chỉ cần… thì…)  |  只有 A，才 B (chỉ có… mới…)  |  不仅 A，而且 B',
    summary: 'Nâng cấp câu văn HSK 3 mạch lạc, thuyết phục như người bản địa.',
    explanation:
      '• 只要…就… (điều kiện đủ): Chỉ cần làm A là đủ để có B (只要每天练习，就能记住).\n• 只有…才… (điều kiện duy nhất/cần thiết): Chỉ có A thì mới có B (只有认真学习，才能考好).\n• 不但 / 不仅…而且…: Không những A mà còn B (他不仅会说中文，而且会写汉字).',
    vnTip:
      'Nhớ đúng cặp đi đôi kẻo bị trừ điểm HSK 3: 只要 luôn đi với 就; 只有 luôn đi với 才!',
    relatedChars: ['只', '要', '就', '有', '才', '而', '且'],
    examples: [
      { zh: '只要努力，就一定会进步。', py: 'Zhǐyào nǔlì, jiù yídìng huì jìnbù.', vi: 'Chỉ cần cố gắng thì nhất định sẽ tiến bộ.', highlight: '只要…就' },
      { zh: '只有多说，口语才能提高。', py: 'Zhǐyǒu duō shuō, kǒuyǔ cái néng tígāo.', vi: 'Chỉ có nói nhiều thì khẩu ngữ mới có thể nâng cao.', highlight: '只有…才' },
      { zh: '这家店不仅便宜，而且很好吃。', py: 'Zhè jiā diàn bùjǐn piányi, érqiě hěn hǎochī.', vi: 'Quán này không những rẻ mà còn rất ngon.', highlight: '不仅…而且' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Chọn phó từ ghép đôi đúng với 只有:',
        sentence: '只有每天复习，___ 能记住五百个汉字。',
        pinyinHint: 'Zhǐyǒu měitiān fùxí, ___ néng jìzhù wǔbǎi gè Hànzì.',
        options: ['才', '就', '再', '还'],
        answer: '才',
        explanation: 'Cặp cố định: 只有…才… (chỉ có… mới…).',
      },
      {
        type: 'order',
        promptVi: 'Sắp xếp thành câu: "Cô ấy không những biết hát mà còn biết múa."',
        tokens: ['而且会跳舞', '她', '不仅会唱歌'],
        answer: '她不仅会唱歌而且会跳舞',
        explanation: 'Chủ ngữ giống nhau ở 2 vế nên đặt 她 lên đầu trước 不仅.',
      },
    ],
  },
  {
    id: 'hsk3-kuaiyao-gang',
    level: 3,
    order: 29,
    title: 'Sắp xảy ra 快要…了 & Phân biệt 刚 vs 刚才',
    pattern: '(快)要 / 就要 + V + 了  |  刚 + V (phó từ) vs 刚才 (danh từ thời gian)',
    summary: 'Nói chuyện sắp xảy ra trong chớp mắt và chuyện vừa mới diễn ra xong.',
    explanation:
      '• 快要…了 / 要…了 / 就要…了: diễn tả sự việc SẮP xảy ra. Nếu có mốc thời gian cụ thể phía trước (như 明天, 下周), CHỈ DÙNG 就要…了, KHÔNG dùng 快要…了!\n• 刚 (gāng — phó từ): "vừa mới", chỉ đứng TRƯỚC động từ (我刚吃过饭), mang tính chủ quan (có thể 1 tháng trước vẫn nói 刚来).\n• 刚才 (gāngcái — danh từ chỉ thời gian): "vừa nãy" (chỉ vài phút trước), đứng đầu câu hoặc trước chủ ngữ được (刚才谁来找我？).',
    vnTip:
      'Mẹo kiểm tra nhanh: nếu đứng TRƯỚC chủ ngữ (___ 下雨了) hoặc đi với 不/没 ở đằng sau (___ 没看见) thì đó là 刚才!',
    relatedChars: ['快', '要', '就', '了', '刚', '才'],
    examples: [
      { zh: '天黑了，快要下雨了。', py: 'Tiān hēi le, kuàiyào xià yǔ le.', vi: 'Trời tối rồi, sắp mưa rồi.', highlight: '快要…了' },
      { zh: '下个月我就要毕业了。', py: 'Xià gè yuè wǒ jiùyào bìyè le.', vi: 'Tháng sau tôi sắp tốt nghiệp rồi.', highlight: '就要…了' },
      { zh: '刚才你去哪儿了？我刚从书店回来。', py: 'Gāngcái nǐ qù nǎr le? Wǒ gāng cóng shūdiàn huílái.', vi: 'Vừa nãy bạn đi đâu thế? Tôi vừa mới từ hiệu sách về.', highlight: '刚才 / 刚' },
    ],
    exercises: [
      {
        type: 'fill',
        promptVi: 'Có mốc thời gian cụ thể "Ngày mai", chọn đáp án đúng:',
        sentence: '明天 ___ 放假了！',
        pinyinHint: 'Míngtiān ___ fàngjià le!',
        options: ['就要', '快要', '刚才', '刚刚'],
        answer: '就要',
        explanation: 'Khi có thời gian cụ thể (明天) đứng trước, dùng 就要…了 chứ không dùng 快要…了.',
      },
      {
        type: 'fill',
        promptVi: 'Điền 刚 hoặc 刚才 vào vị trí đầu câu trước chủ ngữ:',
        sentence: '___ 老师在找你呢。',
        pinyinHint: '___ lǎoshī zài zhǎo nǐ ne.',
        options: ['刚才', '刚', '就要', '快要'],
        answer: '刚才',
        explanation: 'Chỉ có 刚才 (danh từ thời gian) mới đứng được trước chủ ngữ 老师.',
      },
    ],
  },
  {
    id: 'hsk3-sequence-adverbs',
    level: 3,
    order: 30,
    title: 'Trình tự hành động 先…再…然后… & Phó từ cốt lõi (已经, 一直, 更, 最)',
    pattern: '先 V1，再 V2，然后 V3  |  已经…了 / 一直 + V',
    summary: 'Kể lại quy trình, câu chuyện hoặc thói quen mạch lạc theo trình tự thời gian.',
    explanation:
      '• 先…再…然后… (Trước tiên..., tiếp theo..., sau đó...): công thức vàng để mô tả chuỗi hoạt động hằng ngày hoặc chỉ đường.\n• 一直 (yìzhí): "suốt / luôn luôn / cứ đi thẳng" (他一直很努力).\n• 已经…了 (yǐjīng…le): "đã... rồi" (我已经学完三十个语法点了!).',
    vnTip:
      'Kết hợp 先…再…然后… khi kể về một ngày của bạn trong bài nói HSK 3 giúp câu chuyện dài, tự nhiên và đạt điểm tối đa!',
    relatedChars: ['先', '再', '然', '后', '已', '经', '直', '最'],
    examples: [
      { zh: '我先刷牙洗脸，再吃早饭，然后去上学。', py: 'Wǒ xiān shuāyá xǐliǎn, zài chī zǎofàn, ránhòu qù shàngxué.', vi: 'Tôi đánh răng rửa mặt trước, tiếp đó ăn sáng, sau đó đi học.', highlight: '先…再…然后' },
      { zh: '从这里一直往前走，到路口向左转。', py: 'Cóng zhèlǐ yìzhí wǎng qián zǒu, dào lùkǒu xiàng zuǒ zhuǎn.', vi: 'Từ đây cứ đi thẳng về trước, tới ngã tư thì rẽ trái.', highlight: '一直' },
      { zh: '我已经把五百个汉字都学完了！', py: 'Wǒ yǐjīng bǎ wǔbǎi gè Hànzì dōu xuéwán le!', vi: 'Tôi đã học xong toàn bộ 500 chữ Hán rồi!', highlight: '已经…了' },
    ],
    exercises: [
      {
        type: 'order',
        promptVi: 'Sắp xếp quy trình: "Trước tiên xem thứ tự nét, sau đó luyện viết."',
        tokens: ['练习写字', '先看笔顺', '然后再'],
        answer: '先看笔顺然后再练习写字',
        explanation: 'Trình tự thời gian: 先 (trước tiên) → 然后再 (sau đó mới).',
      },
      {
        type: 'fill',
        promptVi: 'Điền phó từ "suốt / luôn luôn": "Mưa rơi suốt cả buổi chiều."',
        sentence: '雨 ___ 下了一整个下午。',
        pinyinHint: 'Yǔ ___ xià le yì zhěnggè xiàwǔ.',
        options: ['一直', '先', '再', '最'],
        answer: '一直',
        explanation: '一直 diễn tả trạng thái/hành động liên tục không ngừng nghỉ.',
      },
    ],
  },
];
