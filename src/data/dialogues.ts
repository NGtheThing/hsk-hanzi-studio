export interface DialogueBlank {
  id: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface DialogueLine {
  speaker: 'A' | 'B';
  name: string;
  /** Full correct Chinese sentence (used for audio playback after solved or listening) */
  fullZh: string;
  /** Display template with ___ if this line has a blank */
  templateZh: string;
  py: string;
  /** Pinyin with ___ placed at the exact blank position */
  templatePy?: string;
  /** Exact Pinyin for the missing word */
  answerPy?: string;
  vi: string;
  blank?: DialogueBlank;
}

export interface ClozeDialogue {
  id: string;
  level: 1 | 2 | 3;
  title: string;
  scenario: string;
  lines: DialogueLine[];
}

export interface PassageSentence {
  zh: string;
  py: string;
  vi: string;
}

export interface PassageQuestion {
  type: 'tf' | 'mcq';
  questionZh: string;
  questionVi: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface ListeningPassage {
  id: string;
  level: 1 | 2 | 3;
  title: string;
  topic: string;
  sentences: PassageSentence[];
  questions: PassageQuestion[];
}

export const CLOZE_DIALOGUES: ClozeDialogue[] = [
  // ==================== HSK 1 (3 hội thoại) ====================
  {
    id: 'dlg-hsk1-1',
    level: 1,
    title: 'Làm quen bạn học mới',
    scenario: 'Ngày đầu tiên gặp nhau ở lớp học tiếng Trung',
    lines: [
      {
        speaker: 'A', name: 'Tiểu Minh',
        fullZh: '你好！请问，你叫什么名字？',
        templateZh: '你好！请问，你叫 ___ 名字？',
        py: 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?',
        templatePy: 'Nǐ hǎo! Qǐngwèn, nǐ jiào ___ míngzi?',
        answerPy: 'shénme',
        vi: 'Xin chào! Xin hỏi bạn tên là gì?',
        blank: {
          id: 'b1',
          options: ['什么', '谁', '哪', '几'],
          answer: '什么',
          explanation: 'Dùng "什么名字" (tên là gì) để hỏi tên một cách tự nhiên.',
        },
      },
      {
        speaker: 'B', name: 'Lan',
        fullZh: '你好！我叫小兰。我是越南人，你呢？',
        templateZh: '你好！我叫小兰。我是越南人，你 ___ ？',
        py: 'Nǐ hǎo! Wǒ jiào Xiǎolán. Wǒ shì Yuènán rén, nǐ ne?',
        templatePy: 'Nǐ hǎo! Wǒ jiào Xiǎolán. Wǒ shì Yuènán rén, nǐ ___ ?',
        answerPy: 'ne',
        vi: 'Chào bạn! Mình tên Tiểu Lan. Mình là người Việt Nam, còn bạn thì sao?',
        blank: {
          id: 'b2',
          options: ['呢', '吗', '吧', '了'],
          answer: '呢',
          explanation: 'Dùng "你呢？" để hỏi ngược lại "còn bạn thì sao?".',
        },
      },
      {
        speaker: 'A', name: 'Tiểu Minh',
        fullZh: '我是中国人。很高兴认识你！',
        templateZh: '我是中国人。很高兴认识你！',
        py: 'Wǒ shì Zhōngguó rén. Hěn gāoxìng rènshi nǐ!',
        vi: 'Mình là người Trung Quốc. Rất vui được quen bạn!',
      },
      {
        speaker: 'B', name: 'Lan',
        fullZh: '你也是这里的学生吗？',
        templateZh: '你也 ___ 这里的学生吗？',
        py: 'Nǐ yě shì zhèlǐ de xuésheng ma?',
        templatePy: 'Nǐ yě ___ zhèlǐ de xuésheng ma?',
        answerPy: 'shì',
        vi: 'Bạn cũng là học sinh ở đây phải không?',
        blank: {
          id: 'b3',
          options: ['是', '有', '在', '去'],
          answer: '是',
          explanation: 'Nối chủ ngữ với danh từ nghề nghiệp/thân phận (学生) dùng động từ 是.',
        },
      },
      {
        speaker: 'A', name: 'Tiểu Minh',
        fullZh: '对，我们一起去教室吧！',
        templateZh: '对，我们一起去教室 ___ ！',
        py: 'Duì, wǒmen yìqǐ qù jiàoshì ba!',
        templatePy: 'Duì, wǒmen yìqǐ qù jiàoshì ___ !',
        answerPy: 'ba',
        vi: 'Đúng vậy, chúng ta cùng đi tới phòng học nhé!',
        blank: {
          id: 'b4',
          options: ['吧', '吗', '的', '过'],
          answer: '吧',
          explanation: 'Trợ từ 吧 ở cuối câu dùng để rủ rê, đề nghị thân mật ("nhé").',
        },
      },
    ],
  },
  {
    id: 'dlg-hsk1-2',
    level: 1,
    title: 'Mua hoa quả ở chợ',
    scenario: 'Chọn táo và dưa hấu tươi ngon',
    lines: [
      {
        speaker: 'A', name: 'Chủ quán',
        fullZh: '你好！你想买什么水果？',
        templateZh: '你好！你想买什么水果？',
        py: 'Nǐ hǎo! Nǐ xiǎng mǎi shénme shuǐguǒ?',
        vi: 'Chào bạn! Bạn muốn mua trái cây gì?',
      },
      {
        speaker: 'B', name: 'Khách',
        fullZh: '这些红苹果多少钱？',
        templateZh: '这些红苹果 ___ 钱？',
        py: 'Zhèxiē hóng píngguǒ duōshao qián?',
        templatePy: 'Zhèxiē hóng píngguǒ ___ qián?',
        answerPy: 'duōshao',
        vi: 'Chỗ táo đỏ này bao nhiêu tiền?',
        blank: {
          id: 'b1',
          options: ['多少', '怎么', '哪儿', '谁'],
          answer: '多少',
          explanation: 'Hỏi giá tiền luôn dùng cấu trúc "多少钱？".',
        },
      },
      {
        speaker: 'A', name: 'Chủ quán',
        fullZh: '十块钱三个，非常甜！',
        templateZh: '十块钱三 ___ ，非常甜！',
        py: 'Shí kuài qián sān gè, fēicháng tián!',
        templatePy: 'Shí kuài qián sān ___ , fēicháng tián!',
        answerPy: 'gè',
        vi: 'Mười tệ ba quả, vô cùng ngọt luôn!',
        blank: {
          id: 'b2',
          options: ['个', '本', '条', '张'],
          answer: '个',
          explanation: 'Lượng từ thông dụng cho quả táo (苹果) là 个.',
        },
      },
      {
        speaker: 'B', name: 'Khách',
        fullZh: '好，我要三个苹果和一个西瓜。',
        templateZh: '好，我 ___ 三个苹果和一个西瓜。',
        py: 'Hǎo, wǒ yào sān gè píngguǒ hé yí gè xīguā.',
        templatePy: 'Hǎo, wǒ ___ sān gè píngguǒ hé yí gè xīguā.',
        answerPy: 'yào',
        vi: 'Được, tôi lấy ba quả táo và một quả dưa hấu.',
        blank: {
          id: 'b3',
          options: ['要', '会', '在', '叫'],
          answer: '要',
          explanation: 'Khi mua hàng hoặc gọi món, dùng 要 (lấy / muốn).',
        },
      },
      {
        speaker: 'A', name: 'Chủ quán',
        fullZh: '一共二十五块钱，谢谢！',
        templateZh: '一共二十五块钱，谢谢！',
        py: 'Yígòng èrshíwǔ kuài qián, xièxie!',
        vi: 'Tổng cộng 25 tệ, cảm ơn bạn!',
      },
    ],
  },
  {
    id: 'dlg-hsk1-3',
    level: 1,
    title: 'Hẹn giờ ăn trưa',
    scenario: 'Rủ bạn học đi ăn cơm vào buổi trưa',
    lines: [
      {
        speaker: 'A', name: 'Hoa',
        fullZh: '现在几点了？',
        templateZh: '现在 ___ 点了？',
        py: 'Xiànzài jǐ diǎn le?',
        templatePy: 'Xiànzài ___ diǎn le?',
        answerPy: 'jǐ',
        vi: 'Bây giờ là mấy giờ rồi?',
        blank: {
          id: 'b1',
          options: ['几', '多少', '什么', '怎么'],
          answer: '几',
          explanation: 'Hỏi giờ trong tiếng Trung luôn nói "几点了？".',
        },
      },
      {
        speaker: 'B', name: 'Minh',
        fullZh: '现在十一点半了。你饿了吗？',
        templateZh: '现在十一点 ___ 了。你饿了吗？',
        py: 'Xiànzài shíyī diǎn bàn le. Nǐ è le ma?',
        templatePy: 'Xiànzài shíyī diǎn ___ le. Nǐ è le ma?',
        answerPy: 'bàn',
        vi: 'Bây giờ là 11 giờ rưỡi rồi. Bạn đói chưa?',
        blank: {
          id: 'b2',
          options: ['半', '全', '多', '少'],
          answer: '半',
          explanation: '十一点半 = 11 giờ rưỡi (30 phút).',
        },
      },
      {
        speaker: 'A', name: 'Hoa',
        fullZh: '有点儿饿。中午我们在哪儿吃饭？',
        templateZh: '有点儿饿。中午我们 ___ 哪儿吃饭？',
        py: 'Yǒudiǎnr è. Zhōngwǔ wǒmen zài nǎr chīfàn?',
        templatePy: 'Yǒudiǎnr è. Zhōngwǔ wǒmen ___ nǎr chīfàn?',
        answerPy: 'zài',
        vi: 'Hơi đói rồi. Trưa nay chúng ta ăn cơm ở đâu?',
        blank: {
          id: 'b3',
          options: ['在', '去', '到', '来'],
          answer: '在',
          explanation: 'Chỉ nơi diễn ra hành động ăn cơm dùng 在 + Địa điểm + 吃饭.',
        },
      },
      {
        speaker: 'B', name: 'Minh',
        fullZh: '学校前面有一家饭馆，菜很好吃。',
        templateZh: '学校前面 ___ 一家饭馆，菜很好吃。',
        py: 'Xuéxiào qiánmiàn yǒu yì jiā fànguǎn, cài hěn hǎochī.',
        templatePy: 'Xuéxiào qiánmiàn ___ yì jiā fànguǎn, cài hěn hǎochī.',
        answerPy: 'yǒu',
        vi: 'Phía trước trường có một quán ăn, món ăn rất ngon.',
        blank: {
          id: 'b4',
          options: ['有', '是', '在', '和'],
          answer: '有',
          explanation: 'Câu tồn tại: Địa điểm (学校前面) + 有 + Sự vật (一家饭馆).',
        },
      },
    ],
  },

  // ==================== HSK 2 (3 hội thoại) ====================
  {
    id: 'dlg-hsk2-1',
    level: 2,
    title: 'Hỏi thăm thời tiết & kế hoạch cuối tuần',
    scenario: 'Hai người bạn bàn chuyện đi leo núi vào thứ Bảy',
    lines: [
      {
        speaker: 'A', name: 'Nam',
        fullZh: '今天的天气比昨天冷一点儿。',
        templateZh: '今天的天气 ___ 昨天冷一点儿。',
        py: 'Jīntiān de tiānqì bǐ zuótiān lěng yìdiǎnr.',
        templatePy: 'Jīntiān de tiānqì ___ zuótiān lěng yìdiǎnr.',
        answerPy: 'bǐ',
        vi: 'Thời tiết hôm nay lạnh hơn hôm qua một chút.',
        blank: {
          id: 'b1',
          options: ['比', '跟', '和', '被'],
          answer: '比',
          explanation: 'Câu so sánh hơn dùng cấu trúc A 比 B + Tính từ + 一点儿.',
        },
      },
      {
        speaker: 'B', name: 'Linh',
        fullZh: '是啊，听说星期六是大晴天，很暖和。',
        templateZh: '是啊，听说星期六是大晴天，很暖和。',
        py: 'Shì a, tīngshuō xīngqīliù shì dà qíngtiān, hěn nuǎnhuo.',
        vi: 'Đúng vậy, nghe nói thứ Bảy trời nắng đẹp, rất ấm áp.',
      },
      {
        speaker: 'A', name: 'Nam',
        fullZh: '如果星期六不下雨，我们就去爬山吧！',
        templateZh: '___ 星期六不下雨，我们就去爬山吧！',
        py: 'Rúguǒ xīngqīliù bú xià yǔ, wǒmen jiù qù páshān ba!',
        templatePy: '___ xīngqīliù bú xià yǔ, wǒmen jiù qù páshān ba!',
        answerPy: 'Rúguǒ',
        vi: 'Nếu thứ Bảy không mưa thì chúng ta đi leo núi nhé!',
        blank: {
          id: 'b2',
          options: ['如果', '因为', '虽然', '但是'],
          answer: '如果',
          explanation: 'Cặp liên từ giả thiết chuẩn: 如果…就… (Nếu… thì…).',
        },
      },
      {
        speaker: 'B', name: 'Linh',
        fullZh: '太好了！你去过那座山吗？',
        templateZh: '太好了！你去 ___ 那座山吗？',
        py: 'Tài hǎo le! Nǐ qùguo nà zuò shān ma?',
        templatePy: 'Tài hǎo le! Nǐ qù ___ nà zuò shān ma?',
        answerPy: 'guo',
        vi: 'Tuyệt quá! Bạn đã từng đi ngọn núi đó chưa?',
        blank: {
          id: 'b3',
          options: ['过', '着', '得', '了'],
          answer: '过',
          explanation: 'Hỏi về trải nghiệm trong quá khứ dùng V + 过.',
        },
      },
      {
        speaker: 'A', name: 'Nam',
        fullZh: '没去过，听说那里的风景非常美！',
        templateZh: '___ 去过，听说那里的风景非常美！',
        py: 'Méi qùguo, tīngshuō nàlǐ de fēngjǐng fēicháng měi!',
        templatePy: '___ qùguo, tīngshuō nàlǐ de fēngjǐng fēicháng měi!',
        answerPy: 'Méi',
        vi: 'Chưa từng đi, nghe nói phong cảnh ở đó vô cùng đẹp!',
        blank: {
          id: 'b4',
          options: ['没', '不', '别', '无'],
          answer: '没',
          explanation: 'Phủ định của V + 过 luôn là 没 + V + 过.',
        },
      },
    ],
  },
  {
    id: 'dlg-hsk2-2',
    level: 2,
    title: 'Ở quán ăn Trung Hoa',
    scenario: 'Khen món ăn ngon và hỏi đường tới nhà ga',
    lines: [
      {
        speaker: 'A', name: 'Khách',
        fullZh: '这碗牛肉面做得真好吃！',
        templateZh: '这碗牛肉面做 ___ 真好吃！',
        py: 'Zhè wǎn niúròumiàn zuò de zhēn hǎochī!',
        templatePy: 'Zhè wǎn niúròumiàn zuò ___ zhēn hǎochī!',
        answerPy: 'de',
        vi: 'Bát mì bò này nấu ngon thật đấy!',
        blank: {
          id: 'b1',
          options: ['得', '的', '地', '着'],
          answer: '得',
          explanation: 'Đánh giá mức độ sau động từ (做) bắt buộc dùng bổ ngữ trạng thái 得.',
        },
      },
      {
        speaker: 'B', name: 'Phục vụ',
        fullZh: '谢谢！您还要喝点儿什么吗？',
        templateZh: '谢谢！您 ___ 要喝点儿什么吗？',
        py: 'Xièxie! Nín hái yào hē diǎnr shénme ma?',
        templatePy: 'Xièxie! Nín ___ yào hē diǎnr shénme ma?',
        answerPy: 'hái',
        vi: 'Cảm ơn quý khách! Ngài còn muốn uống thêm gì không ạ?',
        blank: {
          id: 'b2',
          options: ['还', '才', '就', '再'],
          answer: '还',
          explanation: '还 mang nghĩa "còn / thêm nữa" trong câu hỏi thêm món.',
        },
      },
      {
        speaker: 'A', name: 'Khách',
        fullZh: '给我来一杯热绿茶吧。请问，地铁站离这儿远吗？',
        templateZh: '给我来一杯热绿茶吧。请问，地铁站 ___ 这儿远吗？',
        py: 'Gěi wǒ lái yì bēi rè lǜchá ba. Qǐngwèn, dìtiězhàn lí zhèr yuǎn ma?',
        templatePy: 'Gěi wǒ lái yì bēi rè lǜchá ba. Qǐngwèn, dìtiězhàn ___ zhèr yuǎn ma?',
        answerPy: 'lí',
        vi: 'Cho tôi một ly trà xanh nóng nhé. Xin hỏi ga tàu điện ngầm cách đây xa không?',
        blank: {
          id: 'b3',
          options: ['离', '从', '在', '向'],
          answer: '离',
          explanation: 'Hỏi khoảng cách giữa 2 địa điểm dùng cấu trúc A 离 B 远/近.',
        },
      },
      {
        speaker: 'B', name: 'Phục vụ',
        fullZh: '不远，出门一直往前走五分钟就到了。',
        templateZh: '不远，出门一直往前走五分钟 ___ 到了。',
        py: 'Bù yuǎn, chūmén yìzhí wǎng qián zǒu wǔ fēnzhōng jiù dào le.',
        templatePy: 'Bù yuǎn, chūmén yìzhí wǎng qián zǒu wǔ fēnzhōng ___ dào le.',
        answerPy: 'jiù',
        vi: 'Không xa đâu, ra cửa cứ đi thẳng về phía trước 5 phút là tới rồi.',
        blank: {
          id: 'b4',
          options: ['就', '才', '又', '更'],
          answer: '就',
          explanation: '就 biểu thị khoảng thời gian ngắn (chỉ 5 phút là tới ngay).',
        },
      },
    ],
  },
  {
    id: 'dlg-hsk2-3',
    level: 2,
    title: 'Thăm bạn bị cảm lạnh',
    scenario: 'Quan tâm bạn học đang nghỉ ốm ở nhà',
    lines: [
      {
        speaker: 'A', name: 'An',
        fullZh: '听说你昨天生病了，今天好一点儿了吗？',
        templateZh: '听说你昨天生病了，今天好一点儿了吗？',
        py: 'Tīngshuō nǐ zuótiān shēngbìng le, jīntiān hǎo yìdiǎnr le ma?',
        vi: 'Nghe nói hôm qua cậu bị ốm, hôm nay đỡ hơn chút nào chưa?',
      },
      {
        speaker: 'B', name: 'Huy',
        fullZh: '好多了，谢谢你来看我！',
        templateZh: '好多了，谢谢你来看我！',
        py: 'Hǎo duō le, xièxie nǐ lái kàn wǒ!',
        vi: 'Đỡ nhiều rồi, cảm ơn cậu đã qua thăm mình!',
      },
      {
        speaker: 'A', name: 'An',
        fullZh: '医生让你多喝热水，别吃太冷的东西。',
        templateZh: '医生 ___ 你多喝热水，别吃太冷的东西。',
        py: 'Yīshēng ràng nǐ duō hē rèshuǐ, bié chī tài lěng de dōngxi.',
        templatePy: 'Yīshēng ___ nǐ duō hē rèshuǐ, bié chī tài lěng de dōngxi.',
        answerPy: 'ràng',
        vi: 'Bác sĩ dặn cậu uống nhiều nước ấm, đừng ăn đồ quá lạnh.',
        blank: {
          id: 'b1',
          options: ['让', '被', '把', '比'],
          answer: '让',
          explanation: 'Cấu trúc cầu khiến: A 让 B + Động từ (Bác sĩ bảo/dặn bạn...).',
        },
      },
      {
        speaker: 'B', name: 'Huy',
        fullZh: '好的，我上午已经吃过药了。',
        templateZh: '好的，我上午 ___ 吃过药了。',
        py: 'Hǎo de, wǒ shàngwǔ yǐjīng chīguo yào le.',
        templatePy: 'Hǎo de, wǒ shàngwǔ ___ chīguo yào le.',
        answerPy: 'yǐjīng',
        vi: 'Ừ, sáng nay mình đã uống thuốc rồi.',
        blank: {
          id: 'b2',
          options: ['已经', '正在', '马上', '刚才'],
          answer: '已经',
          explanation: 'Cấu trúc 已经…了 diễn tả sự việc đã hoàn thành xong.',
        },
      },
      {
        speaker: 'A', name: 'An',
        fullZh: '这几天别太累，好好休息，下周再上课吧。',
        templateZh: '这几天 ___ 太累，好好休息，下周再上课吧。',
        py: 'Zhè jǐ tiān bié tài lèi, hǎohǎo xiūxi, xiàzhōu zài shàngkè ba.',
        templatePy: 'Zhè jǐ tiān ___ tài lèi, hǎohǎo xiūxi, xiàzhōu zài shàngkè ba.',
        answerPy: 'bié',
        vi: 'Mấy hôm nay đừng quá mệt, nghỉ ngơi cho khỏe, tuần sau đi học lại nhé.',
        blank: {
          id: 'b3',
          options: ['别', '没', '不', '无'],
          answer: '别',
          explanation: 'Lời khuyên ngăn "đừng..." dùng 别 + Động từ/Tính từ.',
        },
      },
    ],
  },

  // ==================== HSK 3 (3 hội thoại) ====================
  {
    id: 'dlg-hsk3-1',
    level: 3,
    title: 'Dọn dẹp phòng & tìm chìa khóa',
    scenario: 'Sử dụng nhuần nhuyễn câu chữ 把, bổ ngữ kết quả và 被',
    lines: [
      {
        speaker: 'A', name: 'Chị gái',
        fullZh: '快下雨了，你把窗户关上了吗？',
        templateZh: '快下雨了，你 ___ 窗户关上了吗？',
        py: 'Kuài xià yǔ le, nǐ bǎ chuānghu guānshàng le ma?',
        templatePy: 'Kuài xià yǔ le, nǐ ___ chuānghu guānshàng le ma?',
        answerPy: 'bǎ',
        vi: 'Sắp mưa rồi, em đã đóng cửa sổ lại chưa?',
        blank: {
          id: 'b1',
          options: ['把', '被', '比', '让'],
          answer: '把',
          explanation: 'Câu chữ 把: Chủ ngữ (你) + 把 + Tân ngữ (窗户) + 关上了.',
        },
      },
      {
        speaker: 'B', name: 'Em trai',
        fullZh: '已经关好了。可是我的手机找不到了！',
        templateZh: '已经关好了。可是我的手机找 ___ 了！',
        py: 'Yǐjīng guānhǎo le. Kěshì wǒ de shǒujī zhǎobudào le!',
        templatePy: 'Yǐjīng guānhǎo le. Kěshì wǒ de shǒujī zhǎo ___ le!',
        answerPy: 'budào',
        vi: 'Đóng kỹ rồi ạ. Nhưng mà điện thoại của em tìm không thấy đâu nữa!',
        blank: {
          id: 'b2',
          options: ['不到', '没到', '得到', '不到位'],
          answer: '不到',
          explanation: 'Bổ ngữ khả năng dạng phủ định: 找不到 (tìm không thấy).',
        },
      },
      {
        speaker: 'A', name: 'Chị gái',
        fullZh: '刚才你是不是把它放在书包里了？',
        templateZh: '___ 你是不是把它放在书包里了？',
        py: 'Gāngcái nǐ shìbushì bǎ tā fàng zài shūbāo lǐ le?',
        templatePy: '___ nǐ shìbushì bǎ tā fàng zài shūbāo lǐ le?',
        answerPy: 'Gāngcái',
        vi: 'Vừa nãy có phải em bỏ nó vào trong cặp sách rồi không?',
        blank: {
          id: 'b3',
          options: ['刚才', '刚', '就要', '快要'],
          answer: '刚才',
          explanation: 'Đứng đầu câu trước chủ ngữ 你 chỉ có thể dùng danh từ thời gian 刚才 (vừa nãy).',
        },
      },
      {
        speaker: 'B', name: 'Em trai',
        fullZh: '啊，找到了！原来被书盖住了。',
        templateZh: '啊，找到了！原来 ___ 书盖住了。',
        py: 'A, zhǎodào le! Yuánlái bèi shū gàizhù le.',
        templatePy: 'A, zhǎodào le! Yuánlái ___ shū gàizhù le.',
        answerPy: 'bèi',
        vi: 'A, tìm thấy rồi! Hóa ra bị sách đè che mất.',
        blank: {
          id: 'b4',
          options: ['被', '把', '给', '往'],
          answer: '被',
          explanation: 'Điện thoại chịu tác động "bị sách che mất" → dùng câu bị động chữ 被.',
        },
      },
    ],
  },
  {
    id: 'dlg-hsk3-2',
    level: 3,
    title: 'Bí quyết học tốt tiếng Trung',
    scenario: 'Chia sẻ kinh nghiệm luyện thi HSK 3 đạt điểm cao',
    lines: [
      {
        speaker: 'A', name: 'Tuấn',
        fullZh: '你的汉语说得越来越流利了，有什么好办法吗？',
        templateZh: '你的汉语说得 ___ 流利了，有什么好办法吗？',
        py: 'Nǐ de Hànyǔ shuō de yuèláiyuè liúlì le, yǒu shénme hǎo bànfǎ ma?',
        templatePy: 'Nǐ de Hànyǔ shuō de ___ liúlì le, yǒu shénme hǎo bànfǎ ma?',
        answerPy: 'yuèláiyuè',
        vi: 'Tiếng Hán của cậu nói ngày càng lưu loát, có bí quyết gì hay không?',
        blank: {
          id: 'b1',
          options: ['越来越', '越越', '更加越', '很越'],
          answer: '越来越',
          explanation: 'Cấu trúc tăng tiến theo thời gian: 越来越 + Tính từ (ngày càng...).',
        },
      },
      {
        speaker: 'B', name: 'Mai',
        fullZh: '其实只要每天坚持练习半小时，就能进步很快。',
        templateZh: '其实 ___ 每天坚持练习半小时，就能进步很快。',
        py: 'Qíshí zhǐyào měitiān jiānchí liànxí bàn xiǎoshí, jiù néng jìnbù hěn kuài.',
        templatePy: 'Qíshí ___ měitiān jiānchí liànxí bàn xiǎoshí, jiù néng jìnbù hěn kuài.',
        answerPy: 'zhǐyào',
        vi: 'Thật ra chỉ cần mỗi ngày kiên trì luyện nửa tiếng là có thể tiến bộ rất nhanh.',
        blank: {
          id: 'b2',
          options: ['只要', '只有', '虽然', '不仅'],
          answer: '只要',
          explanation: 'Cặp điều kiện chuẩn: 只要…就… (Chỉ cần… thì…).',
        },
      },
      {
        speaker: 'A', name: 'Tuấn',
        fullZh: '你平时喜欢听广播还是看中国电影？',
        templateZh: '你平时喜欢听广播 ___ 看中国电影？',
        py: 'Nǐ píngshí xǐhuan tīng guǎngbō háishi kàn Zhōngguó diànyǐng?',
        templatePy: 'Nǐ píngshí xǐhuan tīng guǎngbō ___ kàn Zhōngguó diànyǐng?',
        answerPy: 'háishi',
        vi: 'Ngày thường cậu thích nghe đài hay xem phim Trung Quốc?',
        blank: {
          id: 'b3',
          options: ['还是', '或者', '而且', '并且'],
          answer: '还是',
          explanation: 'Trong câu hỏi lựa chọn A hay B luôn dùng 还是.',
        },
      },
      {
        speaker: 'B', name: 'Mai',
        fullZh: '我都喜欢！而且我每天先复习汉字，再练对话。',
        templateZh: '我都喜欢！___ 我每天先复习汉字，再练对话。',
        py: 'Wǒ dōu xǐhuan! Érqiě wǒ měitiān xiān fùxí Hànzì, zài liàn duìhuà.',
        templatePy: 'Wǒ dōu xǐhuan! ___ wǒ měitiān xiān fùxí Hànzì, zài liàn duìhuà.',
        answerPy: 'Érqiě',
        vi: 'Mình thích cả hai! Hơn nữa mỗi ngày mình ôn chữ Hán trước rồi mới luyện hội thoại.',
        blank: {
          id: 'b4',
          options: ['而且', '但是', '所以', '不过'],
          answer: '而且',
          explanation: 'Bổ sung thêm ý tăng tiến dùng 而且 (hơn nữa).',
        },
      },
    ],
  },
  {
    id: 'dlg-hsk3-3',
    level: 3,
    title: 'Đặt vé đi du lịch Bắc Kinh',
    scenario: 'Chọn phương tiện và chuẩn bị cho kỳ nghỉ thu',
    lines: [
      {
        speaker: 'A', name: 'Hùng',
        fullZh: '下个月就要放假了，你打算去哪儿玩？',
        templateZh: '下个月 ___ 放假了，你打算去哪儿玩？',
        py: 'Xià gè yuè jiùyào fàngjià le, nǐ dǎsuàn qù nǎr wán?',
        templatePy: 'Xià gè yuè ___ fàngjià le, nǐ dǎsuàn qù nǎr wán?',
        answerPy: 'jiùyào',
        vi: 'Tháng sau sắp được nghỉ lễ rồi, cậu dự định đi đâu chơi?',
        blank: {
          id: 'b1',
          options: ['就要', '快要', '刚才', '一直'],
          answer: '就要',
          explanation: 'Khi có mốc thời gian cụ thể (下个月) phía trước, bắt buộc dùng 就要…了 (không dùng 快要…了).',
        },
      },
      {
        speaker: 'B', name: 'Thảo',
        fullZh: '我想去北京，因为北京的秋天不仅凉快，而且风景特别美。',
        templateZh: '我想去北京，因为北京的秋天 ___ 凉快，而且风景特别美。',
        py: 'Wǒ xiǎng qù Běijīng, yīnwèi Běijīng de qiūtiān bùjǐn liángkuai, érqiě fēngjǐng tèbié měi.',
        templatePy: 'Wǒ xiǎng qù Běijīng, yīnwèi Běijīng de qiūtiān ___ liángkuai, érqiě fēngjǐng tèbié měi.',
        answerPy: 'bùjǐn',
        vi: 'Mình muốn đi Bắc Kinh, vì mùa thu Bắc Kinh không những mát mẻ mà phong cảnh còn đặc biệt đẹp.',
        blank: {
          id: 'b2',
          options: ['不仅', '虽然', '如果', '只要'],
          answer: '不仅',
          explanation: 'Cặp tăng tiến cố định: 不仅…而且… (không những… mà còn…).',
        },
      },
      {
        speaker: 'A', name: 'Hùng',
        fullZh: '坐飞机或者坐高铁都可以，我帮你查一下票吧。',
        templateZh: '坐飞机 ___ 坐高铁都可以，我帮你查一下票吧。',
        py: 'Zuò fēijī huòzhě zuò gāotiě dōu kěyǐ, wǒ bāng nǐ chá yíxià piào ba.',
        templatePy: 'Zuò fēijī ___ zuò gāotiě dōu kěyǐ, wǒ bāng nǐ chá yíxià piào ba.',
        answerPy: 'huòzhě',
        vi: 'Đi máy bay hoặc tàu cao tốc đều được, để mình tra vé giúp cậu nhé.',
        blank: {
          id: 'b3',
          options: ['或者', '还是', '一边', '不如'],
          answer: '或者',
          explanation: 'Trong câu trần thuật nêu lựa chọn (đều được) dùng 或者.',
        },
      },
      {
        speaker: 'B', name: 'Thảo',
        fullZh: '太感谢你了！回来以后我给你带好吃的礼物。',
        templateZh: '太感谢你了！___ 以后我给你带好吃的礼物。',
        py: 'Tài gǎnxiè nǐ le! Huílái yǐhòu wǒ gěi nǐ dài hǎochī de lǐwù.',
        templatePy: 'Tài gǎnxiè nǐ le! ___ yǐhòu wǒ gěi nǐ dài hǎochī de lǐwù.',
        answerPy: 'Huílái',
        vi: 'Cảm ơn cậu nhiều lắm! Sau khi quay về mình sẽ mang quà ngon về cho cậu.',
        blank: {
          id: 'b4',
          options: ['回来', '回去', '起来', '下去'],
          answer: '回来',
          explanation: 'Quay trở về nơi người nói đang ở hiện tại dùng bổ ngữ xu hướng 回来.',
        },
      },
    ],
  },
];

export const LISTENING_PASSAGES: ListeningPassage[] = [
  // ==================== HSK 1 (3 đoạn văn) ====================
  {
    id: 'lsn-hsk1-1',
    level: 1,
    title: 'Gia đình của Tiểu Minh',
    topic: 'Gia đình & Nghề nghiệp',
    sentences: [
      { zh: '大家好，我叫小明，今年二十岁。', py: 'Dàjiā hǎo, wǒ jiào Xiǎomíng, jīnnián èrshí suì.', vi: 'Chào mọi người, mình tên Tiểu Minh, năm nay 20 tuổi.' },
      { zh: '我家有四口人：爸爸、妈妈、妹妹和我。', py: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, mèimei hé wǒ.', vi: 'Nhà mình có 4 người: bố, mẹ, em gái và mình.' },
      { zh: '我爸爸是医生，他在医院工作。', py: 'Wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò.', vi: 'Bố mình là bác sĩ, bố làm việc ở bệnh viện.' },
      { zh: '我妈妈是老师，她教汉语。', py: 'Wǒ māma shì lǎoshī, tā jiāo Hànyǔ.', vi: 'Mẹ mình là giáo viên, mẹ dạy tiếng Hán.' },
      { zh: '我们家还有一只可爱的白色小猫。', py: 'Wǒmen jiā hái yǒu yì zhī kě\'ài de báisè xiǎomāo.', vi: 'Nhà mình còn có một chú mèo trắng nhỏ rất đáng yêu.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '小明家有几口人？',
        questionVi: 'Nhà Tiểu Minh có mấy người?',
        options: ['三口人 (3 người)', '四口人 (4 người)', '五口人 (5 người)', '两口人 (2 người)'],
        answer: '四口人 (4 người)',
        explanation: 'Đoạn văn nói: "我家有四口人：爸爸、妈妈、妹妹和我。"',
      },
      {
        type: 'mcq',
        questionZh: '小明的妈妈做什么工作？',
        questionVi: 'Mẹ của Tiểu Minh làm nghề gì?',
        options: ['医生 (Bác sĩ)', '老师 (Giáo viên)', '学生 (Học sinh)', '服务员 (Phục vụ)'],
        answer: '老师 (Giáo viên)',
        explanation: '"我妈妈是老师，她教汉语。" (Bố mới là bác sĩ).',
      },
      {
        type: 'tf',
        questionZh: '小明家养了一只黑色小狗。',
        questionVi: 'Đúng hay Sai: Nhà Tiểu Minh nuôi một con chó nhỏ màu đen.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Nhà Tiểu Minh nuôi một con MÈO nhỏ màu TRẮNG (一只可爱的白色小猫).',
      },
    ],
  },
  {
    id: 'lsn-hsk1-2',
    level: 1,
    title: 'Một ngày của tôi',
    topic: 'Thời gian & Sinh hoạt',
    sentences: [
      { zh: '我每天早上六点半起床。', py: 'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng.', vi: 'Mỗi sáng tôi thức dậy lúc 6 giờ 30.' },
      { zh: '七点我吃早饭，通常吃鸡蛋和喝牛奶。', py: 'Qī diǎn wǒ chī zǎofàn, tōngcháng chī jīdàn hé hē niúnǎi.', vi: '7 giờ tôi ăn sáng, thường ăn trứng gà và uống sữa.' },
      { zh: '上午八点到十一点半，我在学校学习中文。', py: 'Shàngwǔ bā diǎn dào shíyī diǎn bàn, wǒ zài xuéxiào xuéxí Zhōngwén.', vi: 'Từ 8 giờ đến 11 giờ rưỡi sáng tôi học tiếng Trung ở trường.' },
      { zh: '下午四点我和同学一起去公园打球。', py: 'Xiàwǔ sì diǎn wǒ hé tóngxué yìqǐ qù gōngyuán dǎqiú.', vi: '4 giờ chiều tôi cùng bạn học ra công viên chơi bóng.' },
      { zh: '晚上十点我就睡觉了。', py: 'Wǎnshang shí diǎn wǒ jiù shuìjiào le.', vi: '10 giờ tối là tôi đi ngủ rồi.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '“我”每天几点起床？',
        questionVi: 'Nhân vật "Tôi" thức dậy lúc mấy giờ mỗi ngày?',
        options: ['六点 (6:00)', '六点半 (6:30)', '七点 (7:00)', '八点 (8:00)'],
        answer: '六点半 (6:30)',
        explanation: '"我每天早上六点半起床。"',
      },
      {
        type: 'mcq',
        questionZh: '下午四点他做什么？',
        questionVi: '4 giờ chiều cậu ấy làm gì?',
        options: ['看书 (Đọc sách)', '打球 (Chơi bóng)', '做饭 (Nấu cơm)', '买菜 (Mua rau)'],
        answer: '打球 (Chơi bóng)',
        explanation: '"下午四点我和同学一起去公园打球。"',
      },
      {
        type: 'tf',
        questionZh: '早饭他常常吃米饭喝茶。',
        questionVi: 'Đúng hay Sai: Bữa sáng cậu ấy thường ăn cơm uống trà.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Bữa sáng cậu ấy ăn trứng gà và uống sữa (吃鸡蛋和喝牛奶).',
      },
    ],
  },
  {
    id: 'lsn-hsk1-3',
    level: 1,
    title: 'Quả yêu thích bốn mùa',
    topic: 'Ẩm thực & Hoa quả',
    sentences: [
      { zh: '我们一家人都非常喜欢吃水果。', py: 'Wǒmen yìjiā rén dōu fēicháng xǐhuan chī shuǐguǒ.', vi: 'Cả nhà tôi ai cũng rất thích ăn trái cây.' },
      { zh: '夏天很热，爸爸最喜欢吃又大又甜的西瓜。', py: 'Xiàtiān hěn rè, bàba zuì xǐhuan chī yòu dà yòu tián de xīguā.', vi: 'Mùa hè rất nóng, bố thích nhất ăn dưa hấu vừa to vừa ngọt.' },
      { zh: '妈妈喜欢吃红苹果和紫葡萄。', py: 'Māma xǐhuan chī hóng píngguǒ hé zǐ pútao.', vi: 'Mẹ thích ăn táo đỏ và nho tím.' },
      { zh: '弟弟喜欢吃黄色的香蕉。', py: 'Dìdi xǐhuan chī huángsè de xiāngjiāo.', vi: 'Em trai thích ăn chuối màu vàng.' },
      { zh: '今天下午妈妈去商店买了很多水果。', py: 'Jīntiān xiàwǔ māma qù shāngdiàn mǎi le hěn duō shuǐguǒ.', vi: 'Chiều hôm nay mẹ đã đi cửa hàng mua rất nhiều hoa quả.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '爸爸夏天最喜欢吃什么？',
        questionVi: 'Mùa hè bố thích ăn gì nhất?',
        options: ['苹果 (Táo)', '西瓜 (Dưa hấu)', '香蕉 (Chuối)', '葡萄 (Nho)'],
        answer: '西瓜 (Dưa hấu)',
        explanation: '"夏天很热，爸爸最喜欢吃又大又甜的西瓜。"',
      },
      {
        type: 'mcq',
        questionZh: '谁喜欢吃香蕉？',
        questionVi: 'Ai thích ăn chuối?',
        options: ['爸爸 (Bố)', '妈妈 (Mẹ)', '弟弟 (Em trai)', '哥哥 (Anh trai)'],
        answer: '弟弟 (Em trai)',
        explanation: '"弟弟喜欢吃黄色的香蕉。"',
      },
      {
        type: 'tf',
        questionZh: '今天上午妈妈去买了水果。',
        questionVi: 'Đúng hay Sai: Sáng hôm nay mẹ đã đi mua hoa quả.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Mẹ đi mua vào buổi CHIỀU hôm nay (今天下午), không phải buổi sáng.',
      },
    ],
  },

  // ==================== HSK 2 (3 đoạn văn) ====================
  {
    id: 'lsn-hsk2-1',
    level: 2,
    title: 'Bốn mùa ở Bắc Kinh',
    topic: 'Thời tiết & Bốn mùa',
    sentences: [
      { zh: '北京一年有四个季节：春、夏、秋、冬。', py: 'Běijīng yì nián yǒu sì gè jìjié: chūn, xià, qiū, dōng.', vi: 'Bắc Kinh một năm có bốn mùa: xuân, hạ, thu, đông.' },
      { zh: '春天常常刮风，但是公园里的桃花都开了。', py: 'Chūntiān chángcháng guāfēng, dànshì gōngyuán lǐ de táohuā dōu kāi le.', vi: 'Mùa xuân thường có gió, nhưng hoa đào trong công viên đều nở rộ.' },
      { zh: '夏天比较热，有时候会下大雨。', py: 'Xiàtiān bǐjiào rè, yǒushíhou huì xià dàyǔ.', vi: 'Mùa hè khá nóng, thỉnh thoảng sẽ có mưa lớn.' },
      { zh: '北京的秋天不冷不热，天气非常舒服，是最好的旅游季节。', py: 'Běijīng de qiūtiān bù lěng bú rè, tiānqì fēicháng shūfu, shì zuì hǎo de lǚyóu jìjié.', vi: 'Mùa thu Bắc Kinh không lạnh không nóng, thời tiết vô cùng dễ chịu, là mùa du lịch đẹp nhất.' },
      { zh: '冬天虽然很冷，但是可以看到美丽的白雪。', py: 'Dōngtiān suīrán hěn lěng, dànshì kěyǐ kàndào měilì de báixuě.', vi: 'Mùa đông tuy rất lạnh, nhưng có thể ngắm nhìn tuyết trắng tuyệt đẹp.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '北京哪个季节最适合旅游？',
        questionVi: 'Mùa nào ở Bắc Kinh thích hợp để du lịch nhất?',
        options: ['春天 (Mùa xuân)', '夏天 (Mùa hè)', '秋天 (Mùa thu)', '冬天 (Mùa đông)'],
        answer: '秋天 (Mùa thu)',
        explanation: '"北京的秋天不冷不热…是最好的旅游季节。"',
      },
      {
        type: 'mcq',
        questionZh: '北京的春天有什么特点？',
        questionVi: 'Mùa xuân ở Bắc Kinh có đặc điểm gì?',
        options: ['常下雪 (Hay có tuyết)', '常刮风、桃花开 (Hay có gió, hoa đào nở)', '非常热 (Rất nóng)', '每天下大雨 (Ngày nào cũng mưa to)'],
        answer: '常刮风、桃花开 (Hay có gió, hoa đào nở)',
        explanation: '"春天常常刮风，但是公园里的桃花都开了。"',
      },
      {
        type: 'tf',
        questionZh: '北京的冬天不下雪。',
        questionVi: 'Đúng hay Sai: Mùa đông Bắc Kinh không có tuyết rơi.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Mùa đông Bắc Kinh tuy lạnh nhưng có thể ngắm tuyết trắng (可以看到美丽的白雪).',
      },
    ],
  },
  {
    id: 'lsn-hsk2-2',
    level: 2,
    title: 'Đôi giày chạy bộ mới',
    topic: 'Mua sắm & Thể thao',
    sentences: [
      { zh: '上个星期天，我去了学校附近的一家商店。', py: 'Shàng gè xīngqītiān, wǒ qù le xuéxiào fùjìn de yì jiā shāngdiàn.', vi: 'Chủ nhật tuần trước tôi đến một cửa hàng gần trường.' },
      { zh: '我想买一双运动鞋，因为我每天早上都要跑步。', py: 'Wǒ xiǎng mǎi yì shuāng yùndòngxié, yīnwèi wǒ měitiān zǎoshang dōu yào pǎobù.', vi: 'Tôi muốn mua một đôi giày thể thao, vì mỗi sáng tôi đều chạy bộ.' },
      { zh: '白色的鞋比黑色的贵五十块钱，但是穿起来更轻更舒服。', py: 'Báisè de xié bǐ hēisè de guì wǔshí kuài qián, dànshì chuān qǐlái gèng qīng gèng shūfu.', vi: 'Đôi giày màu trắng đắt hơn màu đen 50 tệ, nhưng đi vào nhẹ và êm hơn.' },
      { zh: '最后我买了那双白色的运动鞋，一共两百块。', py: 'Zuìhòu wǒ mǎi le nà shuāng báisè de yùndòngxié, yígòng liǎngbǎi kuài.', vi: 'Cuối cùng tôi đã mua đôi giày thể thao màu trắng đó, tổng cộng 200 tệ.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '他为什么要买运动鞋？',
        questionVi: 'Tại sao anh ấy muốn mua giày thể thao?',
        options: ['要去爬山 (Để đi leo núi)', '每天早上跑步 (Để chạy bộ mỗi sáng)', '送给朋友 (Tặng cho bạn)', '原来的鞋丢了 (Đôi cũ bị mất)'],
        answer: '每天早上跑步 (Để chạy bộ mỗi sáng)',
        explanation: '"因为我每天早上都要跑步。"',
      },
      {
        type: 'mcq',
        questionZh: '黑色的运动鞋多少钱？',
        questionVi: 'Đôi giày màu đen giá bao nhiêu tiền?',
        options: ['150块 (150 tệ)', '200块 (200 tệ)', '250块 (250 tệ)', '50块 (50 tệ)'],
        answer: '150块 (150 tệ)',
        explanation: 'Giày trắng 200 tệ, đắt hơn giày đen 50 tệ → Giày đen giá 200 - 50 = 150 tệ!',
      },
      {
        type: 'tf',
        questionZh: '他觉得白色的鞋更轻更舒服。',
        questionVi: 'Đúng hay Sai: Anh ấy thấy đôi màu trắng nhẹ và êm hơn.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Đúng (对)',
        explanation: '"但是穿起来更轻更舒服。"',
      },
    ],
  },
  {
    id: 'lsn-hsk2-3',
    level: 2,
    title: 'Ông nội ở vùng nông thôn',
    topic: 'Gia đình & Cuộc sống',
    sentences: [
      { zh: '我的爷爷住在安静的农村，那里有一条清澈的小河。', py: 'Wǒ de yéye zhù zài ānjìng de nóngcūn, nàlǐ yǒu yì tiáo qīngchè de xiǎohé.', vi: 'Ông nội tôi sống ở vùng nông thôn yên bình, ở đó có một con sông nhỏ trong vắt.' },
      { zh: '房子后面有一个大花园，爷爷种了梅花、兰花和菊花。', py: 'Fángzi hòumiàn yǒu yí gè dà huāyuán, yéye zhòng le méihuā, lánhuā hé júhuā.', vi: 'Sau nhà có một khu vườn lớn, ông nội trồng hoa mai, hoa lan và hoa cúc.' },
      { zh: '爷爷每天早睡早起，还常常喝绿茶、看报纸。', py: 'Yéye měitiān zǎoshuì zǎoqǐ, hái chángcháng hē lǜchá, kàn bàozhǐ.', vi: 'Mỗi ngày ông đều ngủ sớm dậy sớm, còn hay uống trà xanh và đọc báo.' },
      { zh: '虽然爷爷七十多岁了，但是身体非常健康。', py: 'Suīrán yéye qīshí duō suì le, dànshì shēntǐ fēicháng jiànkāng.', vi: 'Tuy ông đã hơn 70 tuổi nhưng sức khỏe vô cùng tráng kiện.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '花园在房子的哪边？',
        questionVi: 'Khu vườn nằm ở phía nào của ngôi nhà?',
        options: ['前面 (Phía trước)', '后面 (Phía sau)', '左边 (Bên trái)', '右边 (Bên phải)'],
        answer: '后面 (Phía sau)',
        explanation: '"房子后面有一个大花园。"',
      },
      {
        type: 'mcq',
        questionZh: '爷爷平时有什么习惯？',
        questionVi: 'Ông nội ngày thường có thói quen gì?',
        options: ['早睡早起、喝绿茶、看报纸 (Ngủ sớm dậy sớm, uống trà xanh, đọc báo)', '每天去海边游泳 (Mỗi ngày đi biển bơi)', '晚上很晚睡觉 (Tối ngủ rất muộn)', '在医院工作 (Làm việc ở bệnh viện)'],
        answer: '早睡早起、喝绿茶、看报纸 (Ngủ sớm dậy sớm, uống trà xanh, đọc báo)',
        explanation: '"爷爷每天早睡早起，还常常喝绿茶、看报纸。"',
      },
      {
        type: 'tf',
        questionZh: '爷爷今年六十岁。',
        questionVi: 'Đúng hay Sai: Năm nay ông nội 60 tuổi.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Ông nội đã hơn 70 tuổi rồi (七十多岁了).',
      },
    ],
  },

  // ==================== HSK 3 (3 đoạn văn) ====================
  {
    id: 'lsn-hsk3-1',
    level: 3,
    title: 'Thói quen học 500 chữ Hán mỗi ngày',
    topic: 'Phương pháp học tập',
    sentences: [
      { zh: '刚开始学汉字的时候，我觉得汉字很难，总是写了就忘。', py: 'Gāng kāishǐ xué Hànzì de shíhou, wǒ juéde Hànzì hěn nán, zǒngshì xiě le jiù wàng.', vi: 'Khi mới bắt đầu học chữ Hán, tôi thấy chữ Hán rất khó, cứ viết xong là quên.' },
      { zh: '后来老师告诉我一个好办法：把五百个常用字分成十五个小组，每天认真练一组。', py: 'Hòulái lǎoshī gàosu wǒ yí gè hǎo bànfǎ: bǎ wǔbǎi gè chángyòngzì fēnchéng shíwǔ gè xiǎozǔ, měitiān rènzhēn liàn yì zǔ.', vi: 'Sau này thầy giáo chỉ cho tôi một cách hay: chia 500 chữ thông dụng thành 15 nhóm nhỏ, mỗi ngày nghiêm túc luyện một nhóm.' },
      { zh: '每个字先看清楚笔顺，再动手写三遍，直到真正记住为止。', py: 'Měi gè zì xiān kàn qīngchu bǐshùn, zài dòngshǒu xiě sān biàn, zhídào zhēnzhèng jìzhù wéizhǐ.', vi: 'Mỗi chữ xem rõ thứ tự nét trước, rồi tự tay viết 3 lần cho đến khi thực sự nhớ vững.' },
      { zh: '坚持了两个月以后，我不仅认识了全部汉字，而且越写越快，越写越好看！', py: 'Jiānchí le liǎng gè yuè yǐhòu, wǒ bùjǐn rènshi le quánbù Hànzì, érqiě yuè xiě yuè kuài, yuè xiě yuè hǎokàn!', vi: 'Sau khi kiên trì 2 tháng, tôi không những nhận mặt hết tất cả chữ Hán mà viết càng lúc càng nhanh, càng đẹp!' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '老师建议把五百个常用字分成几组？',
        questionVi: 'Thầy giáo gợi ý chia 500 chữ thông dụng thành mấy nhóm?',
        options: ['5组 (5 nhóm)', '10组 (10 nhóm)', '15组 (15 nhóm)', '30组 (30 nhóm)'],
        answer: '15组 (15 nhóm)',
        explanation: '"把五百个常用字分成十五个小组。"',
      },
      {
        type: 'mcq',
        questionZh: '他坚持了多长时间后看到明显进步？',
        questionVi: 'Cậu ấy kiên trì bao lâu thì thấy tiến bộ rõ rệt?',
        options: ['两个星期 (2 tuần)', '一个月 (1 tháng)', '两个月 (2 tháng)', '一年 (1 năm)'],
        answer: '两个月 (2 tháng)',
        explanation: '"坚持了两个月以后，我不仅认识了全部汉字..."',
      },
      {
        type: 'tf',
        questionZh: '他每个字只写一遍就能记住。',
        questionVi: 'Đúng hay Sai: Mỗi chữ cậu ấy chỉ cần viết 1 lần là nhớ ngay.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Cậu ấy xem rõ thứ tự nét rồi viết lặp lại 3 lần cho đến khi thực sự nhớ (动手写三遍，直到真正记住).',
      },
    ],
  },
  {
    id: 'lsn-hsk3-2',
    level: 3,
    title: 'Trận mưa giông chiều hè',
    topic: 'Thiên nhiên & Trải nghiệm',
    sentences: [
      { zh: '昨天下午四点，天空突然变黑了，刮起了大风。', py: 'Zuótiān xiàwǔ sì diǎn, tiānkōng tūrán biànhēi le, guāqǐ le dàfēng.', vi: '4 giờ chiều hôm qua, bầu trời đột nhiên tối sầm lại và nổi gió lớn.' },
      { zh: '没过五分钟，先是闪电和雷声，接着就下起了暴雨。', py: 'Méi guò wǔ fēnzhōng, xiān shì shǎndiàn hé léishēng, jiēzhe jiù xiàqǐ le bàoyǔ.', vi: 'Chưa đầy 5 phút, trước tiên là tia chớp và tiếng sấm, tiếp đó đổ mưa rào lớn.' },
      { zh: '因为我出门忘了带雨伞，只好先在路边的书店里等雨停。', py: 'Yīnwèi wǒ chūmén wàng le dài yǔsǎn, zhǐhǎo xiān zài lùbiān de shūdiàn lǐ děng yǔ tíng.', vi: 'Vì ra ngoài quên mang ô nên tôi đành trú trong hiệu sách ven đường đợi tạnh mưa.' },
      { zh: '没想到雨后天边出现了一道美丽的彩虹，空气也变得特别清新！', py: 'Méi xiǎngdào yǔhòu tiānbiān chūxiàn le yí dào měilì de cǎihóng, kōngqì yě biànde tèbié qīngxīn!', vi: 'Không ngờ sau cơn mưa chân trời hiện ra cầu vồng tuyệt đẹp, không khí cũng trở nên vô cùng trong lành!' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '下雨的时候，他在哪里躲雨？',
        questionVi: 'Khi trời mưa, cậu ấy trú mưa ở đâu?',
        options: ['地铁站 (Ga tàu điện)', '书店里 (Trong hiệu sách)', '公园里 (Trong công viên)', '饭馆里 (Trong quán ăn)'],
        answer: '书店里 (Trong hiệu sách)',
        explanation: '"只好先在路边的书店里等雨停。"',
      },
      {
        type: 'mcq',
        questionZh: '雨停以后，天边出现了什么？',
        questionVi: 'Sau khi tạnh mưa, phía chân trời xuất hiện gì?',
        options: ['星星 (Ngôi sao)', '彩虹 (Cầu vồng)', '月亮 (Mặt trăng)', '大雪 (Tuyết lớn)'],
        answer: '彩虹 (Cầu vồng)',
        explanation: '"没想到雨后天边出现了一道美丽的彩虹。"',
      },
      {
        type: 'tf',
        questionZh: '他昨天出门带着雨伞。',
        questionVi: 'Đúng hay Sai: Hôm qua ra ngoài cậu ấy có mang theo ô.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: 'Cậu ấy quên mang ô (出门忘了带雨伞).',
      },
    ],
  },
  {
    id: 'lsn-hsk3-3',
    level: 3,
    title: 'Quán trà văn hóa phố cổ',
    topic: 'Văn hóa & Giao lưu',
    sentences: [
      { zh: '这座古老的城市里有一家很有名的茶馆，已经有八十年历史了。', py: 'Zhè zuò gǔlǎo de chéngshì lǐ yǒu yì jiā hěn yǒumíng de cháguǎn, yǐjīng yǒu bāshí nián lìshǐ le.', vi: 'Trong thành phố cổ kính này có một quán trà rất nổi tiếng, đã có 80 năm lịch sử.' },
      { zh: '茶馆里不仅有绿茶和红茶，还有秋天最受欢迎的菊花茶。', py: 'Cháguǎn lǐ bùjǐn yǒu lǜchá hé hóngchá, hái yǒu qiūtiān zuì shòu huānyíng de júhuāchá.', vi: 'Trong quán trà không những có trà xanh, hồng trà mà còn có trà hoa cúc được ưa chuộng nhất vào mùa thu.' },
      { zh: '每到周末，很多年轻人会来这里一边喝茶聊天，一边欣赏墙上的中国画。', py: 'Měi dào zhōumò, hěn duō niánqīngrén huì lái zhèlǐ yìbiān hēchá liáotiān, yìbiān xīnshǎng qiángshàng de Zhōngguóhuà.', vi: 'Cứ đến cuối tuần, rất nhiều bạn trẻ tới đây vừa uống trà trò chuyện vừa thưởng thức tranh Trung Quốc trên tường.' },
      { zh: '只有放慢脚步，才能真正感受到生活的轻松与美好。', py: 'Zhǐyǒu fàngmàn jiǎobù, cái néng zhēnzhèng gǎnshòudào shēnghuó de qīngsōng yǔ měihǎo.', vi: 'Chỉ có sống chậm lại mới có thể thực sự cảm nhận được sự nhẹ nhàng và tươi đẹp của cuộc sống.' },
    ],
    questions: [
      {
        type: 'mcq',
        questionZh: '这家茶馆有多少年历史了？',
        questionVi: 'Quán trà này đã có bao nhiêu năm lịch sử?',
        options: ['30年 (30 năm)', '50年 (50 năm)', '80年 (80 năm)', '100年 (100 năm)'],
        answer: '80年 (80 năm)',
        explanation: '"已经有八十年历史了。"',
      },
      {
        type: 'mcq',
        questionZh: '秋天哪种茶最受欢迎？',
        questionVi: 'Vào mùa thu loại trà nào được yêu thích nhất?',
        options: ['绿茶 (Trà xanh)', '红茶 (Hồng trà)', '菊花茶 (Trà hoa cúc)', '奶茶 (Trà sữa)'],
        answer: '菊花茶 (Trà hoa cúc)',
        explanation: '"还有秋天最受欢迎的菊花茶。"',
      },
      {
        type: 'tf',
        questionZh: '周末来茶馆的只有老人，没有年轻人。',
        questionVi: 'Đúng hay Sai: Cuối tuần đến quán trà chỉ có người già, không có người trẻ.',
        options: ['Đúng (对)', 'Sai (错)'],
        answer: 'Sai (错)',
        explanation: '"每到周末，很多年轻人会来这里一边喝茶聊天..."',
      },
    ],
  },
];
