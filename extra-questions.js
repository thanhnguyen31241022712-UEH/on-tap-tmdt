window.QUESTIONS.push(...[
  {
    "id": 161,
    "topic": "Tổng quan Web",
    "question": "Tìm sản phẩm",
    "options": [
      "GET với từ khóa trong query",
      "POST tạo đơn",
      "Cookie đổi tên miền",
      "CSS gửi trực tiếp đến database"
    ],
    "answer": "A",
    "explain": "GET phù hợp với thao tác đọc, và query giữ được điều kiện tìm kiếm trong URL.",
    "authored": true
  },
  {
    "id": 162,
    "topic": "Tổng quan Web",
    "question": "Lưu tùy chọn giao diện ngay trên máy",
    "options": [
      "Đường dẫn fragment",
      "localStorage",
      "Mã trạng thái 201",
      "CSS Grid"
    ],
    "answer": "B",
    "explain": "Giá trị trong localStorage không tự gửi theo HTTP.",
    "authored": true
  },
  {
    "id": 163,
    "topic": "HTML",
    "question": "Input có name nhưng bị disabled",
    "options": [
      "Gửi dưới tên id",
      "Chỉ gửi với GET",
      "Thường không gửi giá trị",
      "Luôn gửi giá trị rỗng"
    ],
    "answer": "C",
    "explain": "Điều khiển disabled không tham gia gửi form thông thường.",
    "authored": true
  },
  {
    "id": 164,
    "topic": "HTML",
    "question": "Ô bảng chiếm 3 hàng",
    "options": [
      "colspan=\"3\"",
      "rows=\"3\"",
      "span=\"3\"",
      "rowspan=\"3\""
    ],
    "answer": "D",
    "explain": "Rowspan kéo ô theo chiều dọc.",
    "authored": true
  },
  {
    "id": 165,
    "topic": "CSS",
    "question": "width 120px, padding 10px mỗi bên, border 2px mỗi bên, content-box",
    "options": [
      "144px",
      "120px",
      "132px",
      "140px"
    ],
    "answer": "A",
    "explain": "Cộng 120 + 20 + 4, chưa tính margin.",
    "authored": true
  },
  {
    "id": 166,
    "topic": "CSS",
    "question": "Flex theo cột, căn giữa theo chiều ngang",
    "options": [
      "flex-direction: row",
      "align-items: center",
      "justify-content: center",
      "display: none"
    ],
    "answer": "B",
    "explain": "Trục ngang là trục phụ khi hướng flex là column.",
    "authored": true
  },
  {
    "id": 167,
    "topic": "JavaScript",
    "question": "[1,2].map(x => x*3)",
    "options": [
      "6",
      "undefined",
      "[3,6]",
      "[1,2]"
    ],
    "answer": "C",
    "explain": "Map trả mảng mới với kết quả của callback ở mỗi phần tử.",
    "authored": true
  },
  {
    "id": 168,
    "topic": "JavaScript",
    "question": "Số 3 so sánh === với chuỗi \"3\"",
    "options": [
      "true",
      "undefined",
      "Báo lỗi",
      "false"
    ],
    "answer": "D",
    "explain": "So sánh nghiêm ngặt xét cả kiểu.",
    "authored": true
  },
  {
    "id": 169,
    "topic": "Frontend nâng cao",
    "question": "Cú pháp gọi mixin Sass",
    "options": [
      "@include",
      "@mixin",
      "@media",
      "@keyframes"
    ],
    "answer": "A",
    "explain": "Mixin được khai báo bằng @mixin và gọi bằng @include.",
    "authored": true
  },
  {
    "id": 170,
    "topic": "Frontend nâng cao",
    "question": "Chiều rộng nửa hàng từ md trong Bootstrap",
    "options": [
      "col-md-12",
      "col-12 col-md-6",
      "col-6 col-md-12",
      "container-fluid"
    ],
    "answer": "B",
    "explain": "6 trên 12 cột là nửa hàng từ md.",
    "authored": true
  },
  {
    "id": 171,
    "topic": "ASP.NET MVC",
    "question": "/Products/Details/3 theo route mặc định",
    "options": [
      "Model nhận id Details",
      "Controller tên Details",
      "Action Details nhận id 3",
      "View tự cập nhật schema"
    ],
    "answer": "C",
    "explain": "Các đoạn URL tương ứng controller, action và id.",
    "authored": true
  },
  {
    "id": 172,
    "topic": "ASP.NET MVC",
    "question": "Chia sẻ khung trang giữa nhiều Razor view",
    "options": [
      "Migration",
      "LINQ",
      "Route",
      "Layout"
    ],
    "answer": "D",
    "explain": "Layout chứa phần trình bày dùng chung.",
    "authored": true
  },
  {
    "id": 173,
    "topic": "Node.js",
    "question": "Cổng listen là 8080, mở localhost cổng nào?",
    "options": [
      "8080",
      "80",
      "3000 luôn đúng",
      "443 luôn đúng"
    ],
    "answer": "A",
    "explain": "Cổng trên URL phải trùng cổng máy chủ đang nghe.",
    "authored": true
  },
  {
    "id": 174,
    "topic": "Node.js",
    "question": "Callback CPU mất nhiều giây",
    "options": [
      "Cổng nghe đổi tự động",
      "Các callback JavaScript khác có thể phải đợi",
      "Mọi callback tự chạy đồng thời",
      "Node tự chuyển vòng lặp sang SQL"
    ],
    "answer": "B",
    "explain": "Luồng JavaScript còn bận thì chưa xử lý được callback khác.",
    "authored": true
  },
  {
    "id": 175,
    "topic": "PHP",
    "question": "Nối hai chuỗi trong PHP",
    "options": [
      "Dấu phẩy (,)",
      "Dấu hai chấm (:)",
      "Dấu chấm (.)",
      "Dấu cộng (+)"
    ],
    "answer": "C",
    "explain": "PHP dùng toán tử chấm để nối chuỗi.",
    "authored": true
  },
  {
    "id": 176,
    "topic": "PHP",
    "question": "Đọc tham số ?page=2",
    "options": [
      "$_POST",
      "CSS selector",
      "HTML head",
      "$_GET"
    ],
    "answer": "D",
    "explain": "Tham số truy vấn được đọc qua $_GET.",
    "authored": true
  },
  {
    "id": 177,
    "topic": "React",
    "question": "Đổi state trong function component",
    "options": [
      "Dùng hàm setter",
      "Gán trực tiếp vào props",
      "Sửa JSX tĩnh",
      "Đổi route bắt buộc"
    ],
    "answer": "A",
    "explain": "Setter yêu cầu React cập nhật state.",
    "authored": true
  },
  {
    "id": 178,
    "topic": "React",
    "question": "Chờ toàn bộ promise thành công",
    "options": [
      "setTimeout bất kỳ",
      "Promise.all",
      "Array.map một mình",
      "JSON.stringify"
    ],
    "answer": "B",
    "explain": "Promise.all hoàn tất khi mọi promise đầu vào hoàn tất thành công.",
    "authored": true
  },
  {
    "id": 179,
    "topic": "Node.js",
    "question": "Server listen(3000), request tới cổng 3001 xảy ra gì?",
    "options": [
      "Luôn trả 404 từ server này",
      "Tự đổi cấu hình",
      "Không đến server này",
      "Tự chuyển cổng"
    ],
    "answer": "C",
    "explain": "Kết nối TCP dùng cổng đích trên URL.",
    "authored": true
  },
  {
    "id": 180,
    "topic": "Node.js",
    "question": "Hai request cùng đến khi callback đầu chạy vòng lặp đồng bộ nặng. Request sau ra sao?",
    "options": [
      "Luôn chạy trước",
      "Tự sang luồng riêng",
      "Tự bị hủy",
      "Handler có thể phải chờ"
    ],
    "answer": "D",
    "explain": "Callback đồng bộ giữ luồng JavaScript cho tới khi trả quyền điều khiển.",
    "authored": true
  },
  {
    "id": 181,
    "topic": "Node.js",
    "question": "Đã đặt header nhưng cần kết thúc response. Dùng gì?",
    "options": [
      "res.end()",
      "server.listen()",
      "require()",
      "req.url"
    ],
    "answer": "A",
    "explain": "end báo đã gửi xong phản hồi.",
    "authored": true
  },
  {
    "id": 182,
    "topic": "Node.js",
    "question": "Server cần phân biệt /products và /orders từ đối tượng nào?",
    "options": [
      "CSS",
      "Request",
      "Response",
      "Package manifest"
    ],
    "answer": "B",
    "explain": "Đường dẫn là thông tin đầu vào trong request.",
    "authored": true
  },
  {
    "id": 183,
    "topic": "PHP",
    "question": "echo 'SP' . (2 + 3) cho gì?",
    "options": [
      "5SP",
      "Lỗi vì nối chuỗi",
      "SP5",
      "SP23"
    ],
    "answer": "C",
    "explain": "Ngoặc tính 2 + 3 trước, dấu chấm nối kết quả.",
    "authored": true
  },
  {
    "id": 184,
    "topic": "PHP",
    "question": "Form POST gửi name=quantity và URL có ?page=2. Đọc page ở đâu?",
    "options": [
      "$_POST",
      "Chỉ trong HTML",
      "Trong CSS",
      "$_GET"
    ],
    "answer": "D",
    "explain": "Query URL vẫn thuộc $_GET dù method là POST.",
    "authored": true
  },
  {
    "id": 185,
    "topic": "PHP",
    "question": "Đổi tệp PHP trong htdocs, sau đó mở bằng file://. Điều gì xảy ra?",
    "options": [
      "PHP không được Apache thực thi qua đường dẫn này",
      "PHP chạy trên JavaScript engine",
      "MySQL tự tạo HTML",
      "Trình duyệt tự đóng vai Apache"
    ],
    "answer": "A",
    "explain": "Cần gửi HTTP request đến máy chủ có cấu hình chạy PHP.",
    "authored": true
  },
  {
    "id": 186,
    "topic": "PHP",
    "question": "Giá trị quantity nhận từ form cần được kiểm tra ở đâu trước khi lưu?",
    "options": [
      "Chỉ trong alt",
      "Ở máy chủ",
      "Chỉ ở label",
      "Chỉ ở CSS"
    ],
    "answer": "B",
    "explain": "Máy chủ phải kiểm tra kiểu và miền giá trị vì yêu cầu không nhất thiết xuất phát từ form.",
    "authored": true
  },
  {
    "id": 187,
    "topic": "ASP.NET MVC",
    "question": "Model nhập liệu sai khi POST Edit. Cách giữ dữ liệu để người dùng sửa?",
    "options": [
      "Xóa model và chuyển trang",
      "Chạy migration",
      "Trả lại view kèm model và lỗi",
      "Lưu trước rồi kiểm tra"
    ],
    "answer": "C",
    "explain": "Trả lại biểu mẫu giữ dữ liệu đã nhập và thông báo validation.",
    "authored": true
  },
  {
    "id": 188,
    "topic": "ASP.NET MVC",
    "question": "Đổi lớp model và đã tạo migration, database vẫn thiếu cột. Kiểm tra gì?",
    "options": [
      "CSS có tải không",
      "View có layout không",
      "id có viết hoa không",
      "Migration đã áp vào đúng database chưa"
    ],
    "answer": "D",
    "explain": "Tạo file migration chưa làm thay đổi schema đích.",
    "authored": true
  },
  {
    "id": 189,
    "topic": "ASP.NET MVC",
    "question": "Chỉ muốn dùng chung đoạn hiển thị thẻ sản phẩm. Chọn thành phần nào?",
    "options": [
      "Partial view",
      "Migration",
      "Database provider",
      "Route constraint"
    ],
    "answer": "A",
    "explain": "Partial view phù hợp cho một phần giao diện tái sử dụng.",
    "authored": true
  },
  {
    "id": 190,
    "topic": "ASP.NET MVC",
    "question": "/Products/Edit/7 theo route mặc định. Đoạn nào là id?",
    "options": [
      "Toàn bộ URL",
      "7",
      "Products",
      "Edit"
    ],
    "answer": "B",
    "explain": "Route quy ước đọc ba đoạn controller, action và id.",
    "authored": true
  },
  {
    "id": 191,
    "topic": "HTML",
    "question": "Một input có id=x, value=9 và thiếu name. Khi submit thông thường, kết quả?",
    "options": [
      "Gửi value=9",
      "Gửi id=x",
      "Không gửi cặp x=9",
      "Gửi x=9"
    ],
    "answer": "C",
    "explain": "Tên trường khi submit lấy từ name.",
    "authored": true
  },
  {
    "id": 192,
    "topic": "HTML",
    "question": "Muốn bấm chữ Số lượng để focus input id=qty, đặt gì trên label?",
    "options": [
      "name=\"qty\"",
      "href=\"qty\"",
      "src=\"qty\"",
      "for=\"qty\""
    ],
    "answer": "D",
    "explain": "for gắn nhãn với id của điều khiển.",
    "authored": true
  },
  {
    "id": 193,
    "topic": "HTML",
    "question": "Muốn form tìm kiếm có URL để đánh dấu và mở lại, nên chọn?",
    "options": [
      "GET",
      "POST bắt buộc",
      "Canvas",
      "sessionStorage thay cho form"
    ],
    "answer": "A",
    "explain": "GET mã hóa dữ liệu form vào query.",
    "authored": true
  },
  {
    "id": 194,
    "topic": "CSS",
    "question": "Hộp border-box 240px có padding 15px và border 2px mỗi bên. Nội dung rộng bao nhiêu?",
    "options": [
      "274px",
      "206px",
      "240px",
      "210px"
    ],
    "answer": "B",
    "explain": "240 trừ 30 padding và 4 border.",
    "authored": true
  },
  {
    "id": 195,
    "topic": "CSS",
    "question": "Chỉ chọn nút vừa mang lớp btn vừa mang lớp sale cùng lúc?",
    "options": [
      ".btn > .sale",
      ".btn, .sale",
      ".btn.sale",
      ".btn .sale"
    ],
    "answer": "C",
    "explain": "Hai selector lớp liền nhau cùng áp dụng trên một phần tử.",
    "authored": true
  },
  {
    "id": 196,
    "topic": "JavaScript",
    "question": "let a=[1]; let b=a; b.push(2); a.length bằng bao nhiêu?",
    "options": [
      "1",
      "0",
      "undefined",
      "2"
    ],
    "answer": "D",
    "explain": "a và b cùng tham chiếu tới mảng bị thay đổi.",
    "authored": true
  },
  {
    "id": 197,
    "topic": "JavaScript",
    "question": "let n=0; for(let i=1;i<4;i++) n+=i; n bằng bao nhiêu?",
    "options": [
      "6",
      "10",
      "4",
      "3"
    ],
    "answer": "A",
    "explain": "Các lượt cộng 1, 2 và 3.",
    "authored": true
  },
  {
    "id": 198,
    "topic": "Tổng quan Web",
    "question": "Server tìm thấy tài nguyên nhưng người dùng không có quyền xem. Mã phù hợp?",
    "options": [
      "500",
      "403",
      "404 trong mọi tình huống",
      "201"
    ],
    "answer": "B",
    "explain": "403 nói máy chủ từ chối truy cập.",
    "authored": true
  },
  {
    "id": 199,
    "topic": "Frontend nâng cao",
    "question": "Trong SCSS có mixin nhưng trình duyệt không áp dụng. Kiểm tra nguồn CSS nào trước?",
    "options": [
      "Cổng cơ sở dữ liệu",
      "HTML title",
      "CSS đầu ra đã biên dịch và được liên kết",
      "Tệp ảnh"
    ],
    "answer": "C",
    "explain": "Trình duyệt đọc CSS đầu ra từ Sass.",
    "authored": true
  },
  {
    "id": 200,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Bức tranh tổng thể”?",
    "options": [
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "Một hộp gồm content, padding, border và margin",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet"
    ],
    "answer": "D",
    "explain": "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet. Khi người dùng mở trang, trình duyệt gửi yêu cầu HTTP tới máy chủ và nhận phản hồi. Phản hồi có thể là HTML, dữ liệu JSON hoặc tài nguyên khác.",
    "authored": true
  },
  {
    "id": 201,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Frontend, backend và dữ liệu”?",
    "options": [
      "Frontend là phần người dùng nhìn thấy và tương tác; HTML mô tả nội dung, CSS tạo kiểu và JavaScript xử lý hành vi",
      "Một hộp gồm content, padding, border và margin",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "A",
    "explain": "Frontend là phần người dùng nhìn thấy và tương tác; HTML mô tả nội dung, CSS tạo kiểu và JavaScript xử lý hành vi. Backend xử lý nghiệp vụ, kiểm tra dữ liệu và quyền, làm việc với cơ sở dữ liệu rồi trả kết quả. Ví dụ: bấm Mua hàng → gửi yêu cầu → kiểm tra giỏ hàng và tồn kho → trả kết quả.",
    "authored": true
  },
  {
    "id": 202,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Quy trình phát triển”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Bài giảng nêu các bước từ xác định nhu cầu và phân tích, thiết kế giao diện, lập trình, kiểm thử đến triển khai và bảo trì",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "B",
    "explain": "Bài giảng nêu các bước từ xác định nhu cầu và phân tích, thiết kế giao diện, lập trình, kiểm thử đến triển khai và bảo trì. Khi đọc câu tình huống, hãy xác định công việc thuộc bước nào; triển khai không thay thế kiểm thử hay bảo trì.",
    "authored": true
  },
  {
    "id": 203,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “GET và POST”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "GET thường dùng để lấy dữ liệu; dữ liệu của biểu mẫu GET xuất hiện trong chuỗi truy vấn của URL",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "C",
    "explain": "GET thường dùng để lấy dữ liệu; dữ liệu của biểu mẫu GET xuất hiện trong chuỗi truy vấn của URL. POST thường đưa dữ liệu trong phần thân yêu cầu. Cả hai đều cần HTTPS để bảo vệ dữ liệu khi truyền; POST tự nó không mã hóa dữ liệu.",
    "authored": true
  },
  {
    "id": 204,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Đọc một yêu cầu HTTP”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Với /products?category=books#review, /products là đường dẫn, category=books là chuỗi truy vấn, còn review là fragment do trình duyệt xử lý"
    ],
    "answer": "D",
    "explain": "Với /products?category=books#review, /products là đường dẫn, category=books là chuỗi truy vấn, còn review là fragment do trình duyệt xử lý. Khi mở trang, HTML có thể khiến trình duyệt gửi thêm các yêu cầu riêng cho ảnh, CSS và JavaScript.",
    "authored": true
  },
  {
    "id": 205,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Web tĩnh và web động”?",
    "options": [
      "Website tĩnh có thể có nút bấm và JavaScript",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Canvas cung cấp bề mặt để vẽ bằng mã"
    ],
    "answer": "A",
    "explain": "Website tĩnh có thể có nút bấm và JavaScript. Điểm phân biệt là máy chủ gửi tệp có sẵn hay tạo kết quả theo yêu cầu. Trang hiển thị tồn kho theo cơ sở dữ liệu là ví dụ nội dung động.",
    "authored": true
  },
  {
    "id": 206,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Ghi nhớ giỏ hàng”?",
    "options": [
      "Dùng Grid để tổ chức danh sách sản phẩm theo hàng và cột, Flexbox để căn nội dung trong từng thẻ",
      "Cookie là dữ liệu trình duyệt có thể gửi cùng yêu cầu phù hợp",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Canvas cung cấp bề mặt để vẽ bằng mã"
    ],
    "answer": "B",
    "explain": "Cookie là dữ liệu trình duyệt có thể gửi cùng yêu cầu phù hợp. Session thường lưu trạng thái phía máy chủ và dùng mã phiên để tìm lại. localStorage lưu trên trình duyệt theo origin và không tự gửi lên máy chủ.",
    "authored": true
  },
  {
    "id": 207,
    "topic": "Tổng quan Web",
    "question": "Mô tả nào phù hợp với “Tra nhanh mã phản hồi”?",
    "options": [
      "Dùng Grid để tổ chức danh sách sản phẩm theo hàng và cột, Flexbox để căn nội dung trong từng thẻ",
      "if/else chọn nhánh; for và while lặp khi điều kiện còn đúng",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
      "Canvas cung cấp bề mặt để vẽ bằng mã"
    ],
    "answer": "C",
    "explain": "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
    "authored": true
  },
  {
    "id": 208,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “HTML tạo cấu trúc”?",
    "options": [
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet",
      "Một hộp gồm content, padding, border và margin",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Một tài liệu HTML thường có doctype, thẻ html, head và body"
    ],
    "answer": "D",
    "explain": "Một tài liệu HTML thường có doctype, thẻ html, head và body. Head chứa thông tin như title và meta charset; body chứa nội dung hiển thị. Thẻ h1–h6 biểu diễn cấp tiêu đề; p là đoạn văn.",
    "authored": true
  },
  {
    "id": 209,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “Liên kết, ảnh và danh sách”?",
    "options": [
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "Một hộp gồm content, padding, border và margin",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "A",
    "explain": "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li. Bảng dùng table, tr, th và td; colspan gộp cột, rowspan gộp hàng.",
    "authored": true
  },
  {
    "id": 210,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “Form”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Form gom các điều khiển để gửi dữ liệu. action chỉ đích, method quy định phương thức; name là tên dùng khi gửi giá trị. label gắn nhãn cho điều khiển",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "B",
    "explain": "Form gom các điều khiển để gửi dữ liệu. action chỉ đích, method quy định phương thức; name là tên dùng khi gửi giá trị. label gắn nhãn cho điều khiển. Kiểm tra tại trình duyệt giúp trải nghiệm tốt hơn nhưng máy chủ vẫn cần kiểm tra dữ liệu.",
    "authored": true
  },
  {
    "id": 211,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “HTML có ngữ nghĩa”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "header, nav, main, section, article và footer diễn tả vai trò của nội dung, giúp cấu trúc dễ hiểu hơn",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "C",
    "explain": "header, nav, main, section, article và footer diễn tả vai trò của nội dung, giúp cấu trúc dễ hiểu hơn. Article phù hợp một nội dung có thể tồn tại độc lập; section nhóm nội dung theo chủ đề.",
    "authored": true
  },
  {
    "id": 212,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “Đọc biểu mẫu khi thi”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Ví dụ <input name=\"quantity\" value=\"2\" readonly> có thể gửi quantity=2"
    ],
    "answer": "D",
    "explain": "Ví dụ <input name=\"quantity\" value=\"2\" readonly> có thể gửi quantity=2. Trường disabled thông thường bị bỏ qua. Một input chỉ có id, thiếu name, cũng không tạo cặp tên và giá trị khi gửi biểu mẫu.",
    "authored": true
  },
  {
    "id": 213,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “Đường dẫn và liên kết trong trang”?",
    "options": [
      "href=\"#products\" đưa người đọc đến phần tử có id=\"products\". href chỉ đích của liên kết, src chỉ nguồn tài nguyên nhúng. alt mô tả nội dung ảnh có ý nghĩa và không thay thế src.",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "A",
    "explain": "href=\"#products\" đưa người đọc đến phần tử có id=\"products\". href chỉ đích của liên kết, src chỉ nguồn tài nguyên nhúng. alt mô tả nội dung ảnh có ý nghĩa và không thay thế src.",
    "authored": true
  },
  {
    "id": 214,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “Bảng và khả năng đọc”?",
    "options": [
      "Dùng Grid để tổ chức danh sách sản phẩm theo hàng và cột, Flexbox để căn nội dung trong từng thẻ",
      "Dùng caption để mô tả bảng, th cho tiêu đề và td cho dữ liệu",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "B",
    "explain": "Dùng caption để mô tả bảng, th cho tiêu đề và td cho dữ liệu. Khi một ô kéo ngang qua hai cột dùng colspan=\"2\". Khi kéo dọc qua hai hàng dùng rowspan=\"2\".",
    "authored": true
  },
  {
    "id": 215,
    "topic": "HTML",
    "question": "Mô tả nào phù hợp với “Các khả năng HTML5”?",
    "options": [
      "Dùng Grid để tổ chức danh sách sản phẩm theo hàng và cột, Flexbox để căn nội dung trong từng thẻ",
      "if/else chọn nhánh; for và while lặp khi điều kiện còn đúng",
      "Canvas cung cấp bề mặt để vẽ bằng mã",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "C",
    "explain": "Canvas cung cấp bề mặt để vẽ bằng mã. Geolocation yêu cầu quyền phù hợp. localStorage giữ dữ liệu qua các lần mở lại trong điều kiện thông thường, còn sessionStorage gắn với phiên của tab.",
    "authored": true
  },
  {
    "id": 216,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Selector và cascade”?",
    "options": [
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Selector xác định phần tử được áp dụng quy tắc"
    ],
    "answer": "D",
    "explain": "Selector xác định phần tử được áp dụng quy tắc. Khoảng trắng chọn phần tử hậu duệ; dấu > chọn con trực tiếp. Khi nhiều quy tắc cùng tác động, xét nguồn gốc, mức ưu tiên, specificity và thứ tự; không nên chỉ nhớ máy móc quy tắc cuối cùng.",
    "authored": true
  },
  {
    "id": 217,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Box model”?",
    "options": [
      "Một hộp gồm content, padding, border và margin",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "A",
    "explain": "Một hộp gồm content, padding, border và margin. Padding nằm trong viền, margin nằm ngoài viền. Với box-sizing: border-box, chiều rộng khai báo bao gồm content, padding và border.",
    "authored": true
  },
  {
    "id": 218,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Display và position”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "B",
    "explain": "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ. Relative dịch chuyển so với vị trí ban đầu; absolute định vị theo khối chứa phù hợp; fixed thường theo khung nhìn; sticky kết hợp vị trí bình thường với ngưỡng cuộn.",
    "authored": true
  },
  {
    "id": 219,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Flex và Grid”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Flexbox thuận tiện bố trí theo một trục chính; justify-content căn theo trục chính, align-items theo trục vuông góc",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "C",
    "explain": "Flexbox thuận tiện bố trí theo một trục chính; justify-content căn theo trục chính, align-items theo trục vuông góc. Grid phù hợp bố cục hai chiều theo hàng và cột. Media query giúp thay đổi trình bày theo điều kiện màn hình.",
    "authored": true
  },
  {
    "id": 220,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Tính kích thước hộp”?",
    "options": [
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Với width:200px, padding:10px hai bên và border:2px hai bên, content-box cho hộp ngoài 224px chưa tính margin"
    ],
    "answer": "D",
    "explain": "Với width:200px, padding:10px hai bên và border:2px hai bên, content-box cho hộp ngoài 224px chưa tính margin. Với border-box, hộp ngoài là 200px và phần nội dung còn 176px.",
    "authored": true
  },
  {
    "id": 221,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Đọc selector”?",
    "options": [
      " .product .price chọn giá ở bất kỳ cấp hậu duệ nào. .product > .price yêu cầu giá là con trực tiếp. .product.featured đòi hỏi hai lớp trên cùng một phần tử.",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "A",
    "explain": " .product .price chọn giá ở bất kỳ cấp hậu duệ nào. .product > .price yêu cầu giá là con trực tiếp. .product.featured đòi hỏi hai lớp trên cùng một phần tử.",
    "authored": true
  },
  {
    "id": 222,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Ẩn và hiệu ứng”?",
    "options": [
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "display:none bỏ chỗ trong bố cục. visibility:hidden giữ chỗ. opacity:0 làm trong suốt và phần tử vẫn có thể nhận tương tác. transform đổi hình học, filter đổi hiệu ứng hình ảnh, transition nội suy khi giá trị đổi.",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "B",
    "explain": "display:none bỏ chỗ trong bố cục. visibility:hidden giữ chỗ. opacity:0 làm trong suốt và phần tử vẫn có thể nhận tương tác. transform đổi hình học, filter đổi hiệu ứng hình ảnh, transition nội suy khi giá trị đổi.",
    "authored": true
  },
  {
    "id": 223,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Hai trục Flexbox”?",
    "options": [
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "if/else chọn nhánh; for và while lặp khi điều kiện còn đúng",
      "Khi flex-direction:column, trục chính chạy dọc",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "C",
    "explain": "Khi flex-direction:column, trục chính chạy dọc. Khi đó justify-content điều chỉnh phân bố dọc, align-items căn theo bề ngang. Xác định hướng trước khi tính căn chỉnh.",
    "authored": true
  },
  {
    "id": 224,
    "topic": "CSS",
    "question": "Mô tả nào phù hợp với “Thiết kế responsive”?",
    "options": [
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "if/else chọn nhánh; for và while lặp khi điều kiện còn đúng",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint.",
      "Dùng Grid để tổ chức danh sách sản phẩm theo hàng và cột, Flexbox để căn nội dung trong từng thẻ"
    ],
    "answer": "D",
    "explain": "Dùng Grid để tổ chức danh sách sản phẩm theo hàng và cột, Flexbox để căn nội dung trong từng thẻ. Media query có thể đổi số cột khi màn hình hẹp. rem dựa trên cỡ chữ gốc.",
    "authored": true
  },
  {
    "id": 225,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “Biến và kiểu dữ liệu”?",
    "options": [
      "JavaScript có các kiểu nguyên thủy như string, number, boolean, null, undefined, bigint và symbol, cùng object. let và const có phạm vi khối; const không cho gán lại binding, nhưng không tự đóng băng nội dung object.",
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ"
    ],
    "answer": "A",
    "explain": "JavaScript có các kiểu nguyên thủy như string, number, boolean, null, undefined, bigint và symbol, cùng object. let và const có phạm vi khối; const không cho gán lại binding, nhưng không tự đóng băng nội dung object.",
    "authored": true
  },
  {
    "id": 226,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “Điều kiện, vòng lặp, hàm”?",
    "options": [
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint.",
      "if/else chọn nhánh; for và while lặp khi điều kiện còn đúng",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ"
    ],
    "answer": "B",
    "explain": "if/else chọn nhánh; for và while lặp khi điều kiện còn đúng. Hàm có thể nhận tham số và trả kết quả bằng return; nếu không trả rõ giá trị thì kết quả là undefined.",
    "authored": true
  },
  {
    "id": 227,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “Mảng và object”?",
    "options": [
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint.",
      "View hiển thị thuộc tính từ model đã truyền",
      "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ"
    ],
    "answer": "C",
    "explain": "Mảng là tập hợp có thứ tự; object tổ chức thuộc tính theo khóa. push thêm phần tử vào cuối và trả độ dài mới; map tạo mảng mới từ kết quả callback; forEach thực hiện callback cho từng phần tử.",
    "authored": true
  },
  {
    "id": 228,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “DOM và sự kiện”?",
    "options": [
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint.",
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "D",
    "explain": "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
    "authored": true
  },
  {
    "id": 229,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “So sánh và ép kiểu”?",
    "options": [
      "2 == \"2\" có thể đúng do ép kiểu. 2 === \"2\" sai vì khác kiểu",
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST"
    ],
    "answer": "A",
    "explain": "2 == \"2\" có thể đúng do ép kiểu. 2 === \"2\" sai vì khác kiểu. Khi đọc biểu thức có dấu cộng với chuỗi, xem phép cộng nào biến giá trị thành chuỗi trước.",
    "authored": true
  },
  {
    "id": 230,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “Theo dõi vòng lặp”?",
    "options": [
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
      "Trong for (let i=0; i<3; i++), thân chạy với i bằng 0, 1, 2",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST"
    ],
    "answer": "B",
    "explain": "Trong for (let i=0; i<3; i++), thân chạy với i bằng 0, 1, 2. Hãy lập bảng giá trị qua từng lượt thay vì lấy số ở điều kiện làm giá trị cuối cùng được xử lý.",
    "authored": true
  },
  {
    "id": 231,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “Bẫy tham chiếu”?",
    "options": [
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "Nếu b = a và a là mảng, cả hai cùng trỏ đến một mảng. b.push(4) làm a quan sát thấy phần tử mới",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST"
    ],
    "answer": "C",
    "explain": "Nếu b = a và a là mảng, cả hai cùng trỏ đến một mảng. b.push(4) làm a quan sát thấy phần tử mới. Dùng [...a] để sao chép mảng ở cấp ngoài.",
    "authored": true
  },
  {
    "id": 232,
    "topic": "JavaScript",
    "question": "Mô tả nào phù hợp với “Đọc DOM và dữ liệu nhập”?",
    "options": [
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "Selector xác định phần tử được áp dụng quy tắc",
      "input.value là giá trị nhập hiện tại và thường là chuỗi"
    ],
    "answer": "D",
    "explain": "input.value là giá trị nhập hiện tại và thường là chuỗi. Nếu cần tính toán, chuyển kiểu và kiểm tra kết quả. Trong submit, preventDefault() chặn hành vi mặc định khi bạn muốn tự xử lý dữ liệu.",
    "authored": true
  },
  {
    "id": 233,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “Bootstrap”?",
    "options": [
      "Bootstrap cung cấp hệ lưới và thành phần giao diện",
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ"
    ],
    "answer": "A",
    "explain": "Bootstrap cung cấp hệ lưới và thành phần giao diện. Hệ lưới thường chia một hàng thành 12 cột; breakpoint cho phép thay đổi cách chia theo kích thước màn hình. Phải chú ý phiên bản khi đọc tên lớp và ngưỡng breakpoint.",
    "authored": true
  },
  {
    "id": 234,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “jQuery”?",
    "options": [
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
      "jQuery là thư viện JavaScript hỗ trợ chọn phần tử, thao tác DOM, xử lý sự kiện, hiệu ứng và Ajax",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ"
    ],
    "answer": "B",
    "explain": "jQuery là thư viện JavaScript hỗ trợ chọn phần tử, thao tác DOM, xử lý sự kiện, hiệu ứng và Ajax. Selector jQuery thường dựa trên cú pháp CSS. Chọn đúng phần tử trước khi gọi phương thức.",
    "authored": true
  },
  {
    "id": 235,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “Sass và SCSS”?",
    "options": [
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
      "View hiển thị thuộc tính từ model đã truyền",
      "Sass là bộ tiền xử lý sinh ra CSS; SCSS là một cú pháp của Sass",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ"
    ],
    "answer": "C",
    "explain": "Sass là bộ tiền xử lý sinh ra CSS; SCSS là một cú pháp của Sass. Biến giúp tái sử dụng giá trị; nesting nhóm quy tắc; mixin cho phép tái sử dụng khối quy tắc. Trình duyệt nhận CSS đầu ra.",
    "authored": true
  },
  {
    "id": 236,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “Bootstrap nhìn từ lưới 12 cột”?",
    "options": [
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint."
    ],
    "answer": "D",
    "explain": "Trong Bootstrap 5, col-12 col-md-6 cho phần tử rộng cả hàng ở kích thước nhỏ và nửa hàng từ md trở lên. container-fluid chiếm chiều rộng vùng chứa, còn container thường có giới hạn theo breakpoint.",
    "authored": true
  },
  {
    "id": 237,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “Chọn đúng phần tử bằng jQuery”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "View hiển thị thuộc tính từ model đã truyền",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST"
    ],
    "answer": "A",
    "explain": "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật. Đọc khoảng trắng và dấu chấm trước khi đọc chuỗi phương thức.",
    "authored": true
  },
  {
    "id": 238,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “Ajax và hiệu ứng”?",
    "options": [
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
      "Ajax lấy dữ liệu để cập nhật một phần trang",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST"
    ],
    "answer": "B",
    "explain": "Ajax lấy dữ liệu để cập nhật một phần trang. Khi tải danh sách sản phẩm, cần phân biệt ba trạng thái đang tải, có kết quả và lỗi. Giá trị thời gian dạng số trong nhiều hiệu ứng jQuery dùng mili giây.",
    "authored": true
  },
  {
    "id": 239,
    "topic": "Frontend nâng cao",
    "question": "Mô tả nào phù hợp với “Sass theo luồng biên dịch”?",
    "options": [
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ.",
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "Tệp SCSS chứa biến và mixin, sau đó được biên dịch thành CSS. @mixin định nghĩa khối có thể dùng lại, @include gọi khối ấy",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST"
    ],
    "answer": "C",
    "explain": "Tệp SCSS chứa biến và mixin, sau đó được biên dịch thành CSS. @mixin định nghĩa khối có thể dùng lại, @include gọi khối ấy. Hạn chế lồng quá sâu vì selector đầu ra sẽ khó đọc.",
    "authored": true
  },
  {
    "id": 240,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “Mô hình MVC”?",
    "options": [
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "Model biểu diễn dữ liệu và quy tắc nghiệp vụ; View trình bày giao diện; Controller nhận yêu cầu và điều phối xử lý"
    ],
    "answer": "D",
    "explain": "Model biểu diễn dữ liệu và quy tắc nghiệp vụ; View trình bày giao diện; Controller nhận yêu cầu và điều phối xử lý. Trong một luồng thông thường, route đưa yêu cầu đến action, action làm việc với model và trả view hoặc kết quả khác.",
    "authored": true
  },
  {
    "id": 241,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “Razor và dữ liệu”?",
    "options": [
      "Razor kết hợp cú pháp C# với markup để tạo nội dung view",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "A",
    "explain": "Razor kết hợp cú pháp C# với markup để tạo nội dung view. Layout giúp dùng chung bố cục; model được truyền đến view để trình bày dữ liệu. Tránh nhầm View là nơi lưu dữ liệu hay Controller là cơ sở dữ liệu.",
    "authored": true
  },
  {
    "id": 242,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “EF, CRUD và validation”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "Entity Framework hỗ trợ làm việc với dữ liệu qua đối tượng",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "B",
    "explain": "Entity Framework hỗ trợ làm việc với dữ liệu qua đối tượng. CRUD gồm tạo, đọc, cập nhật và xóa. Migration mô tả thay đổi schema, nhưng cần được áp dụng vào đúng cơ sở dữ liệu. Kiểm tra dữ liệu đầu vào và quyền truy cập ở máy chủ.",
    "authored": true
  },
  {
    "id": 243,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “Đọc đường dẫn MVC”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Với cách định tuyến quy ước controller/action/id, /Products/Details/3 có thể gọi action Details trong ProductsController và truyền id=3",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "C",
    "explain": "Với cách định tuyến quy ước controller/action/id, /Products/Details/3 có thể gọi action Details trong ProductsController và truyền id=3. Kết quả cụ thể phụ thuộc cấu hình route của ứng dụng.",
    "authored": true
  },
  {
    "id": 244,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “Model và View”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "View hiển thị thuộc tính từ model đã truyền"
    ],
    "answer": "D",
    "explain": "View hiển thị thuộc tính từ model đã truyền. Layout giữ khung dùng chung. Khi chỉ cần tái sử dụng một phần giao diện, xem xét partial view. Controller quyết định kết quả trả về sau khi xử lý.",
    "authored": true
  },
  {
    "id": 245,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “Tìm kiếm và truy vấn”?",
    "options": [
      "LINQ biểu diễn thao tác lọc, sắp xếp và chọn dữ liệu",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "A",
    "explain": "LINQ biểu diễn thao tác lọc, sắp xếp và chọn dữ liệu. Với danh sách sản phẩm, có thể xây truy vấn theo từ khóa rồi lấy kết quả để hiển thị. Migration ghi nhận thay đổi cấu trúc và phải được áp dụng vào đúng database.",
    "authored": true
  },
  {
    "id": 246,
    "topic": "ASP.NET MVC",
    "question": "Mô tả nào phù hợp với “Xử lý chỉnh sửa”?",
    "options": [
      "Một tài liệu HTML thường có doctype, thẻ html, head và body",
      "GET thường mở biểu mẫu",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "200 là thành công, 201 là đã tạo tài nguyên, 400 là yêu cầu không hợp lệ, 401 liên quan xác thực, 403 là từ chối truy cập, 404 là không tìm thấy, 500 là lỗi nội bộ máy chủ."
    ],
    "answer": "B",
    "explain": "GET thường mở biểu mẫu. POST tiếp nhận dữ liệu đã sửa. Nếu dữ liệu không hợp lệ, hiển thị lại biểu mẫu cùng lỗi. Nếu hợp lệ, lưu thay đổi và có thể chuyển hướng về danh sách.",
    "authored": true
  },
  {
    "id": 247,
    "topic": "Node.js",
    "question": "Mô tả nào phù hợp với “Node.js là gì”?",
    "options": [
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express",
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet"
    ],
    "answer": "C",
    "explain": "Node.js là môi trường chạy JavaScript sử dụng V8; nó không phải một ngôn ngữ mới hay bản thân framework Express. Node có thể xử lý yêu cầu HTTP ở phía máy chủ.",
    "authored": true
  },
  {
    "id": 248,
    "topic": "Node.js",
    "question": "Mô tả nào phù hợp với “Event loop và HTTP”?",
    "options": [
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
      "Callback dài chiếm luồng JavaScript có thể trì hoãn các công việc khác"
    ],
    "answer": "D",
    "explain": "Callback dài chiếm luồng JavaScript có thể trì hoãn các công việc khác. Trong ví dụ HTTP cơ bản, máy chủ nhận request, tạo response và listen trên một cổng; địa chỉ truy cập cần khớp cổng đó.",
    "authored": true
  },
  {
    "id": 249,
    "topic": "Node.js",
    "question": "Mô tả nào phù hợp với “Luồng phục vụ HTTP”?",
    "options": [
      "Máy chủ nghe trên một cổng",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật"
    ],
    "answer": "A",
    "explain": "Máy chủ nghe trên một cổng. Khi yêu cầu đến, hàm xử lý đọc yêu cầu, đặt trạng thái và header nếu cần, rồi kết thúc phản hồi. Địa chỉ trình duyệt phải dùng đúng cổng mà máy chủ đang nghe.",
    "authored": true
  },
  {
    "id": 250,
    "topic": "Node.js",
    "question": "Mô tả nào phù hợp với “Phân biệt môi trường và công cụ”?",
    "options": [
      "LINQ biểu diễn thao tác lọc, sắp xếp và chọn dữ liệu",
      "JavaScript là ngôn ngữ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit.",
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật"
    ],
    "answer": "B",
    "explain": "JavaScript là ngôn ngữ. Node.js là môi trường chạy. Express là một framework có thể dùng với Node. npm là công cụ quản lý gói và script dự án.",
    "authored": true
  },
  {
    "id": 251,
    "topic": "Node.js",
    "question": "Mô tả nào phù hợp với “Bất đồng bộ trong thực tế”?",
    "options": [
      "LINQ biểu diễn thao tác lọc, sắp xếp và chọn dữ liệu",
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Chờ đọc tệp và thực hiện một vòng lặp nặng là hai tình huống khác nhau",
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật"
    ],
    "answer": "C",
    "explain": "Chờ đọc tệp và thực hiện một vòng lặp nặng là hai tình huống khác nhau. Vòng lặp CPU chạy lâu trên luồng JavaScript có thể làm chậm phản hồi khác dù máy chủ có hỗ trợ I/O bất đồng bộ.",
    "authored": true
  },
  {
    "id": 252,
    "topic": "PHP",
    "question": "Mô tả nào phù hợp với “PHP trong web”?",
    "options": [
      "Internet là hạ tầng kết nối các mạng máy tính; Web là một dịch vụ hoạt động trên Internet",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "PHP là ngôn ngữ kịch bản thường được thực thi phía máy chủ"
    ],
    "answer": "D",
    "explain": "PHP là ngôn ngữ kịch bản thường được thực thi phía máy chủ. Máy chủ xử lý mã PHP và gửi kết quả, chẳng hạn HTML, cho trình duyệt. XAMPP là gói môi trường phát triển thường dùng trong ví dụ bài giảng.",
    "authored": true
  },
  {
    "id": 253,
    "topic": "PHP",
    "question": "Mô tả nào phù hợp với “Dữ liệu đầu vào”?",
    "options": [
      "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST",
      "Liên kết dùng a với href chỉ đích; ảnh dùng img với src chỉ nguồn và alt cung cấp văn bản thay thế. ul là danh sách không thứ tự, ol có thứ tự, mỗi mục là li",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "A",
    "explain": "Trong PHP, $_GET thường phản ánh tham số truy vấn; $_POST thường chứa dữ liệu gửi theo POST. Dấu chấm dùng để nối chuỗi. Mọi dữ liệu từ người dùng đều cần kiểm tra, và truy vấn cơ sở dữ liệu nên dùng tham số.",
    "authored": true
  },
  {
    "id": 254,
    "topic": "PHP",
    "question": "Mô tả nào phù hợp với “Luồng XAMPP”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "Trong ví dụ cài đặt mặc định, Apache phục vụ tệp trong htdocs",
      "display:none loại hộp khỏi bố cục; visibility:hidden thường ẩn nhưng vẫn giữ chỗ",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "B",
    "explain": "Trong ví dụ cài đặt mặc định, Apache phục vụ tệp trong htdocs. Khi mở tệp PHP qua localhost, Apache và môi trường PHP xử lý tệp rồi trả kết quả. Mở bằng đường dẫn file không thực thi PHP phía máy chủ.",
    "authored": true
  },
  {
    "id": 255,
    "topic": "PHP",
    "question": "Mô tả nào phù hợp với “LAMP và vai trò thành phần”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "LINQ biểu diễn thao tác lọc, sắp xếp và chọn dữ liệu",
      "Linux là hệ điều hành, Apache là máy chủ web, MySQL là hệ quản trị dữ liệu và PHP xử lý mã ứng dụng",
      "DOM biểu diễn tài liệu thành cây đối tượng. querySelector lấy phần tử đầu tiên phù hợp; querySelectorAll trả danh sách các phần tử phù hợp. addEventListener đăng ký xử lý sự kiện, ví dụ click hoặc submit."
    ],
    "answer": "C",
    "explain": "Linux là hệ điều hành, Apache là máy chủ web, MySQL là hệ quản trị dữ liệu và PHP xử lý mã ứng dụng. Trình duyệt thường nhận kết quả HTML do máy chủ tạo ra.",
    "authored": true
  },
  {
    "id": 256,
    "topic": "PHP",
    "question": "Mô tả nào phù hợp với “Đọc cú pháp nhanh”?",
    "options": [
      "$(\".product .price\") tìm giá bên trong sản phẩm. $(\".product.featured\") tìm sản phẩm nổi bật",
      "LINQ biểu diễn thao tác lọc, sắp xếp và chọn dữ liệu",
      "Callback dài chiếm luồng JavaScript có thể trì hoãn các công việc khác",
      "Biến PHP bắt đầu bằng $"
    ],
    "answer": "D",
    "explain": "Biến PHP bắt đầu bằng $. Dấu chấm nối chuỗi. $_GET truy cập tham số truy vấn và $_POST dùng với dữ liệu biểu mẫu POST phù hợp. Kiểm tra sự tồn tại và kiểu hợp lệ trước khi dùng giá trị.",
    "authored": true
  }
]);