# Nihongo N5

Website tự học tiếng Nhật bằng tiếng Việt. Lộ trình dựa trên 14 chương GHV của bộ N5 Dũng Mori trong `D:\Japanese`. Các ví dụ và bài luyện có trên web được biên soạn để bạn có thêm câu thực hành.

## Mở trên máy

Mở PowerShell tại thư mục này rồi chạy lệnh dưới đây.

```powershell
npm.cmd start
```

Mở [http://localhost:5173](http://localhost:5173). Dùng `npm.cmd start -- 5174` nếu cổng 5173 đang được sử dụng. Dự án dùng Node.js và không cần cài gói phụ thuộc.

## Cách học

- Vào **Lộ trình theo chương** rồi chọn chương đang học. Mỗi chương dẫn tới các mẫu ngữ pháp, bảng từ vựng và bài tập nghe, đọc theo chủ điểm.
- Mục **Từ vựng** liệt kê 1.054 từ và cụm từ trong các bảng trên 64 trang của 14 PDF chương. Danh sách giữ thứ tự phần và ghi số trang tính từ bìa để đối chiếu. Bạn có thể nghe cách đọc, tìm theo tiếng Nhật, kana hoặc nghĩa tiếng Việt, và lọc các từ đã lưu trong chương.
- Dùng bộ chọn tốc độ trên thanh trên cùng để nghe ở 0,65×, 0,8×, 1×, 1,2× hoặc 1,4×. Giọng mẫu tiếng Nhật có sẵn trong `assets/audio/`. Xem [thông tin giọng đọc](assets/audio/ATTRIBUTION.md).
- Trong **Luyện nói**, bấm **Nói câu trả lời** để dùng nhận diện tiếng Nhật hoặc gõ câu trả lời. Bấm **Thu âm để nghe lại** để tự nghe bản thu. Trình duyệt có thể cần quyền mic và dịch vụ nhận diện trực tuyến. [Tài liệu SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition)
- Tốc độ, chương đang học, từ đã lưu và tiến độ được lưu trên trình duyệt. Bản thu được giữ trong phiên hội thoại.
- Luyện nói và viết tay giúp củng cố bài học. Phần thi JLPT N5 gồm từ vựng, ngữ pháp, đọc hiểu và nghe hiểu. [Cấu trúc câu hỏi N5 của JLPT](https://www.jlpt.jp/e/guideline/pdf/n5_e_revised.pdf)

## Mã nguồn

`index.html`, `css/`, `js/` và `assets/` là các tệp cần để phục vụ website tĩnh. `serve.mjs` là máy chủ loopback để mở dự án trên máy. Tài liệu gốc nằm ở `D:\Japanese`. Website dùng dữ liệu đã biên soạn trong `js/`.

## Thi thử JLPT N5

Mở **Thi thử JLPT N5** trong menu hoặc `exam.html`. Có 10 đề soạn mới, mỗi đề 67 câu theo phân bố tham khảo 21 câu chữ và từ vựng, 22 câu ngữ pháp và đọc, 24 câu nghe. Ba phần có giới hạn 20, 40 và 30 phút. Băng nghe phát theo thứ tự và có ví dụ không tính điểm trước mỗi dạng. Nộp xong cả ba phần mới có đáp án, lời giải tiếng Việt và bản chép nghe.

Điểm luyện tập làm tròn tỷ lệ đúng trên hai nhóm điểm 120 và 60. Kết quả đạt mô phỏng khi đủ 80/180, đồng thời đạt tối thiểu 38/120 ở kiến thức và đọc cùng 19/60 ở nghe. JLPT thật dùng điểm chuẩn hóa IRT. [Cơ cấu và thời lượng N5](https://www.jlpt.jp/sp/e/topics/202009091599642827.html) · [Ngưỡng điểm](https://www.jlpt.jp/sp/e/guideline/results.html) · [Điểm chuẩn hóa](https://www.jlpt.jp/sp/e/faq/index.html)

## Hình minh họa

Tranh đầu trang `assets/hero.jpg` và 83 tranh `assets/word-0.jpg` đến `assets/word-82.jpg` được tạo bằng ImageGen tích hợp rồi cắt và nén cho web. Prompt đầu trang mô tả người học đeo tai nghe, ghi chép bên cửa sổ nhìn ra núi Phú Sĩ và hoa anh đào. Prompt từ vựng yêu cầu các ô tranh gouache riêng cho đồ dùng, món ăn, địa điểm và tình huống hằng ngày, theo đúng thứ tự thẻ.
