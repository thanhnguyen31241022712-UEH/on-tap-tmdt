window.QUESTIONS.push(...[
  {
    "id": 458,
    "chapter": "web",
    "map": 1,
    "topic": "Tổng quan Web",
    "question": "Trình duyệt nhận HTML 200 nhưng ảnh báo 404. Hai kết quả có mâu thuẫn không?",
    "explain": "HTML tải thành công. Khi đọc thẻ ảnh, trình duyệt gửi request khác và máy chủ có thể không tìm thấy tệp.",
    "options": [
      "Có, cả trang chỉ có một trạng thái",
      "Không, HTML và ảnh có request riêng",
      "Có, 200 bảo đảm mọi ảnh tồn tại",
      "Không, vì ảnh không dùng HTTP"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 459,
    "chapter": "web",
    "map": 2,
    "topic": "Tổng quan Web",
    "question": "Đăng nhập xong rồi xóa cookie phiên. Máy chủ còn bản ghi phiên cũ. Request mới thường thiếu gì?",
    "explain": "Xóa cookie không tự xóa bản ghi phía máy chủ, nhưng trình duyệt không còn gửi mã để tìm phiên đó.",
    "options": [
      "Toàn bộ mã HTML",
      "Tên miền",
      "Mã HTTP 200",
      "Mã phiên để liên kết với bản ghi"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 460,
    "chapter": "web",
    "map": 4,
    "topic": "Tổng quan Web",
    "question": "Nút mua không chạy. Dùng công cụ nào để biết request gửi đi có bị server từ chối?",
    "explain": "Network cho biết request có gửi, payload là gì và server trả trạng thái nào.",
    "options": [
      "Network trong DevTools",
      "Chỉ xem lịch sử commit",
      "Chỉ xem màu nút",
      "Mở file ảnh sản phẩm"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 461,
    "chapter": "html",
    "map": 2,
    "topic": "HTML",
    "question": "Form có hai radio cùng name=shipping. Tại sao cần chung name?",
    "explain": "Radio cùng nhóm cho chọn một giá trị. Mỗi điều khiển vẫn nên có id riêng khi gắn label.",
    "options": [
      "Để cả hai có cùng id",
      "Để cả hai luôn được gửi",
      "Để chúng thuộc cùng nhóm chọn",
      "Để tự kiểm tra trên server"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 462,
    "chapter": "html",
    "map": 3,
    "topic": "HTML",
    "question": "Muốn video có phụ đề tiếng Việt, dùng thành phần nào?",
    "explain": "track khai báo đường dẫn phụ đề. source mô tả nguồn video, caption dành cho bảng.",
    "options": [
      "alt trên video",
      "caption trong video",
      "track trong video",
      "label trên source"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 463,
    "chapter": "html",
    "map": 4,
    "topic": "HTML",
    "question": "CSS đổi article thành display:inline. Nó còn là article không?",
    "explain": "CSS thay cách hộp trình bày, còn phần tử HTML vẫn là article.",
    "options": [
      "Có, ngữ nghĩa HTML vẫn giữ",
      "Không, biến thành span",
      "Không, thẻ bị xóa khỏi DOM",
      "Chỉ khi dùng h1 bên trong"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 464,
    "chapter": "css",
    "map": 1,
    "topic": "CSS",
    "question": ".product::first-letter và .product:hover khác nhau thế nào?",
    "explain": "Pseudo-element nhắm vào một phần hoặc hộp ảo. Pseudo-class kiểm tra trạng thái hoặc điều kiện.",
    "options": [
      "Cả hai chọn con trực tiếp",
      "Cả hai chọn ID",
      "Một đổi HTML, một tải ảnh",
      "Một chọn phần chữ, một chọn trạng thái"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 465,
    "chapter": "css",
    "map": 2,
    "topic": "CSS",
    "question": "Hộp cha position:relative. Hộp con absolute với top:0. Neo theo đâu?",
    "explain": "Relative trên cha tạo mốc định vị phù hợp cho con absolute. Con ra khỏi luồng bố cục thông thường.",
    "options": [
      "Luôn theo viewport",
      "Khối chứa do hộp cha thiết lập",
      "Theo anh em phía trước",
      "Theo chiều cao chữ"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 466,
    "chapter": "css",
    "map": 3,
    "topic": "CSS",
    "question": "Muốn nút tự nhấp nháy ngay khi tải, không đợi hover. Dùng gì?",
    "explain": "Keyframes định nghĩa các mốc của chuyển động. Transition cần giá trị thay đổi giữa hai trạng thái.",
    "options": [
      "Chỉ transition",
      "animation với keyframes",
      "Chỉ selector hover",
      "Chỉ media query"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 467,
    "chapter": "css",
    "map": 4,
    "topic": "CSS",
    "question": "Nút bị cắt bởi overflow:hidden ở thẻ cha. Tăng z-index có giải quyết vùng cắt không?",
    "explain": "Z-index đổi thứ tự xếp chồng. Overflow của hộp cha vẫn quyết định vùng nội dung bị cắt.",
    "options": [
      "Có, luôn hiển thị toàn bộ",
      "Có nếu nút là inline",
      "Có nếu tăng padding của nút",
      "Không, vùng cắt vẫn còn"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 468,
    "chapter": "js",
    "map": 1,
    "topic": "JavaScript",
    "question": "let s=0; for(let i=1;i<=4;i++){if(i%2===0)s+=i;} s bằng bao nhiêu?",
    "explain": "Chỉ i=2 và i=4 đi vào nhánh cộng. Tổng là 2+4.",
    "options": [
      "6",
      "10",
      "4",
      "2"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 469,
    "chapter": "js",
    "map": 2,
    "topic": "JavaScript",
    "question": "const a=[{p:2}]; const b=[...a]; b[0].p=5. a[0].p là bao nhiêu?",
    "explain": "Spread tạo mảng ngoài mới nhưng phần tử object vẫn là cùng tham chiếu.",
    "options": [
      "2",
      "undefined",
      "5",
      "Báo lỗi vì a là const"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 470,
    "chapter": "js",
    "map": 3,
    "topic": "JavaScript",
    "question": "Ô số lượng nhập 2. Tính input.value + 1 được gì?",
    "explain": "value là chuỗi. Dấu cộng với chuỗi nối văn bản. Dùng Number rồi kiểm tra kết quả để cộng số.",
    "options": [
      "Số 3",
      "Chuỗi 3",
      "Chuỗi 21",
      "Số 21"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 471,
    "chapter": "js",
    "map": 4,
    "topic": "JavaScript",
    "question": "Đã lên lịch callback timer rồi chạy một đoạn đồng bộ dài. Timer chạy khi nào?",
    "explain": "Timer lên lịch công việc. JavaScript phải xử lý xong đoạn đồng bộ đang chạy trước.",
    "options": [
      "Sau khi luồng trống và đến lượt xử lý",
      "Đúng mili giây bất kể đoạn đồng bộ",
      "Chạy xen giữa hai dòng đồng bộ",
      "Trước khi đặt lịch"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 472,
    "chapter": "front",
    "map": 1,
    "topic": "Frontend nâng cao",
    "question": "Muốn nút mở modal Bootstrap 5. Tên thuộc tính khai báo thường có tiền tố nào?",
    "explain": "Bootstrap 5 thêm tiền tố bs cho thuộc tính dữ liệu của plugin. Ví dụ data-bs-toggle.",
    "options": [
      "data-html-",
      "data-v5-",
      "aria-bs-",
      "data-bs-"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 473,
    "chapter": "front",
    "map": 2,
    "topic": "Frontend nâng cao",
    "question": "Vì sao có thể nối .addClass().hide() trên một đối tượng jQuery?",
    "explain": "Chaining hoạt động khi phương thức trả lại đối tượng jQuery. Phương thức đọc giá trị có thể trả kiểu khác.",
    "options": [
      "Mỗi phương thức trả một số nguyên",
      "Các phương thức đó trả về đối tượng để gọi tiếp",
      "Browser tự biên dịch thành Sass",
      "hide tự tạo request"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 474,
    "chapter": "front",
    "map": 3,
    "topic": "Frontend nâng cao",
    "question": "Muốn tái sử dụng khối style nhưng mỗi nút truyền màu khác. Chọn cách nào?",
    "explain": "Mixin có tham số cho phép thay đổi giá trị mỗi lần gọi. Extend chia sẻ selector theo cơ chế khác.",
    "options": [
      "Một @extend để truyền đối số",
      "Mixin có tham số",
      "Đổi tên file CSS",
      "Chỉ dùng selector hover"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 475,
    "chapter": "mvc",
    "map": 1,
    "topic": "ASP.NET MVC",
    "question": "Hai trang cần chung header và footer nhưng riêng nội dung. Đặt phần chung ở đâu?",
    "explain": "Layout cung cấp khung trang. Mỗi view đưa phần nội dung riêng vào khung.",
    "options": [
      "DbContext",
      "Migration",
      "Route parameter",
      "Layout"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 476,
    "chapter": "mvc",
    "map": 2,
    "topic": "ASP.NET MVC",
    "question": "Vì sao sau POST hợp lệ nên redirect sang trang GET danh sách?",
    "explain": "Redirect tạo request GET mới, giúp tránh gửi lại form khi làm mới trang.",
    "options": [
      "Tải lại danh sách sẽ lặp GET",
      "Để bỏ kiểm tra dữ liệu",
      "Để xóa cơ sở dữ liệu",
      "Để chuyển dữ liệu sang CSS"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 477,
    "chapter": "mvc",
    "map": 3,
    "topic": "ASP.NET MVC",
    "question": "Textbox tìm kiếm trống. Muốn phân trang rồi hiển thị. Thứ tự nào phù hợp?",
    "explain": "Lọc và sắp xếp trước khi chia trang giúp tập kết quả và thứ tự nhất quán.",
    "options": [
      "Lấy một trang rồi lọc toàn bộ dữ liệu",
      "Hiện view rồi mới sắp xếp trong database",
      "Xác định bộ lọc, sắp xếp, giới hạn, rồi lấy kết quả",
      "Chạy migration mỗi lần tìm"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 478,
    "chapter": "mvc",
    "map": 4,
    "topic": "ASP.NET MVC",
    "question": "Đã áp migration nhưng app vẫn truy cập database thiếu cột. Kiểm tra gì trước?",
    "explain": "Hai kết nối khác nhau có thể làm schema được cập nhật ở một database nhưng app đọc database khác.",
    "options": [
      "Màu CSS của view",
      "Trình duyệt có bật JavaScript không",
      "App và công cụ migration có trỏ cùng database không",
      "Tên class Bootstrap"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 479,
    "chapter": "node",
    "map": 1,
    "topic": "Node.js",
    "question": "Server chạy và nghe 8080. /orders phải trả 404 khi route không có. Handler cần làm gì?",
    "explain": "404 là trạng thái của một response. Cổng nghe là phần cấu hình kết nối.",
    "options": [
      "Đặt statusCode=404 rồi kết thúc phản hồi",
      "Gọi listen lần nữa",
      "Dừng toàn bộ server",
      "Đổi cổng thành 404"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 480,
    "chapter": "node",
    "map": 2,
    "topic": "Node.js",
    "question": "Tác vụ đọc tệp chậm nhưng server còn phục vụ yêu cầu khác. Vì sao?",
    "explain": "Trong lúc chờ I/O, callback kết quả chưa cần chiếm luồng JavaScript.",
    "options": [
      "V8 buộc cùng một callback chạy đồng thời",
      "Mọi thao tác đều chạy trong CSS",
      "HTTP tự chạy callback trước khi có dữ liệu",
      "I/O bất đồng bộ cho phép xử lý công việc khác khi chờ"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 481,
    "chapter": "php",
    "map": 1,
    "topic": "PHP",
    "question": "Apache được cấu hình chạy cổng 89. Truy cập bài lab Portal qua URL nào?",
    "explain": "Cổng đứng sau host và dấu hai chấm. Đường dẫn Portal đứng sau dấu gạch chéo.",
    "options": [
      "file://localhost/Portal",
      "http://localhost:89/Portal",
      "http://localhost:80/Portal",
      "http://localhost/89/Portal"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 482,
    "chapter": "php",
    "map": 2,
    "topic": "PHP",
    "question": "Người dùng nhập quantity=abc dù form yêu cầu số. Server nên làm gì?",
    "explain": "Dữ liệu từ client phải được kiểm tra trên server. Khi truy vấn, truyền giá trị qua tham số.",
    "options": [
      "Tin form luôn chặn được",
      "Từ chối hoặc báo lỗi trước khi ghi",
      "Tự ghép vào truy vấn",
      "Chỉ đổi màu chữ"
    ],
    "answer": "B",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 483,
    "chapter": "extra",
    "map": 1,
    "topic": "React",
    "question": "Fetch nhận HTTP 404. Có thể gọi then nhận Response không?",
    "explain": "Fetch phân biệt lỗi mạng với trạng thái HTTP. 404 có Response, nhưng ok là false.",
    "options": [
      "Không, mọi 404 tự reject",
      "Không, chỉ POST mới có Response",
      "Có, 404 luôn có ok=true",
      "Có, kiểm tra response.ok để phát hiện HTTP lỗi"
    ],
    "answer": "D",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 484,
    "chapter": "extra",
    "map": 2,
    "topic": "React",
    "question": "React đăng ký listener trong effect. Cần dọn ở đâu?",
    "explain": "Cleanup gỡ đăng ký cũ khi effect chạy lại theo điều kiện hoặc component bị tháo.",
    "options": [
      "Trong hàm cleanup trả từ effect",
      "Trong JSX text",
      "Trong key của danh sách",
      "Trong biến CSS"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 485,
    "chapter": "extra",
    "map": 3,
    "topic": "React",
    "question": "Danh sách có thể sắp xếp lại. Nên chọn key nào?",
    "explain": "Key ổn định giúp React theo dõi cùng mục qua những lần chèn, xóa hoặc đổi thứ tự.",
    "options": [
      "Chỉ số hiện tại luôn tốt nhất",
      "Một chuỗi ngẫu nhiên mỗi render",
      "ID ổn định của mỗi mục",
      "Cùng một key cho mọi mục"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 486,
    "chapter": "web",
    "map": 3,
    "topic": "Tổng quan Web",
    "question": "Trước khi đưa checkout lên cho khách, nên thử tình huống nào?",
    "explain": "Kiểm thử cần cả luồng thành công lẫn lỗi nghiệp vụ để xác nhận web phản hồi đúng.",
    "options": [
      "Chỉ tải được trang chủ",
      "Chỉ xem logo",
      "Đơn hợp lệ, giỏ trống và hết tồn kho",
      "Chỉ kiểm tra tên miền"
    ],
    "answer": "C",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  },
  {
    "id": 487,
    "chapter": "html",
    "map": 1,
    "topic": "HTML",
    "question": "Muốn đổi chữ trên tab mà giữ nguyên tiêu đề trong trang, sửa đâu?",
    "explain": "Title đặt tên tài liệu. H1 là tiêu đề nội dung người dùng thấy trên trang.",
    "options": [
      "title trong head",
      "h1 trong body",
      "alt của ảnh",
      "nav trong body"
    ],
    "answer": "A",
    "authored": true,
    "study": true,
    "level": "Vận dụng",
    "hint": "Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn."
  }
]);