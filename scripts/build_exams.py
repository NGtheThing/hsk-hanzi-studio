# -*- coding: utf-8 -*-
import json
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
from vocab_part1 import GROUPS_1_TO_5
from vocab_part2 import GROUPS_6_TO_10
from vocab_part3 import GROUPS_11_TO_15

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_TS = os.path.join(ROOT, "src", "data", "exams.ts")

# Collect all 525 vocab entries by HSK level
VOCAB_BY_HSK = {1: [], 2: [], 3: []}
ALL_GROUPS = {}
ALL_GROUPS.update(GROUPS_1_TO_5)
ALL_GROUPS.update(GROUPS_6_TO_10)
ALL_GROUPS.update(GROUPS_11_TO_15)

for grp in range(1, 16):
    for (hanzi, pinyin, meaning, han_viet, hsk, topic, words, example) in ALL_GROUPS[grp]:
        VOCAB_BY_HSK[hsk].append({
            "hanzi": hanzi, "pinyin": pinyin, "meaning": meaning,
            "hanViet": han_viet, "hsk": hsk, "words": words, "example": example
        })

# ==================== CURATED EXAM QUESTIONS ====================
# Listening dialogue / statement questions (section='listening')
HSK1_LISTEN_POOL = [
    # Test 1
    ("我叫王明，我是学生。", "Wǒ jiào Wáng Míng, wǒ shì xuésheng.", "Câu vừa nghe nói Vương Minh là giáo viên — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "Câu nói: '我是学生' (Tôi là học sinh), không phải giáo viên."),
    ("桌子上有一杯热茶和两本书。", "Zhuōzi shàng yǒu yì bēi rè chá hé liǎng běn shū.", "Trên bàn có gì?", ["一杯茶和两本书", "两杯茶和一本书", "三个苹果", "一只小猫"], "一杯茶和两本书", "Đoạn nghe: 'Một tách trà nóng và hai quyển sách'."),
    ("今天是五月十日，星期三。", "Jīntiān shì wǔyuè shírì, xīngqīsān.", "Hôm nay là ngày mấy?", ["Ngày 5 tháng 10", "Ngày 10 tháng 5", "Ngày 3 tháng 5", "Ngày 15 tháng 3"], "Ngày 10 tháng 5", "'五月十日' = ngày 10 tháng 5 (tiếng Trung nói tháng trước ngày sau)."),
    ("现在八点半，我们去学校吧。", "Xiànzài bā diǎn bàn, wǒmen qù xuéxiào ba.", "Bây giờ là mấy giờ?", ["8:00", "8:15", "8:30", "9:30"], "8:30", "'八点半' = 8 giờ rưỡi (8:30)."),
    # Test 2
    ("我妈妈在医院工作，她是医生。", "Wǒ māma zài yīyuàn gōngzuò, tā shì yīshēng.", "Mẹ làm việc ở đâu?", ["学校 (Trường học)", "医院 (Bệnh viện)", "商店 (Cửa hàng)", "公园 (Công viên)"], "医院 (Bệnh viện)", "'在医院工作' = làm việc ở bệnh viện."),
    ("这只白色的小猫很可爱。", "Zhè zhī báisè de xiǎomāo hěn kě'ài.", "Con vật được nhắc tới là chó màu trắng — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "Trong câu nói là '白色的小猫' (mèo nhỏ màu trắng)."),
    ("我每天早上喝一杯牛奶，吃一个鸡蛋。", "Wǒ měitiān zǎoshang hē yì bēi niúnǎi, chī yí gè jīdàn.", "Mỗi sáng nhân vật ăn uống gì?", ["米饭和青菜", "牛奶和鸡蛋", "热茶和苹果", "西瓜和糖"], "牛奶和鸡蛋", "'喝一杯牛奶，吃一个鸡蛋' = uống sữa và ăn trứng gà."),
    ("请问，这个杯子多少钱？——二十块钱。", "Qǐngwèn, zhège bēizi duōshao qián? Èrshí kuài qián.", "Cái cốc giá bao nhiêu tiền?", ["12 tệ", "20 tệ", "25 tệ", "200 tệ"], "20 tệ", "'二十块钱' = 20 tệ."),
    # Test 3
    ("天气太热了，我想吃冰西瓜。", "Tiānqì tài rè le, wǒ xiǎng chī bīng xīguā.", "Nhân vật muốn ăn gì?", ["热汤 (Canh nóng)", "冰西瓜 (Dưa hấu mát)", "鸡蛋 (Trứng gà)", "米饭 (Cơm)"], "冰西瓜 (Dưa hấu mát)", "'我想吃冰西瓜' = Tôi muốn ăn dưa hấu mát."),
    ("我爸爸喜欢喝中国绿茶。", "Wǒ bàba xǐhuan hē Zhōngguó lǜchá.", "Bố thích uống cà phê — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "Bố thích uống trà xanh Trung Quốc (喝中国绿茶)."),
    ("明天上午九点，我和朋友去公园玩。", "Míngtiān shàngwǔ jiǔ diǎn, wǒ hé péngyou qù gōngyuán wán.", "9 giờ sáng mai họ đi đâu?", ["去学校", "去医院", "去公园", "去车站"], "去公园", "'去公园玩' = đi công viên chơi."),
    ("小狗在椅子下面睡觉。", "Xiǎogǒu zài yǐzi xiàmiàn shuìjiào.", "Con chó nhỏ đang ở đâu?", ["Trên bàn (桌子上)", "Dưới ghế (椅子下面)", "Trên giường (床上)", "Ngoài cửa (门外)"], "Dưới ghế (椅子下面)", "'在椅子下面' = ở dưới ghế."),
    # Test 4
    ("我家有五口人，爷爷奶奶和我们住在一起。", "Wǒ jiā yǒu wǔ kǒu rén, yéye nǎinai hé wǒmen zhù zài yìqǐ.", "Nhà nhân vật có mấy người?", ["3 người", "4 người", "5 người", "6 người"], "5 người", "'我家有五口人' = Nhà tôi có 5 người."),
    ("今天下雨了，外面很冷。", "Jīntiān xià yǔ le, wàimiàn hěn lěng.", "Hôm nay trời nắng và nóng — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "Hôm nay trời mưa và lạnh ('下雨了，外面很冷')."),
    ("我会说一点儿汉语，也会写汉字。", "Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě Hànzì.", "Nhân vật biết làm gì?", ["Chỉ biết nghe", "Biết nói tiếng Hán và viết chữ Hán", "Biết lái máy bay", "Chỉ biết hát"], "Biết nói tiếng Hán và viết chữ Hán", "'会说一点儿汉语，也会写汉字'."),
    ("下午五点半我回家做晚饭。", "Xiàwǔ wǔ diǎn bàn wǒ huíjiā zuò wǎnfàn.", "5 giờ rưỡi chiều nhân vật làm gì?", ["Đi học", "Về nhà nấu bữa tối", "Đi ngủ", "Đá bóng"], "Về nhà nấu bữa tối", "'回家做晚饭' = về nhà nấu cơm tối."),
    # Test 5
    ("书包里有三本书、一支笔和一把尺子。", "Shūbāo lǐ yǒu sān běn shū, yì zhī bǐ hé yì bǎ chǐzi.", "Trong cặp sách có mấy quyển sách?", ["1 quyển", "2 quyển", "3 quyển", "4 quyển"], "3 quyển", "'有三本书' = có 3 quyển sách."),
    ("那个穿红色衣服的女孩是我妹妹。", "Nà gè chuān hóngsè yīfu de nǚhái shì wǒ mèimei.", "Cô bé mặc áo màu đỏ là em gái — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Đúng (对)", "Trùng khớp 100%: '穿红色衣服的女孩是我妹妹'."),
    ("你好！请问洗手间在哪儿？——在左边。", "Nǐ hǎo! Qǐngwèn xǐshǒujiān zài nǎr? Zài zuǒbiān.", "Nhà vệ sinh ở phía nào?", ["Bên trái (左边)", "Bên phải (右边)", "Phía sau (后面)", "Bên ngoài (外面)"], "Bên trái (左边)", "'在左边' = ở bên trái."),
    ("星期天我不工作，在家看书听音乐。", "Xīngqītiān wǒ bù gōngzuò, zài jiā kànshū tīng yīnyuè.", "Chủ nhật nhân vật làm gì?", ["Đi làm ở công ty", "Ở nhà đọc sách nghe nhạc", "Đi sân bay", "Đi bệnh viện"], "Ở nhà đọc sách nghe nhạc", "'在家看书听音乐' = ở nhà đọc sách và nghe nhạc."),
]

HSK1_READ_POOL = [
    # Test 1
    ("我 ___ 越南学生。", "Chọn từ đúng điền vào chỗ trống:", ["是", "在", "去", "喝"], "是", "Nối chủ ngữ 我 với danh từ 越南学生 dùng 是."),
    ("你叫 ___ 名字？", "Chọn đại từ nghi vấn đúng:", ["什么", "谁", "哪儿", "几"], "什么", "'什么名字' = tên là gì."),
    ("桌子上 ___ 三个红苹果。", "Chọn động từ chỉ sự tồn tại:", ["有", "是", "叫", "会"], "有", "Câu tồn tại: Địa điểm + 有 + Sự vật."),
    ("今天天气 ___ 冷，多穿衣服吧！", "Chọn phó từ mức độ:", ["很", "吗", "呢", "的"], "很", "Trước tính từ vị ngữ 冷 dùng phó từ 很."),
    # Test 2
    ("我 ___ 家里看中文书。", "Điền giới từ chỉ địa điểm hành động:", ["在", "有", "是", "去"], "在", "Cụm 在 + Địa điểm đứng trước động từ 看书."),
    ("他 ___ 吃过北京烤鸭。", "Chọn từ phủ định đúng cho quá khứ:", ["没", "不", "别", "无"], "没", "Phủ định của V + 过 luôn dùng 没."),
    ("书店里有很多 ___ 书。", "Chọn lượng từ đúng cho sách:", ["本", "只", "条", "张"], "本", "Lượng từ của sách (书) là 本."),
    ("我很好，你 ___ ？", "Điền trợ từ hỏi ngược lại:", ["呢", "吗", "吧", "了"], "呢", "'你呢？' = Còn bạn thì sao?"),
    # Test 3
    ("这只小猫 ___ 可爱了！", "Hoàn thành câu cảm thán:", ["太", "很", "吗", "不"], "太", "Cấu trúc cảm thán chuẩn: 太 + Tính từ + 了!"),
    ("现在是下午 ___ 点半。", "Cách nói đúng cho 2 giờ rưỡi:", ["两", "二", "双", "半"], "两", "Khi nói '2 giờ' luôn dùng 两点, không nói 二点."),
    ("我们一起去吃午饭 ___ ！", "Điền trợ từ rủ rê thân mật:", ["吧", "吗", "的", "了"], "吧", "Cuối câu đề nghị/rủ rê dùng 吧."),
    ("她 ___ 说汉语，也会写汉字。", "Chọn động từ năng nguyện chỉ kỹ năng học được:", ["会", "是", "在", "有"], "会", "Kỹ năng học được dùng 会 (biết)."),
    # Test 4
    ("这是我 ___ 老师。", "Điền trợ từ sở hữu:", ["的", "得", "地", "了"], "的", "Sở hữu đứng trước danh từ dùng 的 (我的老师)."),
    ("包里 ___ 手机，我忘在家里了。", "Phủ định của 有 là gì?", ["没有", "不有", "不是", "没是"], "没有", "Phủ định của 有 bắt buộc là 没有."),
    ("请问，你是 ___ 国人？", "Hỏi quốc tịch dùng chữ nào?", ["哪", "谁", "几", "怎么"], "哪", "'哪国人' = người nước nào."),
    ("学校前面有一 ___ 小河。", "Chọn lượng từ đúng cho con sông (河):", ["条", "本", "件", "朵"], "条", "Lượng từ của vật thon dài như con sông là 条."),
    # Test 5
    ("这个汉字 ___ 写？", "Hỏi cách thức viết một chữ:", ["怎么", "什么", "谁", "哪"], "怎么", "'怎么 + Động từ' dùng để hỏi cách làm."),
    ("树上有两 ___ 小鸟在唱歌。", "Chọn lượng từ đúng cho chim/mèo/chó:", ["只", "张", "本", "件"], "只", "Lượng từ của động vật nhỏ (鸟, 猫, 狗) là 只."),
    ("我买了一 ___ 白色的衣服。", "Chọn lượng từ đúng cho áo (衣服):", ["件", "条", "本", "双"], "件", "Lượng từ của áo/quần áo (衣服) là 件."),
    ("妈妈送给我一 ___ 红花。", "Chọn lượng từ đúng cho bông hoa (花):", ["朵", "块", "张", "只"], "朵", "Lượng từ của bông hoa (花) là 朵."),
]

HSK2_LISTEN_POOL = [
    # Test 1
    ("今天比昨天暖和多了，我们出去跑步吧。", "Jīntiān bǐ zuótiān nuǎnhuo duō le, wǒmen chūqù pǎobù ba.", "Thời tiết hôm nay so với hôm qua thế nào?", ["Lạnh hơn nhiều", "Ấm áp hơn nhiều", "Mưa to hơn", "Gió lớn hơn"], "Ấm áp hơn nhiều", "'比昨天暖和多了' = ấm áp hơn hôm qua nhiều."),
    ("我是坐火车来北京的，路上用了五个小时。", "Wǒ shì zuò huǒchē lái Běijīng de, lùshang yòng le wǔ gè xiǎoshí.", "Nhân vật đến Bắc Kinh bằng phương tiện gì?", ["Máy bay (飞机)", "Tàu hỏa (火车)", "Ô tô (汽车)", "Thuyền (船)"], "Tàu hỏa (火车)", "'是坐火车来北京的' nhấn mạnh phương tiện là tàu hỏa."),
    ("你去过上海吗？——我去过两次，那里非常漂亮。", "Nǐ qùguo Shànghǎi ma? Wǒ qùguo liǎng cì, nàlǐ fēicháng piàoliang.", "Nhân vật đã đi Thượng Hải mấy lần?", ["Chưa từng đi", "1 lần", "2 lần", "3 lần"], "2 lần", "'去过两次' = đã từng đi 2 lần."),
    ("门开着呢，请直接进来吧！", "Mén kāizhe ne, qǐng zhíjiē jìnlái ba!", "Cửa hiện tại đang đóng chặt — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "'门开着呢' = Cửa đang mở sẵn đấy."),
    # Test 2
    ("因为昨天下大雪，所以飞机晚点了两个小时。", "Yīnwèi zuótiān xià dàxuě, suǒyǐ fēijī wǎndiǎn le liǎng gè xiǎoshí.", "Tại sao máy bay bị trễ chuyến?", ["Vì mưa giông", "Vì tuyết rơi dày", "Vì sương mù", "Vì đến muộn"], "Vì tuyết rơi dày", "'因为昨天下大雪' = Bởi vì hôm qua tuyết rơi dày."),
    ("哥哥汉语说得非常流利，还喜欢唱中文歌。", "Gēge Hànyǔ shuō de fēicháng liúlì, hái xǐhuan chàng Zhōngwén gē.", "Tiếng Hán của anh trai thế nào?", ["Nói rất lưu loát", "Chưa biết nói", "Chỉ biết đọc", "Nói rất chậm"], "Nói rất lưu loát", "'说得非常流利' = nói vô cùng lưu loát."),
    ("八点上课，小明七点半就到教室了。", "Bā diǎn shàngkè, Xiǎomíng qī diǎn bàn jiù dào jiàoshì le.", "Tiểu Minh hôm nay đến lớp muộn — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "8h vào học mà 7h30 đã đến ('七点半就到了') → đến sớm."),
    ("这双黑色的鞋比白色的便宜三十块钱。", "Zhè shuāng hēisè de xié bǐ báisè de piányi sānshí kuài qián.", "Đôi giày màu nào rẻ hơn?", ["Màu đen (黑色)", "Màu trắng (白色)", "Giá bằng nhau", "Màu đỏ"], "Màu đen (黑色)", "'黑色的鞋比白色的便宜' = giày đen rẻ hơn giày trắng."),
    # Test 3
    ("外面的雨停了，可是风还是很大，别忘了戴帽子。", "Wàimiàn de yǔ tíng le, kěshì fēng háishi hěn dà, bié wàng le dài màozi.", "Người nói nhắc đừng quên mang theo gì?", ["Ô (雨伞)", "Mũ (帽子)", "Kính mắt (眼镜)", "Đồng hồ (手表)"], "Mũ (帽子)", "'别忘了戴帽子' = đừng quên đội mũ."),
    ("医生让他每天多喝温水，早睡早起。", "Yīshēng ràng tā měitiān duō hē wēnshuǐ, zǎoshuì zǎoqǐ.", "Bác sĩ khuyên anh ấy làm gì?", ["Uống nước đá", "Uống nhiều nước ấm, ngủ sớm dậy sớm", "Chạy bộ ban đêm", "Ăn nhiều kẹo"], "Uống nhiều nước ấm, ngủ sớm dậy sớm", "'多喝温水，早睡早起'."),
    ("昨天吃了牛肉面，今天他又去那家店吃了。", "Zuótiān chī le niúròumiàn, jīntiān tā yòu qù nà jiā diàn chī le.", "Hôm nay anh ấy lại ăn ở quán cũ — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Đúng (对)", "'今天他又去那家店吃了' (又 = lặp lại đã xảy ra)."),
    ("我家离地铁站很近，走路五分钟就到了。", "Wǒ jiā lí dìtiězhàn hěn jìn, zǒulù wǔ fēnzhōng jiù dào le.", "Từ nhà đi bộ ra ga tàu điện ngầm mất bao lâu?", ["5 phút", "15 phút", "30 phút", "1 tiếng"], "5 phút", "'走路五分钟就到了'."),
    # Test 4
    ("虽然这道题有点儿难，但是我还是做对了。", "Suīrán zhè dào tí yǒudiǎnr nán, dànshì wǒ háishi zuòduì le.", "Kết quả cậu ấy làm bài tập thế nào?", ["Không làm được", "Làm sai", "Làm đúng rồi", "Bỏ qua"], "Làm đúng rồi", "'但是我还是做对了' = nhưng tôi vẫn làm đúng rồi."),
    ("如果你周末有时间，就来我家喝茶聊天吧。", "Rúguǒ nǐ zhōumò yǒu shíjiān, jiù lái wǒ jiā hēchá liáotiān ba.", "Người nói mời bạn cuối tuần làm gì?", ["Đi xem phim", "Đến nhà uống trà trò chuyện", "Đi leo núi", "Đi sân bay"], "Đến nhà uống trà trò chuyện", "'来我家喝茶聊天吧'."),
    ("我每天晚上复习半个小时汉字再睡觉。", "Wǒ měitiān wǎnshang fùxí bàn gè xiǎoshí Hànzì zài shuìjiào.", "Mỗi tối nhân vật ôn chữ Hán bao lâu?", ["15 phút", "30 phút", "1 tiếng", "2 tiếng"], "30 phút", "'半个小时' = nửa tiếng (30 phút)."),
    ("她笑着接过我送给她的鲜花。", "Tā xiàozhe jiēguò wǒ sònggěi tā de xiānhuā.", "Cô ấy rất tức giận khi nhận hoa — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Sai (错)", "'她笑着接过' = Cô ấy mỉm cười đón nhận."),
    # Test 5
    ("我等了四十分钟，公共汽车才来。", "Wǒ děng le sìshí fēnzhōng, gōnggòng qìchē cái lái.", "Người nói cảm thấy xe buýt đến thế nào?", ["Rất nhanh", "Rất muộn / lâu", "Rất đúng giờ", "Không đến"], "Rất muộn / lâu", "Phó từ 才 biểu thị cảm giác chậm/muộn sau khi đợi 40 phút."),
    ("这本书是王老师去年送给我的生日礼物。", "Zhè běn shū shì Wáng lǎoshī qùnián sònggěi wǒ de shēngrì lǐwù.", "Ai đã tặng quyển sách này?", ["Bố mẹ", "Thầy Vương", "Em trai", "Bạn học"], "Thầy Vương", "'是王老师去年送给我的'."),
    ("秋天没有夏天热，也没有冬天冷。", "Qiūtiān méiyǒu xiàtiān rè, yě méiyǒu dōngtiān lěng.", "Theo câu nghe, mùa thu có nóng hơn mùa hè không?", ["Có, nóng hơn", "Không nóng bằng mùa hè", "Lạnh hơn mùa đông", "Lúc nào cũng có tuyết"], "Không nóng bằng mùa hè", "'秋天没有夏天热' = Mùa thu không nóng bằng mùa hè."),
    ("妹妹今年十岁，已经会画很漂亮的中国画了。", "Mèimei jīnnián shí suì, yǐjīng huì huà hěn piàoliang de Zhōngguóhuà le.", "Em gái 10 tuổi đã biết vẽ tranh Trung Quốc — Đúng hay Sai?", ["Đúng (对)", "Sai (错)"], "Đúng (对)", "Khớp hoàn toàn với câu nghe."),
]

HSK2_READ_POOL = [
    # Test 1
    ("今天 ___ 昨天冷得多。", "Điền giới từ so sánh hơn:", ["比", "跟", "和", "被"], "比", "A 比 B + Tính từ + 得多."),
    ("他汉语说 ___ 真好听！", "Điền bổ ngữ trạng thái đúng:", ["得", "的", "地", "着"], "得", "Đứng sau động từ 说 để đánh giá mức độ dùng 得."),
    ("我 ___ 去过北京，我很想去看看。", "Phủ định trải nghiệm quá khứ:", ["没", "不", "别", "无"], "没", "Phủ định của V过 luôn là 没V过."),
    ("___ 明天下雨，我们就在家看电影。", "Điền liên từ giả thiết ghép với 就:", ["如果", "因为", "虽然", "但是"], "如果", "Cặp liên từ: 如果…就…"),
    ("墙上挂 ___ 一张世界地图。", "Điền trợ từ duy trì trạng thái:", ["着", "过", "得", "的"], "着", "挂着 diễn tả trạng thái đang được treo trên tường."),
    ("我是昨天上午到上海 ___ 。", "Hoàn thành câu nhấn mạnh 是…的:", ["的", "了", "吗", "着"], "的", "Cấu trúc nhấn mạnh thời gian quá khứ: 是…的."),
    # Test 2
    ("___ 很忙，但是他每天都坚持跑步。", "Chọn liên từ đi cặp với 但是:", ["虽然", "因为", "如果", "所以"], "虽然", "Cặp nhượng bộ cố định: 虽然…但是…"),
    ("昨天他迟到了，今天他 ___ 迟到了！", "Lặp lại ĐÃ xảy ra dùng chữ nào?", ["又", "再", "才", "还"], "又", "Hành động lặp lại đã xảy ra (có 了) dùng 又."),
    ("外面风大，___ 忘了关窗户。", "Điền từ khuyên ngăn 'đừng':", ["别", "没", "不", "让"], "别", "'别忘了' = đừng quên."),
    ("电影八点开始，他八点二十 ___ 到。", "Đến muộn hơn dự kiến dùng phó từ nào?", ["才", "就", "再", "又"], "才", "Sự việc xảy ra muộn/chậm và không có 了 cuối câu dùng 才."),
    ("我每天都 ___ 妈妈打电话。", "Giới từ 'làm gì cho ai' đặt trước động từ:", ["给", "被", "比", "离"], "给", "'给妈妈打电话' = gọi điện cho mẹ."),
    ("图书馆 ___ 宿舍很近，走三分钟就到。", "Hỏi/nói khoảng cách giữa 2 nơi dùng:", ["离", "在", "从", "向"], "离", "Cấu trúc khoảng cách: A 离 B 很近."),
    # Test 3
    ("因为生病了，___ 他今天没来上课。", "Điền liên từ kết quả ghép với 因为:", ["所以", "但是", "如果", "而且"], "所以", "Cặp nguyên nhân–kết quả: 因为…所以…"),
    ("请你 ___ 说一遍，刚才我没听清楚。", "Lặp lại CHƯA xảy ra (đề nghị) dùng:", ["再", "又", "才", "刚"], "再", "Đề nghị lặp lại trong tương lai/ngay tới dùng 再."),
    ("妹妹今年比我 ___ 两岁。", "So sánh kém 2 tuổi:", ["小", "很小", "太小", "非常小"], "小", "Câu chữ 比 không dùng 很/太/非常 trước tính từ."),
    ("她正在教室里写作业 ___ 。", "Trợ từ cuối câu tiếp diễn 正在…:", ["呢", "过", "的", "吧"], "呢", "Cấu trúc tiếp diễn: 正在 + V + 呢."),
    ("老师 ___ 我们每天大声读课文。", "Câu cầu khiến 'bảo/để ai làm gì':", ["让", "被", "把", "比"], "让", "A 让 B + Động từ."),
    ("这件衣服没有那件 ___ 。", "Câu so sánh kém với 没有:", ["贵", "比贵", "更贵", "很比贵"], "贵", "A 没有 B + Tính từ (không đắt bằng)."),
    # Test 4
    ("他五分钟 ___ 把作业写完了。", "Hoàn thành rất nhanh/sớm dùng:", ["就", "才", "又", "再"], "就", "Biểu thị nhanh/sớm hơn dự kiến dùng 就."),
    ("昨天我 ___ 去公园，一直在家里休息。", "Phủ định hành động quá khứ (bỏ 了):", ["没", "不", "没了", "别"], "没", "Phủ định sự việc quá khứ dùng 没 + V (không có 了)."),
    ("桌子上放 ___ 很多新鲜水果。", "Trạng thái vật đang đặt trên bàn:", ["着", "过", "得", "吗"], "着", "放着 = đang được đặt sẵn."),
    ("你 ___ 什么时候开始学中文的？", "Nhấn mạnh thời gian quá khứ (是…的):", ["是", "有", "在", "被"], "是", "Cặp nhấn mạnh 是…的."),
    ("他跑 ___ 比我快得多。", "Bổ ngữ đánh giá tốc độ chạy:", ["得", "的", "地", "了"], "得", "V + 得 + đánh giá (跑得比我快得多)."),
    ("这道菜又香 ___ 便宜，大家都爱吃。", "Cặp cấu trúc song song 'vừa… vừa…':", ["又", "再", "还", "也"], "又", "Cấu trúc cố định: 又 Adj1 又 Adj2."),
    # Test 5
    ("你看过这部电影吗？——我 ___ 看过。", "Trả lời phủ định trải nghiệm quá khứ:", ["没", "不", "别", "无"], "没", "Phủ định V过 là 没V过."),
    ("爸爸每天早上七点 ___ 起床了。", "Thức dậy sớm dùng phó từ nào?", ["就", "才", "再", "又"], "就", "Biểu thị sớm/nhanh đi kèm 了 dùng 就."),
    ("这双鞋穿起来 ___ 轻便又舒服。", "Hoàn thành cặp 'vừa… vừa…':", ["既", "虽然", "因为", "如果"], "既", "既…又… đồng nghĩa với 又…又… (vừa… vừa…)."),
    ("从学校到机场坐汽车 ___ 半个小时。", "Diễn đạt 'mất / cần bao nhiêu thời gian':", ["要", "是", "在", "给"], "要", "要 + thời gian = mất/cần chừng đó thời gian."),
    ("他一直往前走，___ 路口向左转。", "Đi tới ngã tư dùng động từ:", ["到", "离", "比", "被"], "到", "'到路口向左转' = đến ngã tư rẽ trái."),
    ("今天天气 ___ 昨天更凉快。", "Tăng cường mức độ trong câu so sánh:", ["比", "没有", "跟", "和"], "比", "A 比 B + 更 + Tính từ (càng… hơn)."),
]

HSK3_LISTEN_POOL = [
    # Test 1
    ("请你把桌上的那本词典递给我一下，谢谢！", "Qǐng nǐ bǎ zhuōshàng de nà běn cídiǎn dìgěi wǒ yíxià, xièxie!", "Người nói nhờ đưa cái gì?", ["Chiếc cốc trên bàn", "Cuốn từ điển trên bàn", "Chìa khóa trong túi", "Bức tranh trên tường"], "Cuốn từ điển trên bàn", "'把桌上的那本词典递给我' = đưa cuốn từ điển trên bàn cho tôi."),
    ("字太小了，我坐在最后一排完全看不清楚。", "Zì tài xiǎo le, wǒ zuò zài zuìhòu yì pái wánquán kànbuqīngchu.", "Tại sao người nói nhìn không rõ chữ?", ["Đèn bị tắt", "Chữ quá nhỏ và ngồi hàng cuối", "Quên mang kính", "Bị ốm"], "Chữ quá nhỏ và ngồi hàng cuối", "'字太小了，我坐在最后一排完全看不清楚'."),
    ("天气越来越暖和了，公园里的花都开了。", "Tiānqì yuèláiyuè nuǎnhuo le, gōngyuán lǐ de huā dōu kāi le.", "Bây giờ có khả năng cao nhất là mùa nào?", ["Mùa xuân (春天)", "Mùa đông (冬天)", "Cuối thu", "Giữa mùa đông lạnh giá"], "Mùa xuân (春天)", "Trời ngày càng ấm áp và hoa nở rộ là đặc trưng mùa xuân."),
    ("我的伞被风吹坏了，只好去商店买一把新的。", "Wǒ de sǎn bèi fēng chuīhuài le, zhǐhǎo qù shāngdiàn mǎi yì bǎ xīn de.", "Chiếc ô bị làm sao?", ["Bị bỏ quên ở trường", "Bị gió thổi hỏng", "Cho bạn mượn", "Bị mèo cắn"], "Bị gió thổi hỏng", "Câu bị động: '被风吹坏了'."),
    # Test 2
    ("下个星期我就要参加HSK三级考试了，现在每天都在认真复习。", "Xià gè xīngqī wǒ jiùyào cānjiā HSK sānjí kǎoshì le, xiànzài měitiān dōu zài rènzhēn fùxí.", "Tuần sau nhân vật sắp làm gì?", ["Đi du lịch", "Thi HSK cấp 3", "Tốt nghiệp đại học", "Chuyển nhà"], "Thi HSK cấp 3", "'下个星期我就要参加HSK三级考试了'."),
    ("只要每天坚持练写十五分钟汉字，三个月后就能看到明显进步。", "Zhǐyào měitiān jiānchí liànxiě shíwǔ fēnzhōng Hànzì, sān gè yuè hòu jiù néng kàndào míngxiǎn jìnbù.", "Mỗi ngày cần kiên trì luyện viết bao lâu?", ["5 phút", "15 phút", "1 tiếng", "2 tiếng"], "15 phút", "'每天坚持练写十五分钟汉字'."),
    ("刚才谁给你打电话了？——是王经理，他说下午的会议改到三点了。", "Gāngcái shéi gěi nǐ dǎ diànhuà le? Shì Wáng jīnglǐ, tā shuō xiàwǔ de huìyì gǎidào sān diǎn le.", "Cuộc họp buổi chiều được đổi sang mấy giờ?", ["1 giờ", "2 giờ", "3 giờ", "4 giờ"], "3 giờ", "'会议改到三点了'."),
    ("这家餐厅不仅菜好吃，而且服务员也非常热情。", "Zhè jiā cāntīng bùjǐn cài hǎochī, érqiě fúwùyuán yě fēicháng rèqíng.", "Người nói đánh giá quán ăn này thế nào?", ["Đồ ăn ngon nhưng phục vụ kém", "Vừa ngon vừa phục vụ rất nhiệt tình", "Rất đắt", "Xa nhà"], "Vừa ngon vừa phục vụ rất nhiệt tình", "'不仅菜好吃，而且服务员也非常热情'."),
    # Test 3
    ("你喝绿茶还是喝红茶？——都可以，我其实更喜欢菊花茶。", "Nǐ hē lǜchá háishi hē hóngchá? Dōu kěyǐ, wǒ qíshí gèng xǐhuan júhuāchá.", "Người trả lời thực ra thích trà gì hơn?", ["Trà xanh", "Hồng trà", "Trà hoa cúc", "Trà sữa"], "Trà hoa cúc", "'我其实更喜欢菊花茶'."),
    ("他一边听中文广播，一边在公园里散步。", "Tā yìbiān tīng Zhōngwén guǎngbō, yìbiān zài gōngyuán lǐ sànbù.", "Anh ấy đang làm hai việc gì cùng lúc?", ["Vừa ăn vừa xem TV", "Vừa nghe đài tiếng Trung vừa đi dạo", "Vừa đọc sách vừa hát", "Vừa chạy vừa nói chuyện"], "Vừa nghe đài tiếng Trung vừa đi dạo", "'一边听中文广播，一边在公园里散步'."),
    ("箱子太重了，我一个人搬不动，你能帮我一下吗？", "Xiāngzi tài zhòng le, wǒ yí gè rén bānbudòng, nǐ néng bāng wǒ yíxià ma?", "Tại sao người nói cần giúp đỡ?", ["Vali bị hỏng", "Vali quá nặng bê một mình không nổi", "Quên chìa khóa vali", "Muốn mua vali mới"], "Vali quá nặng bê một mình không nổi", "'太重了，我一个人搬不动' (bổ ngữ khả năng)."),
    ("妈妈从超市买回来很多新鲜的蔬菜和水果。", "Māma cóng chāoshì mǎi huílái hěn duō xīnxiān de shūcài hé shuǐguǒ.", "Mẹ đã mua mang về thứ gì?", ["Quần áo và giày", "Rau củ và hoa quả tươi", "Sách và bút", "Bàn và ghế"], "Rau củ và hoa quả tươi", "'买回来很多新鲜的蔬菜和水果'."),
    # Test 4
    ("雨越下越大，我们先到旁边的茶馆里休息一会儿吧。", "Yǔ yuè xià yuè dà, wǒmen xiān dào pángbiān de cháguǎn lǐ xiūxi yíhuìr ba.", "Họ quyết định làm gì khi trời mưa ngày càng to?", ["Chạy về nhà ngay", "Vào quán trà bên cạnh nghỉ một lát", "Mua ô mới", "Gọi taxi"], "Vào quán trà bên cạnh nghỉ một lát", "'先到旁边的茶馆里休息一会儿吧'."),
    ("只有认真听课、按时完成作业，才能考出好成绩。", "Zhǐyǒu rènzhēn tīngkè, ànshí wánchéng zuòyè, cái néng kǎochū hǎo chéngjì.", "Theo người nói, điều kiện cần để thi điểm cao là gì?", ["Nghe giảng chăm chỉ và làm bài tập đúng hạn", "Chỉ cần đọc lướt trước khi thi", "Đi du lịch nhiều", "Không cần làm bài tập"], "Nghe giảng chăm chỉ và làm bài tập đúng hạn", "'只有认真听课、按时完成作业，才能考出好成绩'."),
    ("我的电脑刚才突然关机了，幸好文件已经保存好了。", "Wǒ de diànnǎo gāngcái tūrán guānjī le, xìnghǎo wénjiàn yǐjīng bǎocúnhǎo le.", "Tài liệu trên máy tính có bị mất không?", ["Bị mất hết rồi", "May mắn đã lưu xong rồi", "Chưa kịp viết", "Đã in ra giấy"], "May mắn đã lưu xong rồi", "'幸好文件已经保存好了'."),
    ("我刚从越南回到北京，给大家带了一些咖啡和特产。", "Wǒ gāng cóng Yuènán huídào Běijīng, gěi dàjiā dài le yìxiē kāfēi hé tèchǎn.", "Nhân vật mang quà gì về cho mọi người?", ["Trà xanh và bánh bao", "Cà phê và đặc sản", "Hoa quả và kẹo", "Sách và tranh"], "Cà phê và đặc sản", "'带了一些咖啡和特产'."),
    # Test 5
    ("先刷牙洗脸，再吃早饭，然后骑车去学校，这就是我每天的早晨。", "Xiān shuāyá xǐliǎn, zài chī zǎofàn, ránhòu qíchē qù xuéxiào, zhè jiùshì wǒ měitiān de zǎochén.", "Nhân vật đi học bằng gì?", ["Đi bộ", "Đạp xe (骑车)", "Đi tàu điện ngầm", "Đi xe buýt"], "Đạp xe (骑车)", "'然后骑车去学校'."),
    ("这个地方变化真大，我几乎认不出来了！", "Zhège dìfang biànhuà zhēn dà, wǒ jīhū rènbuchūlái le!", "Người nói cảm thấy nơi này thế nào?", ["Không thay đổi gì", "Thay đổi lớn đến mức suýt không nhận ra", "Rất nhỏ", "Quá cũ kỹ"], "Thay đổi lớn đến mức suýt không nhận ra", "'变化真大，我几乎认不出来了'."),
    ("周末我打算去图书馆看书，或者和朋友去爬山。", "Zhōumò wǒ dǎsuàn qù túshūguǎn kànshū, huòzhě hé péngyou qù páshān.", "Cuối tuần nhân vật có kế hoạch gì?", ["Đi làm thêm", "Đọc sách ở thư viện hoặc đi leo núi", "Ở nhà ngủ cả ngày", "Đi bệnh viện"], "Đọc sách ở thư viện hoặc đi leo núi", "'去图书馆看书，或者和朋友去爬山'."),
    ("你把那封信寄出去了吗？——早就寄出去了，放心吧。", "Nǐ bǎ nà fēng xìn jìchūqù le ma? Zǎojiù jìchūqù le, fàngxīn ba.", "Bức thư đã được gửi đi chưa?", ["Chưa gửi", "Đã gửi đi từ lâu rồi", "Làm mất rồi", "Ngày mai mới gửi"], "Đã gửi đi từ lâu rồi", "'早就寄出去了' = gửi đi từ sớm rồi."),
]

HSK3_READ_POOL = [
    # Test 1
    ("请 ___ 窗户关上，外面刮大风了。", "Điền giới từ xử lý tân ngữ:", ["把", "被", "比", "离"], "把", "Câu chữ 把: 把 + 窗户 + 关上."),
    ("我的手机 ___ 弟弟拿走了。", "Điền giới từ bị động:", ["被", "把", "给", "向"], "被", "Điện thoại bị em trai cầm đi → câu chữ 被."),
    ("这么多饺子，我一个人吃 ___ 。", "Bổ ngữ khả năng 'ăn không hết nổi':", ["不完", "没完", "得完", "不完了"], "不完", "吃不完 = ăn không hết nổi."),
    ("汉语 ___ 学 ___ 有意思。", "Cấu trúc 'càng… càng…':", ["越…越", "越来越", "不仅…而且", "只要…就"], "越…越", "越 + V + 越 + Tính từ."),
    # Test 2
    ("___ 坚持每天复习，就能考过HSK。", "Điền cặp điều kiện với 就:", ["只要", "只有", "虽然", "不仅"], "只要", "Cặp cố định: 只要…就…"),
    ("只有多练习，口语 ___ 能提高。", "Điền phó từ đi cặp với 只有:", ["才", "就", "再", "又"], "才", "Cặp cố định: 只有…才…"),
    ("下个月我们 ___ 毕业了！", "Có mốc thời gian cụ thể 下个月 dùng:", ["就要", "快要", "刚才", "刚刚"], "就要", "Trước có mốc thời gian cụ thể chỉ dùng 就要…了."),
    ("___ 谁在门口找你呢？", "Đứng trước chủ ngữ 谁 chỉ có thể dùng:", ["刚才", "刚", "快要", "已经"], "刚才", "刚才 là danh từ thời gian, đứng đầu câu trước chủ ngữ được."),
    # Test 3
    ("你喜欢喝茶 ___ 喝咖啡？", "Câu hỏi lựa chọn A hay B dùng:", ["还是", "或者", "而且", "并且"], "还是", "Câu hỏi lựa chọn bắt buộc dùng 还是."),
    ("喝茶 ___ 喝咖啡都可以。", "Câu trần thuật nêu lựa chọn dùng:", ["或者", "还是", "但是", "虽然"], "或者", "Câu trần thuật nêu lựa chọn dùng 或者."),
    ("他 ___ 听音乐 ___ 做作业。", "Làm 2 việc cùng lúc:", ["一边…一边", "又…又", "先…再", "越…越"], "一边…一边", "一边 V1 一边 V2 = vừa làm V1 vừa làm V2."),
    ("秋天到了，天气 ___ 凉快了。", "Thay đổi tăng tiến theo thời gian:", ["越来越", "越…越", "更加越", "越来越很"], "越来越", "越来越 + Tính từ (không dùng 很)."),
    # Test 4
    ("他 ___ 会说英语，而且会说汉语。", "Cấu trúc tăng tiến 'không những… mà còn…':", ["不仅", "虽然", "如果", "只要"], "不仅", "Cặp cố định: 不仅…而且…"),
    ("外面下雪了，快进 ___ 暖和一下吧！", "Bạn ở TRONG nhà mời khách vào:", ["来", "去", "起", "下"], "来", "Hướng tiến về phía người nói dùng 进来."),
    ("我终于找 ___ 了那把钥匙！", "Bổ ngữ kết quả 'tìm thấy':", ["到", "完", "错", "走"], "到", "找到 = tìm thấy."),
    ("这道题我写 ___ 了，马上改过来。", "Bổ ngữ kết quả 'viết sai':", ["错", "对", "见", "住"], "错", "写错 = viết sai."),
    # Test 5
    ("我把全部生词都记 ___ 了！", "Bổ ngữ kết quả 'nhớ kỹ/chắc':", ["住", "见", "开", "走"], "住", "记住 = ghi nhớ chắc chắn."),
    ("老师讲的话我听 ___ 懂。", "Bổ ngữ khả năng 'nghe hiểu':", ["得", "的", "地", "着"], "得", "听得懂 = nghe hiểu được."),
    ("请大家站 ___ 来迎接老师。", "Bổ ngữ xu hướng 'đứng dậy':", ["起", "下", "出", "回"], "起", "站起来 = đứng dậy."),
    ("我先吃早饭，___ 再去学校。", "Trình tự thời gian 'trước tiên… sau đó…':", ["然后", "因为", "虽然", "但是"], "然后", "先…然后再… = trước tiên… sau đó mới…"),
]

# Sentence ordering questions for HSK 3 Writing Section (6 per exam × 5 = 30 distinct!)
HSK3_ORDER_POOL = [
    # Test 1
    ("Hãy đặt quyển sách lên bàn.", ["桌子上", "把书", "请", "放在"], "请把书放在桌子上", "请 + 把 + Tân ngữ (书) + 放在 + Địa điểm (桌子上)."),
    ("Quả táo bị em trai ăn rồi.", ["吃了", "苹果", "弟弟", "被"], "苹果被弟弟吃了", "Chủ ngữ chịu tác động (苹果) + 被 + 弟弟 + 吃了."),
    ("Trời ngày càng lạnh rồi.", ["冷了", "天气", "越来越"], "天气越来越冷了", "Chủ ngữ + 越来越 + Tính từ + 了."),
    ("Tôi đã làm xong bài tập rồi.", ["写完了", "作业", "已经", "我"], "我已经写完了作业", "我 + 已经 + 写完了 + 作业."),
    ("Bạn uống trà hay uống nước?", ["喝水", "喝茶", "你", "还是"], "你喝茶还是喝水", "Câu hỏi lựa chọn: 你 + 喝茶 + 还是 + 喝水."),
    ("Hôm nay lạnh hơn hôm qua nhiều.", ["冷得多", "昨天", "今天", "比"], "今天比昨天冷得多", "A (今天) + 比 + B (昨天) + 冷得多."),
    # Test 2
    ("Chỉ cần cố gắng thì nhất định thành công.", ["就会成功", "努力", "只要"], "只要努力就会成功", "Cặp điều kiện 只要…就…"),
    ("Chỉ có nói nhiều mới nâng cao được.", ["才能提高", "多说", "只有"], "只有多说才能提高", "Cặp điều kiện duy nhất 只有…才…"),
    ("Vừa nãy thầy giáo tìm cậu đấy.", ["找你", "刚才", "老师"], "刚才老师找你", "刚才 đứng đầu câu trước chủ ngữ 老师."),
    ("Tháng sau chúng ta sắp nghỉ lễ rồi.", ["放假了", "下个月", "就要", "我们"], "下个月我们就要放假了", "Có mốc thời gian cụ thể 下个月 → dùng 就要…了."),
    ("Cậu ấy vừa hát vừa nhảy.", ["一边跳舞", "他", "一边唱歌"], "他一边唱歌一边跳舞", "Chủ ngữ + 一边 V1 + 一边 V2."),
    ("Quả dưa hấu này vừa to vừa ngọt.", ["又甜", "这个西瓜", "又大"], "这个西瓜又大又甜", "Chủ ngữ + 又 Adj1 + 又 Adj2."),
    # Test 3
    ("Xin hãy đóng cửa sổ lại.", ["关上", "请", "窗户", "把"], "请把窗户关上", "请 + 把 + 窗户 + 关上."),
    ("Cái cốc bị mèo con làm hỏng rồi.", ["打坏了", "杯子", "被小猫"], "杯子被小猫打坏了", "Câu bị động chữ 被."),
    ("Chữ nhỏ quá tôi nhìn không rõ.", ["看不清楚", "字太小了", "我"], "字太小了我看不清楚", "Bổ ngữ khả năng phủ định 看不清楚."),
    ("Cửa hàng này không những rẻ mà còn ngon.", ["而且好吃", "这家店", "不仅便宜"], "这家店不仅便宜而且好吃", "Cặp tăng tiến 不仅…而且…"),
    ("Mưa càng rơi càng to rồi.", ["越大了", "雨", "越下"], "雨越下越大了", "Chủ ngữ (雨) + 越下 + 越大 + 了."),
    ("Tôi vừa mới về đến nhà.", ["回到家", "刚", "我"], "我刚回到家", "Phó từ 刚 đứng ngay trước động từ 回到家."),
    # Test 4
    ("Xin hãy vào trong phòng ngồi.", ["坐吧", "请进", "房间来"], "请进房间来坐吧", "Bổ ngữ xu hướng với tân ngữ địa điểm: 进 + 房间 + 来."),
    ("Con chim nhỏ bay ra ngoài rồi.", ["飞出去了", "那只", "小鸟"], "那只小鸟飞出去了", "Chủ ngữ + 飞 + 出去 + 了."),
    ("Nhiều cơm thế tôi ăn không hết.", ["吃不完", "这么多饭", "我"], "这么多饭我吃不完", "Bổ ngữ khả năng phủ định 吃不完."),
    ("Đi tàu hoặc đi máy bay đều được.", ["都可以", "坐火车", "或者坐飞机"], "坐火车或者坐飞机都可以", "Câu trần thuật lựa chọn dùng 或者."),
    ("Tôi đã sửa xong chữ viết sai rồi.", ["改好了", "错字", "我把"], "我把错字改好了", "Câu chữ 把 + bổ ngữ kết quả 改好了."),
    ("Trước tiên đọc bài, sau đó luyện viết.", ["再练写字", "先读课文", "然后"], "先读课文然后再练写字", "Trình tự 先…然后再…"),
    # Test 5
    ("Tôi đã ghi nhớ hết 500 chữ Hán rồi.", ["记住了", "五百个汉字", "我把", "都"], "我把五百个汉字都记住了", "我把 + Tân ngữ + 都 + 记住了."),
    ("Tiếng Hán của cậu ngày càng lưu loát.", ["流利了", "越来越", "你的汉语"], "你的汉语越来越流利了", "Chủ ngữ + 越来越 + 流利了."),
    ("Cái bàn nặng quá tôi bê không nổi.", ["搬不动", "桌子太重", "我"], "桌子太重我搬不动", "Bổ ngữ khả năng 搬不动."),
    ("Mẹ từ chợ mua mang về rất nhiều táo.", ["很多苹果", "妈妈", "买回来"], "妈妈买回来很多苹果", "Động từ + bổ ngữ xu hướng 买回来 + Tân ngữ."),
    ("Bức thư đã bị gió thổi bay rồi.", ["吹走了", "信", "被风"], "信被风吹走了", "Câu bị động chữ 被."),
    ("Tôi gọi điện cho bố ngay bây giờ.", ["打电话", "现在", "给爸爸", "我"], "我现在给爸爸打电话", "我 + Thời gian (现在) + 给爸爸 + 打电话."),
]

def build_vocab_listen_q(rng, pool, used_idx, idx):
    v = pool[idx]
    others = [x for i, x in enumerate(pool) if i != idx and x["meaning"] != v["meaning"]]
    distractors = rng.sample(others, 3)
    opts = [f"{x['hanzi']} ({x['meaning'].split(',')[0]})" for x in [v] + distractors]
    rng.shuffle(opts)
    ans = f"{v['hanzi']} ({v['meaning'].split(',')[0]})"
    return {
        "section": "listening",
        "type": "mcq",
        "audioText": v["example"][0],
        "prompt": f"Nghe câu và chọn chữ Hán trọng tâm đúng với từ đọc sau: \"{v['words'][0][0]}\" ({v['words'][0][1]})",
        "audioPrimary": v["words"][0][0],
        "options": opts,
        "answer": ans,
        "explanation": f"Từ vừa nghe là {v['words'][0][0]} ({v['words'][0][1]} — {v['words'][0][2]}), chứa chữ {v['hanzi']} ({v['pinyin']} — {v['meaning']}).",
    }

def build_vocab_read_q(rng, pool, idx):
    v = pool[idx]
    others = [x for i, x in enumerate(pool) if i != idx and x["meaning"] != v["meaning"]]
    distractors = rng.sample(others, 3)
    opts = [x["meaning"] for x in [v] + distractors]
    rng.shuffle(opts)
    return {
        "section": "reading",
        "type": "mcq",
        "prompt": f"Chữ Hán 「{v['hanzi']}」 ({v['pinyin']}) trong từ 「{v['words'][0][0]}」 có nghĩa là gì?",
        "options": opts,
        "answer": v["meaning"],
        "explanation": f"{v['hanzi']} ({v['pinyin']}, âm Hán Việt: {v['hanViet']}) nghĩa là '{v['meaning']}'. Ví dụ: {v['example'][0]} ({v['example'][2]}).",
    }

def main():
    rng = random.Random(20261128)
    exams = []

    hsk_meta = {
        1: {
            "maxScore": 200, "passScore": 120, "durationMin": 15,
            "titles": [
                "Đề 01 — Giao tiếp & Giới thiệu cơ bản",
                "Đề 02 — Gia đình, Nghề nghiệp & Mua sắm",
                "Đề 03 — Thời gian, Ẩm thực & Lịch sinh hoạt",
                "Đề 04 — Vị trí, Thời tiết & Hoạt động hằng ngày",
                "Đề 05 — Tổng hợp chuẩn cấu trúc HSK 1 (3.0)",
            ],
            "listenPool": HSK1_LISTEN_POOL,
            "readPool": HSK1_READ_POOL,
            "listenPerTest": 4,
            "readPerTest": 4,
            "vocabListenCount": 4,
            "vocabReadCount": 4,
        },
        2: {
            "maxScore": 200, "passScore": 120, "durationMin": 20,
            "titles": [
                "Đề 01 — So sánh, Thời tiết & Trải nghiệm",
                "Đề 02 — Đi lại, Đánh giá mức độ & Nguyên nhân",
                "Đề 03 — Sức khỏe, Lời khuyên & Khoảng cách",
                "Đề 04 — Nhượng bộ, Giả thiết & Thói quen",
                "Đề 05 — Tổng hợp chuẩn cấu trúc HSK 2 (3.0)",
            ],
            "listenPool": HSK2_LISTEN_POOL,
            "readPool": HSK2_READ_POOL,
            "listenPerTest": 4,
            "readPerTest": 6,
            "vocabListenCount": 4,
            "vocabReadCount": 4,
        },
        3: {
            "maxScore": 300, "passScore": 180, "durationMin": 25,
            "titles": [
                "Đề 01 — Câu chữ 把 / 被 & Bổ ngữ khả năng",
                "Đề 02 — Điều kiện 只要/只有 & Thời điểm 刚/就要",
                "Đề 03 — Lựa chọn 还是/或者 & Song song 一边…一边",
                "Đề 04 — Bổ ngữ kết quả, Xu hướng & Tăng tiến",
                "Đề 05 — Tổng hợp chuẩn cấu trúc HSK 3 (3.0)",
            ],
            "listenPool": HSK3_LISTEN_POOL,
            "readPool": HSK3_READ_POOL,
            "listenPerTest": 4,
            "readPerTest": 4,
            "vocabListenCount": 3,
            "vocabReadCount": 3,
        },
    }

    for level in (1, 2, 3):
        meta = hsk_meta[level]
        vpool = list(VOCAB_BY_HSK[level])
        rng.shuffle(vpool)
        v_cursor = 0

        for t in range(5):
            qs = []
            # 1) Curated Listening
            l_start = t * meta["listenPerTest"]
            for (zh, py, q_text, opts, ans, exp) in meta["listenPool"][l_start : l_start + meta["listenPerTest"]]:
                qs.append({
                    "section": "listening",
                    "type": "tf" if len(opts) == 2 else "mcq",
                    "audioText": zh,
                    "audioPinyin": py,
                    "prompt": q_text,
                    "options": opts,
                    "answer": ans,
                    "explanation": exp,
                })
            # 2) Disjoint Vocab Listening from user's 525 words
            for _ in range(meta["vocabListenCount"]):
                idx = v_cursor % len(vpool)
                v_cursor += 1
                v = vpool[idx]
                others = [x for i, x in enumerate(vpool) if i != idx and x["meaning"] != v["meaning"]]
                distractors = rng.sample(others, 3)
                opts = [f"{x['hanzi']} ({x['meaning'].split(',')[0]})" for x in [v] + distractors]
                rng.shuffle(opts)
                qs.append({
                    "section": "listening",
                    "type": "mcq",
                    "audioText": v["words"][0][0],
                    "audioPinyin": v["words"][0][1],
                    "prompt": "Nghe từ ghép tiếng Trung và chọn chữ Hán có xuất hiện trong từ vừa nghe:",
                    "options": opts,
                    "answer": f"{v['hanzi']} ({v['meaning'].split(',')[0]})",
                    "explanation": f"Từ đọc là 「{v['words'][0][0]}」 ({v['words'][0][1]} — {v['words'][0][2]}), chứa chữ {v['hanzi']} ({v['pinyin']} — {v['meaning']}).",
                })

            # 3) Curated Reading / Grammar
            r_start = t * meta["readPerTest"]
            for (sent, q_text, opts, ans, exp) in meta["readPool"][r_start : r_start + meta["readPerTest"]]:
                qs.append({
                    "section": "reading",
                    "type": "mcq",
                    "sentence": sent,
                    "prompt": q_text,
                    "options": opts,
                    "answer": ans,
                    "explanation": exp,
                })

            # 4) Disjoint Vocab Reading
            for _ in range(meta["vocabReadCount"]):
                idx = v_cursor % len(vpool)
                v_cursor += 1
                qs.append(build_vocab_read_q(rng, vpool, idx))

            # 5) HSK 3 Writing / Sentence Ordering section (6 questions)
            if level == 3:
                o_start = t * 6
                for (prompt_vi, tokens, ans, exp) in HSK3_ORDER_POOL[o_start : o_start + 6]:
                    qs.append({
                        "section": "writing",
                        "type": "order",
                        "prompt": f"Sắp xếp các từ thành câu chuẩn: \"{prompt_vi}\"",
                        "tokens": tokens,
                        "answer": ans,
                        "explanation": exp,
                    })

            exams.append({
                "id": f"hsk{level}-exam-{t+1}",
                "level": level,
                "number": t + 1,
                "title": meta["titles"][t],
                "maxScore": meta["maxScore"],
                "passScore": meta["passScore"],
                "durationMin": meta["durationMin"],
                "questions": qs,
            })

    header = """export interface ExamQuestion {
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

export const HSK_MOCK_EXAMS: HskMockExam[] = """

    with open(OUT_TS, "w", encoding="utf-8") as f:
        f.write(header)
        f.write(json.dumps(exams, ensure_ascii=False, indent=2))
        f.write(";\n")

    print(f"Generated {len(exams)} exams ({sum(len(e['questions']) for e in exams)} total questions) -> {OUT_TS}")

if __name__ == "__main__":
    main()
