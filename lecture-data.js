window.LECTURES={
  "web": {
    "title": "Tổng quan Web và TMĐT",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Phân biệt Internet với Web, lần theo một lượt mua hàng từ URL đến phản hồi và giải thích cách website nhớ giỏ giữa nhiều yêu cầu."
      },
      {
        "heading": "Nền tảng",
        "text": "Hình dung Internet là mạng đường, Web là dịch vụ giao nhận chạy trên đó. Trình duyệt đóng vai khách gửi yêu cầu, máy chủ trả hàng bằng phản hồi HTTP. HTML là cấu trúc, CSS là cách trình bày, JavaScript xử lý tương tác. Backend giữ quy tắc nghiệp vụ, database lưu dữ liệu."
      },
      {
        "heading": "Đường đi của URL",
        "text": "Trong /shop?q=ao#reviews, /shop là đường dẫn, q=ao là điều kiện tìm kiếm, #reviews dùng ở trình duyệt. Sau khi nhận HTML, trình duyệt đọc các tham chiếu và gửi thêm request cho tài nguyên. HTML trả 200 và ảnh trả 404 là hai kết quả độc lập."
      },
      {
        "heading": "Giỏ hàng và phiên",
        "text": "Cookie có thể mang mã phiên từ máy khách. Server dùng mã để tìm giỏ. Xóa cookie làm mất cầu nối dù bản ghi phiên còn tồn tại. localStorage lưu cục bộ và không tự đi cùng request. GET phù hợp để đọc bộ lọc; POST gửi dữ liệu xử lý, HTTPS bảo vệ dữ liệu khi truyền."
      },
      {
        "heading": "Triển khai và kiểm tra",
        "text": "Đi từ yêu cầu, thiết kế, xây dựng đến kiểm thử và vận hành. Thử checkout thành công, giỏ trống và hết hàng. Khi nút mua lỗi, mở Network để xem request có được gửi và phản hồi ra sao. Web tĩnh có thể có JavaScript; Web động tạo kết quả theo yêu cầu."
      }
    ]
  },
  "html": {
    "title": "HTML",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Đọc cấu trúc trang, dùng thẻ theo ý nghĩa và dự đoán giá trị nào được gửi khi nộp form."
      },
      {
        "heading": "Nền tảng",
        "text": "HTML giống bộ khung tài liệu. head chứa title của tab và metadata như charset, viewport. body chứa nội dung đọc được. h1 là tiêu đề trong nội dung nên đổi title không đồng nghĩa đổi h1."
      },
      {
        "heading": "Tổ chức nội dung",
        "text": "Dùng nav cho vùng điều hướng, main cho nội dung chính, article cho phần độc lập. CSS có thể làm article hiển thị inline, nhưng ngữ nghĩa của nó vẫn giữ. a dùng href chỉ đích, img dùng src chỉ nguồn và alt diễn đạt ảnh. Video dùng track cho phụ đề. Bảng dùng caption, th, td và phân biệt colspan với rowspan."
      },
      {
        "heading": "Theo dấu form",
        "text": "label for khớp id. name là tên dữ liệu gửi. Hai radio chung name thuộc cùng nhóm. Trường disabled thường bị bỏ qua. Form GET đưa dữ liệu vào query, POST thường gửi dữ liệu trong body. required giúp kiểm tra ở trình duyệt, server vẫn cần xác thực dữ liệu."
      },
      {
        "heading": "API và metadata",
        "text": "Robots đưa chỉ dẫn cho crawler, viewport ảnh hưởng khung nhìn, charset xác định giải mã ký tự. Canvas là bề mặt vẽ. Geolocation cần quyền. localStorage giữ qua nhiều lần mở, sessionStorage gắn với phiên tab."
      }
    ]
  },
  "css": {
    "title": "CSS",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Giải thích quy tắc nào thắng, tính kích thước hộp, chọn bố cục phù hợp và phân biệt các cách tạo hiệu ứng."
      },
      {
        "heading": "Nền tảng",
        "text": "Mỗi quy tắc chọn phần tử rồi áp thuộc tính. .card .price chọn hậu duệ, .card > .price đòi con trực tiếp. :hover là trạng thái, ::first-letter nhắm đến một phần văn bản. Cascade xét mức ưu tiên, độ đặc hiệu và thứ tự khi các tiêu chí trước ngang nhau."
      },
      {
        "heading": "Hộp và vị trí",
        "text": "Hộp đi từ content, padding, border đến margin. Với border-box 200px, tổng padding 20px và viền 4px, content còn 176px. Cha relative có thể tạo mốc cho con absolute. z-index đổi thứ tự chồng, overflow hidden của cha vẫn cắt vùng tràn. display none bỏ chỗ, visibility hidden giữ chỗ."
      },
      {
        "heading": "Bố cục thích ứng",
        "text": "Flexbox dùng trục chính và phụ. Khi flex-direction là column, justify-content căn theo trục dọc. Grid phối hợp hàng và cột. Media query thay đổi quy tắc theo viewport. Float hữu ích cho chữ chạy quanh ảnh; object-fit cover giữ tỉ lệ nhưng có thể cắt ảnh."
      },
      {
        "heading": "Chuyển động",
        "text": "Transform đổi hình học. Filter đổi hiệu ứng ảnh. Transition nội suy khi thuộc tính thay giá trị. Animation dùng keyframes nên có thể tự chạy khi trang mở, chẳng hạn nút nhấp nháy mà không đợi hover."
      }
    ]
  },
  "js": {
    "title": "JavaScript",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Lần vết biến, hàm và mảng, đọc giá trị từ DOM và suy luận thứ tự callback."
      },
      {
        "heading": "Nền tảng",
        "text": "let có thể gán lại. const giữ binding, object bên trong vẫn có thể sửa. === so cả kiểu lẫn giá trị. return đưa giá trị về nơi gọi. Hãy ghi giá trị sau từng lượt vòng lặp, ví dụ cộng i chẵn từ 1 đến 4 sẽ cộng 2 và 4 nên được 6."
      },
      {
        "heading": "Mảng và tham chiếu",
        "text": "push sửa mảng rồi trả độ dài. map tạo mảng kết quả. b=a trỏ cùng mảng. [...a] tạo mảng ngoài mới nhưng object bên trong vẫn có thể dùng chung. Sửa b[0].p vì vậy có thể đổi a[0].p."
      },
      {
        "heading": "DOM và biểu mẫu",
        "text": "querySelector trả phần tử đầu hoặc null. addEventListener gắn xử lý vào sự kiện. input.value thường là chuỗi, nên nhập 2 rồi cộng 1 có thể cho chuỗi 21. Đổi bằng Number và kiểm tra giá trị trước khi tính. preventDefault cho phép tự điều khiển việc submit."
      },
      {
        "heading": "Timer và request",
        "text": "Timer lên lịch callback. Đoạn đồng bộ đang chạy phải kết thúc rồi callback mới có thể được xử lý. Với request bất đồng bộ, hiển thị trạng thái đang tải, kiểm tra lỗi và cập nhật DOM sau khi có kết quả."
      }
    ]
  },
  "front": {
    "title": "Frontend nâng cao",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Dựng bố cục responsive với Bootstrap, xử lý tương tác bằng jQuery và tổ chức CSS bằng Sass."
      },
      {
        "heading": "Nền tảng",
        "text": "Bootstrap cho lưới và component, jQuery hỗ trợ chọn và thao tác DOM, Sass sinh CSS. Ba công cụ giải quyết ba bước khác nhau của giao diện."
      },
      {
        "heading": "Grid và component",
        "text": "Trong Bootstrap, container bao row và row chứa cột. col-12 col-md-6 đi từ toàn hàng đến nửa hàng ở md. Đọc cú pháp theo phiên bản, chẳng hạn Bootstrap 5 dùng data-bs-toggle cho plugin tương ứng."
      },
      {
        "heading": "jQuery và Ajax",
        "text": "Đọc selector trước khi gắn handler. Chaining như addClass rồi hide chạy được khi phương thức trả lại đối tượng jQuery. Phương thức đọc dữ liệu có thể trả kiểu khác. Ajax cập nhật một phần trang và cần tách trạng thái đang tải, thất bại, thành công."
      },
      {
        "heading": "Sass",
        "text": "Dùng biến cho giá trị chung, nesting vừa phải và mixin khi cần truyền tham số. @include gọi mixin. @extend dùng cơ chế chia sẻ selector, không truyền tham số như mixin. Kiểm tra CSS đầu ra và liên kết trên trang sau khi sửa SCSS."
      }
    ]
  },
  "mvc": {
    "title": "ASP NET Core MVC",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Lần theo request đến action, chọn thành phần hiển thị, xử lý form và tìm nguyên nhân lỗi dữ liệu."
      },
      {
        "heading": "Nền tảng",
        "text": "Controller nhận yêu cầu và điều phối. Model biểu diễn dữ liệu, View trình bày. Route quy ước /Products/Edit/7 xác định Products, Edit và id 7. Razor kết hợp C# với markup. Layout làm khung chung, partial view tái sử dụng một mảnh giao diện."
      },
      {
        "heading": "Biểu mẫu và CRUD",
        "text": "GET mở form. POST nhận dữ liệu và kiểm tra tính hợp lệ. Nếu sai, trả view với dữ liệu nhập và lỗi. Nếu đúng, lưu rồi chuyển hướng tới GET để tải lại trang không tự gửi lại POST."
      },
      {
        "heading": "Truy vấn và phân trang",
        "text": "Trong LINQ, xây bộ lọc rồi sắp xếp trước khi giới hạn và lấy kết quả. Nếu lấy một trang rồi mới lọc, kết quả có thể bỏ sót nhiều mục. View nhận dữ liệu đã chuẩn bị để hiển thị."
      },
      {
        "heading": "Cấu hình và migration",
        "text": "Template tạo cấu trúc dự án. DbContext nối với database qua cấu hình. Migration mô tả schema và phải được áp đúng nơi. Nếu đã chạy migration mà app báo thiếu cột, so connection string của app với database công cụ vừa cập nhật."
      }
    ]
  },
  "node": {
    "title": "Node JS",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Giải thích vai trò Node, V8, npm và Express, đọc luồng HTTP và cách I/O ảnh hưởng đến phản hồi."
      },
      {
        "heading": "Nền tảng",
        "text": "JavaScript là ngôn ngữ, V8 là engine, Node.js cung cấp môi trường chạy và API. npm quản lý gói và script. Express là framework tùy chọn."
      },
      {
        "heading": "Máy chủ HTTP",
        "text": "listen đặt cổng nhận kết nối. Handler đọc URL và method từ request, đặt statusCode và header trên response rồi end để hoàn tất. Ví dụ /orders không có thì chọn 404 trong response, server vẫn nghe cổng 8080 như cũ."
      },
      {
        "heading": "Bất đồng bộ",
        "text": "Trong lúc chờ đọc tệp bất đồng bộ, server có thể xử lý việc khác trước khi nhận callback. Vòng lặp JavaScript đồng bộ nặng chiếm luồng và có thể làm các request khác phải chờ. Phân biệt thời gian đợi I/O với thời gian thực thi JavaScript."
      }
    ]
  },
  "php": {
    "title": "PHP",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Hiểu chuỗi trình duyệt đến Apache và PHP, chạy bài lab bằng đúng cổng và xử lý dữ liệu form."
      },
      {
        "heading": "Nền tảng",
        "text": "XAMPP cung cấp môi trường phát triển với Apache và PHP. Tệp PHP đặt trong thư mục phục vụ như htdocs. Mở qua localhost để Apache chạy mã và trả HTML. Nếu cổng là 89 thì viết http://localhost:89/Portal. file:// chỉ mở tệp cục bộ."
      },
      {
        "heading": "Dữ liệu và cú pháp",
        "text": "Biến bắt đầu bằng $. Dấu chấm nối chuỗi và echo xuất nội dung. POST /order?page=2 kèm form quantity=3 cho page từ query trong $_GET và quantity từ dữ liệu form trong $_POST."
      },
      {
        "heading": "Từ form đến cơ sở dữ liệu",
        "text": "Kiểm tra dữ liệu tồn tại, đúng kiểu và phù hợp nghiệp vụ. quantity=abc cần báo lỗi trước khi ghi. Khi truy vấn MySQL, dùng tham số để tách cấu trúc truy vấn với giá trị nhập."
      }
    ]
  },
  "extra": {
    "title": "JavaScript nâng cao và React",
    "sections": [
      {
        "heading": "Mục tiêu",
        "text": "Hiểu xử lý dữ liệu bất đồng bộ và lần theo cách dữ liệu điều khiển giao diện React."
      },
      {
        "heading": "JavaScript nâng cao",
        "text": "map biến đổi, filter giữ phần tử đạt điều kiện, reduce gom kết quả. Prototype giải thích nơi JavaScript tìm phương thức khi đối tượng không có thuộc tính trực tiếp. Module import và export để nối các tệp."
      },
      {
        "heading": "Promise và Fetch",
        "text": "Promise biểu diễn tác vụ sẽ hoàn thành. Promise.all trả kết quả theo thứ tự đầu vào khi tất cả thành công. Fetch có thể trả Response cho HTTP 404 nên kiểm tra response.ok trước khi đọc dữ liệu. CORS chi phối quyền đọc phản hồi khác origin từ trình duyệt."
      },
      {
        "heading": "React và dữ liệu",
        "text": "JSX mô tả giao diện. Props truyền từ cha xuống, state được component quản lý. Setter cập nhật state. Controlled input đọc value từ state và cập nhật qua onChange. Danh sách đổi thứ tự cần key ổn định như ID."
      },
      {
        "heading": "Effect và tổ chức ứng dụng",
        "text": "Effect đồng bộ với hệ thống ngoài. Listener đăng ký trong effect cần cleanup khi phù hợp. Routing gắn màn hình với URL, Context chuyển giá trị qua cây, reducer tính trạng thái mới từ action. Redux dùng các khái niệm store, action và reducer để quản lý trạng thái chung."
      }
    ]
  }
};