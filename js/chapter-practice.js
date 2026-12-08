export const chapterPractice = {
  1: {
    read: {
      id: "ch01-read-01",
      title: "Hai người mới quen",
      jp: "わたしはアンです。ベトナム人です。医者じゃありません。銀行員です。ミンさんも銀行員です。",
      vi: "Tôi là An. Tôi là người Việt Nam. Tôi không phải bác sĩ. Tôi là nhân viên ngân hàng. Minh cũng là nhân viên ngân hàng.",
      question: {
        prompt: "An và Minh cùng làm nghề gì?",
        options: ["医者", "教師", "銀行員", "会社員"],
        answer: 2,
        explanation: "銀行員 là nhân viên ngân hàng. Trợ từ も trong ミンさんも cho biết Minh cũng làm công việc đó.",
      },
    },
    listen: {
      id: "ch01-listen-01",
      title: "Một món ở quầy đồ ăn",
      jp: "これは日本料理ですか。\nいいえ、韓国料理です。\nじゃ、この料理はいくらですか。\n六百円です。",
      vi: "Đây là món Nhật ạ?\nKhông, là món Hàn Quốc.\nVậy món này bao nhiêu tiền ạ?\n600 yên ạ.",
      question: {
        prompt: "Món ăn giá bao nhiêu?",
        options: ["500 yên", "600 yên", "700 yên", "800 yên"],
        answer: 1,
        explanation: "Câu hỏi いくらですか dùng để hỏi giá. 六百円 đọc là ろっぴゃくえん, nghĩa là 600 yên.",
      },
    },
  },
  2: {
    read: {
      id: "ch02-read-01",
      title: "Ghi chép sau sinh nhật",
      jp: "昨日は母の誕生日でした。雨じゃありませんでした。晴れでした。今日も晴れです。",
      vi: "Hôm qua là sinh nhật mẹ. Hôm qua trời không mưa. Trời nắng. Hôm nay trời cũng nắng.",
      question: {
        prompt: "Thời tiết hôm qua thế nào?",
        options: ["晴れ", "雨", "曇り", "雪"],
        answer: 0,
        explanation: "晴れでした nói trời nắng trong quá khứ. 雨じゃありませんでした phủ định chuyện trời mưa hôm qua.",
      },
    },
    listen: {
      id: "ch02-listen-01",
      title: "Chiếc đồng hồ trên bàn",
      jp: "この時計はだれのですか。\n山田さんのです。\nどこの時計ですか。\n日本の時計です。",
      vi: "Đồng hồ này của ai?\nCủa Yamada.\nĐồng hồ của nước nào vậy?\nLà đồng hồ Nhật.",
      question: {
        prompt: "Chiếc đồng hồ của ai?",
        options: ["Tanaka", "Suzuki", "Sato", "Yamada"],
        answer: 3,
        explanation: "山田さんのです trả lời ai là chủ chiếc đồng hồ. 日本の時計 chỉ xuất xứ của đồng hồ.",
      },
    },
  },
  3: {
    read: {
      id: "ch03-read-01",
      title: "Hai căn hộ",
      jp: "駅のそばのアパートは便利ですが、静かじゃありません。わたしのアパートは古いです。でも、安くて静かです。",
      vi: "Căn hộ cạnh ga tiện lợi nhưng không yên tĩnh. Căn hộ của tôi cũ, nhưng rẻ và yên tĩnh.",
      question: {
        prompt: "Căn hộ của người viết có đặc điểm gì?",
        options: ["Mới, rẻ và yên tĩnh", "Cũ, đắt và yên tĩnh", "Cũ, rẻ và ồn", "Cũ, rẻ và yên tĩnh"],
        answer: 3,
        explanation: "古い là cũ. 安くて静か nối hai tính từ để nói căn hộ vừa rẻ vừa yên tĩnh.",
      },
    },
    listen: {
      id: "ch03-listen-01",
      title: "Nhận xét về món ramen",
      jp: "このラーメンはどうですか。\nおいしいですが、ちょっと高いです。あの店は安いですよ。",
      vi: "Món ramen này thế nào?\nNgon, nhưng hơi đắt. Quán kia thì rẻ đấy.",
      question: {
        prompt: "Người nói nhận xét thế nào về món ramen này?",
        options: ["Ngon và rẻ", "Không ngon nhưng rẻ", "Ngon nhưng hơi đắt", "Rẻ hơn quán kia"],
        answer: 2,
        explanation: "おいしい là ngon, ちょっと高い là hơi đắt. が nối hai nhận xét có ý tương phản.",
      },
    },
  },
  4: {
    read: {
      id: "ch04-read-01",
      title: "Tin nhắn sau lễ hội",
      jp: "昨日のお祭り、どうだった？\nにぎやかだったよ。食べ物はおいしかったけど、高かった。",
      vi: "Lễ hội hôm qua thế nào?\nNáo nhiệt lắm. Đồ ăn ngon nhưng đắt.",
      question: {
        prompt: "Người trả lời nhận xét gì về đồ ăn?",
        options: ["Không ngon và đắt", "Ngon nhưng đắt", "Ngon và rẻ", "Không ngon nhưng rẻ"],
        answer: 1,
        explanation: "おいしかった và 高かった là dạng quá khứ thân mật của hai tính từ đuôi い. けど có nghĩa là ‘nhưng’.",
      },
    },
    listen: {
      id: "ch04-listen-01",
      title: "Lịch thi của bạn",
      jp: "きのう、試験だった？\nううん、試験じゃなかった。きのうは休みだったよ。試験はあしただよ。",
      vi: "Hôm qua bạn thi à?\nKhông, hôm qua không thi. Hôm qua là ngày nghỉ. Ngày mai mới thi.",
      question: {
        prompt: "Kỳ thi diễn ra khi nào?",
        options: ["あした", "きのう", "きょう", "おととい"],
        answer: 0,
        explanation: "試験じゃなかった phủ định chuyện thi hôm qua. 試験はあしただよ nói lịch thi là ngày mai.",
      },
    },
  },
  5: {
    read: {
      id: "ch05-read-01",
      title: "Góc bàn trong phòng",
      jp: "机の上に箱があります。箱の中に財布があります。机の下には猫がいます。",
      vi: "Trên bàn có một cái hộp. Trong hộp có một chiếc ví. Dưới bàn có một con mèo.",
      question: {
        prompt: "Chiếc ví nằm ở đâu?",
        options: ["箱の中", "机の下", "箱の後ろ", "机の右"],
        answer: 0,
        explanation: "箱の中に財布があります nghĩa là trong hộp có ví. あります dùng với chiếc ví, còn います dùng với con mèo.",
      },
    },
    listen: {
      id: "ch05-listen-01",
      title: "Bên nào của nhà ga?",
      jp: "すみません、郵便局はどこですか。\n駅の右です。\n銀行はありますか。\nはい。駅の左にあります。",
      vi: "Xin lỗi, bưu điện ở đâu ạ?\nỞ bên phải nhà ga.\nCó ngân hàng không ạ?\nCó. Ngân hàng ở bên trái nhà ga.",
      question: {
        prompt: "Ngân hàng ở đâu?",
        options: ["駅の右", "駅の前", "駅の後ろ", "駅の左"],
        answer: 3,
        explanation: "駅の左にあります nói ngân hàng ở bên trái nhà ga. Vị trí bên phải trong câu đầu là của bưu điện.",
      },
    },
  },
  6: {
    read: {
      id: "ch06-read-01",
      title: "Lịch làm việc hôm qua",
      jp: "鈴木さんは毎朝六時に起きます。きのうは朝七時に起きました。八時から十二時まで働きました。午後は働きませんでした。",
      vi: "Anh Suzuki thường dậy lúc 6 giờ sáng. Hôm qua anh dậy lúc 7 giờ và làm việc từ 8 giờ đến 12 giờ. Buổi chiều anh không làm việc.",
      question: {
        prompt: "Hôm qua Suzuki làm việc bao lâu?",
        options: ["Hai tiếng", "Ba tiếng", "Bốn tiếng", "Năm tiếng"],
        answer: 2,
        explanation: "八時から十二時まで là từ 8 giờ đến 12 giờ. 午後は働きませんでした cho biết buổi chiều anh ấy không làm.",
      },
    },
    listen: {
      id: "ch06-listen-01",
      title: "Giờ đi ngủ",
      jp: "きのうは何時に寝ましたか。\n十一時に寝ました。\n毎晩十一時に寝ますか。\nいいえ。いつもは十時に寝ます。",
      vi: "Hôm qua bạn đi ngủ lúc mấy giờ?\nTôi đi ngủ lúc 11 giờ.\nTối nào bạn cũng ngủ lúc 11 giờ à?\nKhông. Bình thường tôi ngủ lúc 10 giờ.",
      question: {
        prompt: "Bình thường người trả lời đi ngủ lúc mấy giờ?",
        options: ["9 giờ", "10 giờ", "11 giờ", "12 giờ"],
        answer: 1,
        explanation: "いつもは十時に寝ます nói thói quen đi ngủ lúc 10 giờ. 十一時に寝ました nói riêng về tối qua.",
      },
    },
  },
  7: {
    read: {
      id: "ch07-read-01",
      title: "Cuối tuần của Mai",
      jp: "土曜日はどこへも行きませんでした。うちで本を読みました。日曜日は友だちと海へ行きました。海では泳ぎませんでした。",
      vi: "Thứ Bảy tôi không đi đâu cả. Tôi đọc sách ở nhà. Chủ Nhật tôi đi biển với bạn. Tôi không bơi ở biển.",
      question: {
        prompt: "Chủ Nhật Mai đã làm gì?",
        options: ["Ở nhà đọc sách", "Đi biển một mình", "Đi bơi ở biển", "Đi biển với bạn"],
        answer: 3,
        explanation: "日曜日は友だちと海へ行きました cho biết Mai đi biển cùng bạn. 泳ぎませんでした cho biết Mai không bơi.",
      },
    },
    listen: {
      id: "ch07-listen-01",
      title: "Đổi đơn đồ uống",
      jp: "紅茶を二つお願いします。あ、すみません。紅茶は一つです。コーヒーを一つください。",
      vi: "Cho tôi hai trà đen. À, xin lỗi. Một trà đen thôi ạ. Cho tôi thêm một cà phê.",
      question: {
        prompt: "Cuối cùng khách gọi món gì?",
        options: ["Hai trà đen", "Một trà đen và một cà phê", "Một trà đen và hai cà phê", "Hai trà đen và một cà phê"],
        answer: 1,
        explanation: "Khách nói 二つ (hai) lúc đầu rồi sửa trà thành 一つ (một). Câu cuối gọi thêm một cà phê.",
      },
    },
  },
  8: {
    read: {
      id: "ch08-read-01",
      title: "Chơi nhạc trong gia đình",
      jp: "わたしはギターが弾けますが、ピアノが弾けません。妹はピアノが弾けます。妹はクラシックが好きです。",
      vi: "Tôi chơi được ghi-ta nhưng không chơi được piano. Em gái tôi chơi được piano. Em ấy thích nhạc cổ điển.",
      question: {
        prompt: "Theo đoạn văn, ai chơi được piano?",
        options: ["Em gái của người viết", "Người viết", "Cả hai", "Không ai"],
        answer: 0,
        explanation: "妹はピアノが弾けます là em gái chơi được piano. 弾けません là phủ định của dạng khả năng 弾けます.",
      },
    },
    listen: {
      id: "ch08-listen-01",
      title: "Chọn phương tiện",
      jp: "駅までバスで二十分ぐらいかかります。電車で十分ぐらいかかります。\nじゃ、電車で行きます。",
      vi: "Tới ga mất khoảng 20 phút bằng xe buýt và khoảng 10 phút bằng tàu điện.\nVậy tôi đi tàu điện.",
      question: {
        prompt: "Người nghe chọn phương tiện nào và sẽ mất khoảng bao lâu?",
        options: ["Xe buýt, 10 phút", "Xe buýt, 20 phút", "Tàu điện, 10 phút", "Tàu điện, 20 phút"],
        answer: 2,
        explanation: "電車で là bằng tàu điện. 十分ぐらいかかります trong câu đó cho biết thời gian khoảng 10 phút.",
      },
    },
  },
  9: {
    read: {
      id: "ch09-read-01",
      title: "Sở thích ngày mưa",
      jp: "わたしの趣味は写真を撮ることだ。雨の日は外で写真を撮らない。うちで音楽を聞く。",
      vi: "Sở thích của tôi là chụp ảnh. Ngày mưa tôi không chụp ảnh ở ngoài. Tôi nghe nhạc ở nhà.",
      question: {
        prompt: "Ngày mưa người viết làm gì?",
        options: ["Chụp ảnh ở ngoài", "Chụp ảnh ở nhà", "Nghe nhạc ở nhà", "Đi xem hòa nhạc"],
        answer: 2,
        explanation: "うちで音楽を聞く là nghe nhạc ở nhà. 撮らない là dạng phủ định thể thường của 撮る, nghĩa là không chụp.",
      },
    },
    listen: {
      id: "ch09-listen-01",
      title: "Buổi hòa nhạc",
      jp: "きのうはコンサートに行った？\nううん、うちでクラシックを聞いた。コンサートは来週だよ。",
      vi: "Hôm qua bạn đi xem hòa nhạc à?\nKhông, mình nghe nhạc cổ điển ở nhà. Tuần sau mới có buổi hòa nhạc.",
      question: {
        prompt: "Hôm qua người bạn đã làm gì?",
        options: ["Nghe nhạc cổ điển ở nhà", "Đi xem hòa nhạc", "Tập chơi nhạc cụ", "Viết nhật ký"],
        answer: 0,
        explanation: "聞いた là dạng quá khứ thể thường của 聞く. コンサートは来週だよ cho biết buổi hòa nhạc diễn ra tuần sau.",
      },
    },
  },
  10: {
    read: {
      id: "ch10-read-01",
      title: "Buổi sáng ở nhà",
      jp: "朝ご飯を食べる前に、宿題をします。朝ご飯を食べた後で、歯を磨きます。",
      vi: "Tôi làm bài tập trước khi ăn sáng. Sau khi ăn sáng, tôi đánh răng.",
      question: {
        prompt: "Việc gì diễn ra trước bữa sáng?",
        options: ["Đánh răng", "Làm bài tập", "Dọn bàn ăn", "Đi đến trường"],
        answer: 1,
        explanation: "食べる前に đứng trước hành động ăn. 宿題をします theo sau đó, nên làm bài tập là việc diễn ra trước bữa sáng.",
      },
    },
    listen: {
      id: "ch10-listen-01",
      title: "Cuộc hẹn ở nhà ga",
      jp: "駅に着いたら、電話するよ。\nじゃあ、駅の前で会おう。その後で公園に行こう。",
      vi: "Đến ga rồi mình sẽ gọi điện nhé.\nVậy gặp ở trước ga đi. Sau đó cùng đi công viên nhé.",
      question: {
        prompt: "Người nói sẽ làm gì ngay khi đến ga?",
        options: ["Đi thẳng đến công viên", "Mua vé", "Đợi phía sau nhà ga", "Gọi điện thoại"],
        answer: 3,
        explanation: "駅に着いたら đặt mốc khi đến ga. 電話するよ nói hành động sẽ làm ngay sau mốc đó.",
      },
    },
  },
  11: {
    read: {
      id: "ch11-read-01",
      title: "Thông báo về buổi hướng dẫn",
      jp: "受付は午後五時までです。午後四時までに来れば、今日の説明会に出られます。明日は説明会がありません。",
      vi: "Quầy tiếp nhận mở đến 5 giờ chiều. Nếu đến chậm nhất 4 giờ chiều, bạn có thể dự buổi hướng dẫn hôm nay. Ngày mai không có buổi hướng dẫn.",
      question: {
        prompt: "Hôm nay cần đến chậm nhất mấy giờ để dự buổi hướng dẫn?",
        options: ["3 giờ chiều", "4 giờ chiều", "4 giờ 30 chiều", "5 giờ chiều"],
        answer: 1,
        explanation: "四時までに来れば là điều kiện đến chậm nhất 4 giờ. Mốc 5 giờ chỉ là giờ quầy tiếp nhận đóng cửa.",
      },
    },
    listen: {
      id: "ch11-listen-01",
      title: "Lên xe buýt đi học",
      jp: "学校までどうやって行けばいいですか。\n駅の前からバスで行けます。\n先に切符を買わなければなりませんか。\nいいえ。バスの中でお金を払います。",
      vi: "Tôi nên đến trường bằng cách nào?\nBạn có thể đi xe buýt từ trước ga.\nTôi có phải mua vé trước không?\nKhông, bạn trả tiền trên xe.",
      question: {
        prompt: "Người đi xe buýt cần trả tiền ở đâu?",
        options: ["Trên xe buýt", "Ở quầy vé trong nhà ga", "Trước cổng trường", "Ở trạm xe buýt"],
        answer: 0,
        explanation: "Câu hỏi 買わなければなりませんか hỏi có bắt buộc mua trước hay không. Câu trả lời nói trả tiền バスの中で, tức trên xe buýt.",
      },
    },
  },
  12: {
    read: {
      id: "ch12-read-01",
      title: "Tin nhắn từ nhà ga",
      jp: "朝、駅で切符を買ってから、電車に乗りました。電車で本を読みました。今は駅の前の喫茶店で、友だちを待っています。",
      vi: "Buổi sáng tôi mua vé ở ga rồi lên tàu điện. Tôi đọc sách trên tàu. Bây giờ tôi đang đợi bạn ở quán nước trước ga.",
      question: {
        prompt: "Bây giờ người viết đang làm gì?",
        options: ["Mua vé trong nhà ga", "Đọc sách trên tàu", "Lên tàu đi gặp bạn", "Đợi bạn ở quán nước"],
        answer: 3,
        explanation: "今は chuyển sang thời điểm hiện tại. 友だちを待っています mô tả việc đang đợi bạn.",
      },
    },
    listen: {
      id: "ch12-listen-01",
      title: "Về đến nhà",
      jp: "うちに帰ってから、何をしますか。\nまず、晩ご飯を作って、食べます。それから、宿題をします。",
      vi: "Sau khi về nhà, bạn làm gì?\nĐầu tiên tôi nấu bữa tối rồi ăn. Sau đó tôi làm bài tập.",
      question: {
        prompt: "Thứ tự các việc sau khi về nhà là gì?",
        options: ["Làm bài, nấu ăn, ăn tối", "Nấu ăn, làm bài, ăn tối", "Nấu ăn, ăn tối, làm bài", "Ăn tối, làm bài, nấu ăn"],
        answer: 2,
        explanation: "作って、食べます nêu lần lượt nấu rồi ăn. それから chuyển sang việc tiếp theo là làm bài tập.",
      },
    },
  },
  13: {
    read: {
      id: "ch13-read-01",
      title: "Hướng dẫn điền phiếu",
      jp: "鉛筆でもボールペンでもいいです。名前は書いてください。電話番号は書かなくてもいいです。",
      vi: "Dùng bút chì hay bút bi đều được. Hãy ghi tên. Có thể để trống số điện thoại.",
      question: {
        prompt: "Hướng dẫn yêu cầu điền thông tin nào?",
        options: ["Số điện thoại", "Cả tên và số điện thoại", "Tên", "Không cần điền thông tin nào"],
        answer: 2,
        explanation: "名前は書いてください yêu cầu ghi tên. 書かなくてもいいです nghĩa là có thể không ghi, áp dụng với số điện thoại.",
      },
    },
    listen: {
      id: "ch13-listen-01",
      title: "Nội quy trong phòng",
      jp: "ここで写真を撮ってもいいですか。\nええ、写真は撮ってもいいです。でも、ここでは飲み物を飲まないでください。",
      vi: "Tôi có thể chụp ảnh ở đây không?\nVâng, có thể chụp ảnh. Nhưng vui lòng không uống đồ uống ở đây.",
      question: {
        prompt: "Người hỏi được phép làm gì?",
        options: ["Vừa chụp ảnh vừa uống nước", "Uống nước", "Mang đồ uống về theo yêu cầu", "Chụp ảnh"],
        answer: 3,
        explanation: "撮ってもいいです cho phép chụp ảnh. 飲まないでください yêu cầu không uống ở đây.",
      },
    },
  },
  14: {
    read: {
      id: "ch14-read-01",
      title: "Thực đơn bữa trưa",
      jp: "きょうのランチはカレーとサラダです。デザートはアイスクリームだけです。クッキーはありません。飲み物は水しかありません。",
      vi: "Bữa trưa hôm nay có cà ri và salad. Món tráng miệng chỉ có kem. Không có bánh quy. Đồ uống chỉ có nước lọc.",
      question: {
        prompt: "Bạn có thể chọn món tráng miệng và đồ uống nào?",
        options: ["Kem và nước lọc", "Kem và trà", "Bánh quy và nước lọc", "Bánh quy và trà"],
        answer: 0,
        explanation: "アイスクリームだけ giới hạn món tráng miệng ở kem. 水しかありません nghĩa là đồ uống chỉ có nước lọc.",
      },
    },
    listen: {
      id: "ch14-listen-01",
      title: "Nhờ giúp khi tìm đường",
      jp: "地図を持っていますか。\nいいえ、スマホしかありません。\nじゃ、わたしの地図を見せましょうか。\nお願いします。",
      vi: "Bạn có mang bản đồ không?\nKhông, tôi chỉ có điện thoại.\nVậy tôi cho bạn xem bản đồ của tôi nhé?\nVâng, nhờ bạn.",
      question: {
        prompt: "Người kia đề nghị giúp điều gì?",
        options: ["Mượn điện thoại", "Cho xem bản đồ", "Gọi xe buýt", "Cùng đi bộ đến ga"],
        answer: 1,
        explanation: "地図を見せましょうか là lời đề nghị cho người khác xem bản đồ. お願いします trong câu cuối diễn đạt sự đồng ý nhờ giúp.",
      },
    },
  },
};

export const chapterDialogues = {
  1: ["introductions"],
  5: ["directions"],
  6: ["daily-routine"],
  7: ["cafe", "shopping", "weekend"],
  8: ["daily-routine"],
  10: ["weekend"],
  12: ["introductions"],
  13: ["shopping", "directions"],
};
