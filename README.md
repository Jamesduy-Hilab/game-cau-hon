# 💍 Game cầu hôn tự làm

Một mini game chạy trên điện thoại để **nàng chơi xong mới biết bí mật tối nay**.
Mình làm game này để cầu hôn bạn gái ở biển Mỹ Khê (Đà Nẵng), và cô ấy đã đồng ý 🥹
Giờ mình chia sẻ lại để anh em tự làm cho người thương của mình.

![Ảnh giới thiệu](anh/anh-bia.jpg)

👉 **Chơi thử bản demo:** https://jamesduy-hilab.github.io/game-cau-hon/

## Game có gì

1. **Em còn nhớ không?** Nàng trả lời các câu hỏi về kỷ niệm của hai bạn. Đúng mỗi giai đoạn, cặp đôi chibi thay một bộ đồ mới. Bộ cuối là áo đen với đầm trắng (bạn có thể dặn nàng mặc giống vậy).
2. **Hứng tim.** Chạm vào tim đang rơi cho đầy thanh tình yêu.
3. **Cào thẻ.** Cào lớp vàng để xem lời nhắn.
4. **Màn cầu hôn.** Cặp đôi biến thành cô dâu chú rể, hiện lá thư và lời cầu hôn của bạn. Cuối cùng là dòng *"Giờ thì… ngẩng lên nhìn anh nhé"*, lúc này bạn quỳ xuống 💍

Game không cần cài app. Nàng mở link bằng Safari, hoặc bạn thêm sẵn icon ra màn hình chính.
Mở một lần khi có mạng là máy lưu lại game, nên ở biển sóng yếu vẫn chơi được.

---

## Tự làm trong 5 bước

### Bước 1. Tải game về máy
*Để có bộ file gốc mà sửa.*

Bấm nút xanh **Code** ở đầu trang → **Download ZIP** → giải nén. Bạn sẽ có một thư mục chứa `index.html` và `sw.js`.

### Bước 2. Thay câu hỏi và lời nhắn thành của hai bạn
*Đây là phần làm nên cảm xúc, nên dành thời gian cho nó nhất.*

Mọi thứ cần sửa nằm trong **một khối duy nhất** ở đầu file `index.html`, giữa hai dòng `✏️ CHỈ CẦN SỬA PHẦN NÀY ✏️` và `};`.

**Cách dễ nhất, không cần biết code:** nhờ AI sửa giùm.
1. Mở file `index.html` bằng [VS Code](https://code.visualstudio.com/) (miễn phí). Trên Windows dùng Notepad cũng được.
2. Copy cả khối CONFIG (từ `const CONFIG = {` đến `};`).
3. Dán vào Claude hoặc ChatGPT kèm lời nhờ như sau:

> Đây là phần cấu hình game cầu hôn của mình. Giữ nguyên cấu trúc, chỉ thay nội dung:
> tên bạn gái là …; các câu hỏi kỷ niệm: … (đáp án đúng là …);
> lá thư: …; lời cầu hôn: … Hãy viết thêm 3 đáp án sai vui vui cho mỗi câu.

4. Copy kết quả AI trả về, dán đè lên khối cũ rồi lưu file.

**Nếu tự sửa, nhớ 4 điều:**
- Đáp án **đúng luôn để đầu tiên**, game tự xáo trộn.
- `doiDo: true` là trả lời xong câu đó thì cặp đôi thay đồ. Nên có **đúng 5 câu** như vậy.
- `tatCaDung: true` dành cho câu hỏi vui: chọn gì cũng đúng.
- Giữ nguyên dấu ngoặc kép `"…"` và dấu phẩy cuối dòng. Thiếu một dấu là game không chạy.

**Gợi ý câu hỏi hay:** đi theo hành trình hai bạn, từ lần đầu gặp → những lần đầu tiên → chính thức yêu → đi chơi cùng nhau → gặp gia đình. Chọn chuyện **chỉ hai người biết**. Đừng hỏi về nhẫn hay cưới, kẻo lộ bí mật sớm.

### Bước 3. Thêm nhạc nền (không bắt buộc)
*Nhạc bật lúc nàng bấm "Bắt đầu" và tự tắt ở câu cuối, để nhạc nhà hàng lên.*

Bỏ file nhạc vào cùng thư mục, đặt tên `nhac-nen.m4a`. Nếu là file `.mp3` thì sửa dòng `nhacNen` trong CONFIG thành `"nhac-nen.mp3"`.

Repo không kèm nhạc vì bài hát có bản quyền. Bạn dùng bài hai bạn thích nhé.

### Bước 4. Đưa game lên mạng để có link
*Để nàng mở được trên điện thoại.*

1. Vào https://app.netlify.com/drop và đăng nhập (miễn phí).
2. Kéo **cả thư mục game** thả vào trang. Chỉ kéo thư mục game, đừng kéo thư mục lớn hơn chứa file khác.
3. Đợi vài giây là có link dạng `https://ten-gi-do.netlify.app`.
4. Mở link bằng điện thoại. Nếu trang bắt đăng nhập, vào phần cài đặt của dự án trên Netlify và chuyển chế độ xem sang **Public**.

> ⚠️ Đừng đăng link này công khai trước ngày cầu hôn. Nàng mà thấy là lộ hết!

### Bước 5. Cài lên iPhone và chơi thử
*Để chắc chắn mọi thứ chạy ổn trước giờ G.*

1. Mở link bằng **Safari** → bấm nút **Chia sẻ** → **Thêm vào MH chính**.
2. Mở icon vừa thêm, **chơi thử hết một lần** trên đúng chiếc điện thoại sẽ đưa nàng.
3. Bật chế độ máy bay rồi mở lại. Vẫn chơi được là ổn.

**Mẹo chơi thử nhanh:** thêm `?buoc=1` (quiz), `?buoc=2` (hứng tim), `?buoc=3` (cào thẻ) hoặc `?buoc=4` (màn cầu hôn) vào cuối link để nhảy thẳng tới màn đó.

---

## Checklist cho buổi tối hôm đó

- [ ] Sạc đầy pin điện thoại, bật âm lượng, tắt chế độ im lặng.
- [ ] Mở game một lần khi có mạng trước khi ra chỗ hẹn.
- [ ] Dặn nhân viên: khi màn hình hiện **"ngẩng lên nhìn anh"** là lên nhạc, mang hoa và nhẫn ra.
- [ ] Đưa điện thoại cho nàng và nói: *"Anh có làm cái game nhỏ, em chơi thử coi"* 😉

## Câu hỏi thường gặp

**Muốn đổi cảnh biển hay trang phục thì sao?**
Cảnh biển (Mỹ Khê, Sơn Trà) và các bộ đồ được vẽ ngay trong file. Bạn có thể nhờ AI sửa phần hình vẽ SVG trong `index.html`, ví dụ *"đổi đầm cô gái ở bộ cuối sang màu đỏ"*. Phần này khó hơn, nên làm trên bản sao.

**Nàng dùng Android được không?**
Được. Game chạy trên mọi trình duyệt điện thoại. Trên Android, mở bằng Chrome → menu ⋮ → **Thêm vào màn hình chính**.

**Có tốn phí gì không?**
Không. Netlify miễn phí cho trang nhỏ như thế này.

---

Làm bằng HTML/CSS/JS thuần trong một file, không cần cài đặt gì.
Chia sẻ theo giấy phép MIT: thoải mái dùng, sửa và chia sẻ lại. Nếu bạn dùng game này để cầu hôn, kể lại cho mình nghe với nha 💌
