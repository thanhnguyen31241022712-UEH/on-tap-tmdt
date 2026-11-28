window.QUESTIONS = [
  {
    "id": 1,
    "question": "Khẳng định nào phân biệt đúng Internet và Web?",
    "options": [
      "Email là một ngôn ngữ Web.",
      "Internet chỉ gồm các website.",
      "Internet và Web hoàn toàn đồng nghĩa.",
      "Web là một dịch vụ trên Internet."
    ],
    "answer": "D",
    "explain": "Internet là hạ tầng mạng; Web là một trong các dịch vụ trên đó. Tra mục 1, tr. 5.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 2,
    "question": "Công nghệ nào chủ yếu quy định cấu trúc và ngữ nghĩa tài liệu Web?",
    "options": [
      "Apache",
      "HTML",
      "CSS",
      "MySQL"
    ],
    "answer": "B",
    "explain": "HTML đánh dấu nội dung; CSS tạo kiểu, MySQL lưu dữ liệu, Apache là web server. Tra mục 1, tr. 5.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 3,
    "question": "Header nào dùng để server yêu cầu browser lưu cookie?",
    "options": [
      "Save-Session",
      "Cookie trong response là tên chuẩn duy nhất",
      "Set-Cookie",
      "Authorization-Only"
    ],
    "answer": "C",
    "explain": "Set-Cookie thuộc response; Cookie thường xuất hiện trong request gửi lại. Tra mục 3, tr. 7.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 4,
    "question": "Theo năm giai đoạn trong bài, việc nào đứng trước lập trình frontend và backend?",
    "options": [
      "Bỏ qua toàn bộ yêu cầu.",
      "Chỉ mua tên miền rồi kết thúc.",
      "Đưa lên production rồi mới xác định người dùng.",
      "Phân tích nhu cầu và thiết kế UI UX."
    ],
    "answer": "D",
    "explain": "Bài giảng bắt đầu từ nhu cầu, sau đó thiết kế rồi mới triển khai code. Tra mục 4, tr. 8.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 5,
    "question": "Thẻ nào chứa tiêu đề tài liệu thường xuất hiện trên tab browser?",
    "options": [
      "h1",
      "title",
      "caption",
      "footer"
    ],
    "answer": "B",
    "explain": "Title ở head khác h1 là tiêu đề trong nội dung trang. Tra mục 5, tr. 9.",
    "topic": "HTML"
  },
  {
    "id": 6,
    "question": "Dòng nào khai báo UTF-8 đúng trong HTML?",
    "options": [
      "<charset>UTF-8</charset>",
      "<body encoding=\"UTF-8\">",
      "<meta charset=\"UTF-8\">",
      "<html javascript=\"UTF-8\">"
    ],
    "answer": "C",
    "explain": "Charset là thuộc tính của meta để chỉ cách giải mã ký tự. Tra mục 5, tr. 9.",
    "topic": "HTML"
  },
  {
    "id": 7,
    "question": "Thuộc tính nào cung cấp văn bản thay thế của ảnh?",
    "options": [
      "alt",
      "target",
      "href",
      "method"
    ],
    "answer": "A",
    "explain": "Img dùng src cho nguồn và alt cho mô tả thay thế. Tra mục 6, tr. 10.",
    "topic": "HTML"
  },
  {
    "id": 8,
    "question": "Với <a href=\"#muc2\">, đích trong cùng trang thường được nhận diện bằng gì?",
    "options": [
      "class=\"#muc2\" bắt buộc",
      "name=\"https://muc2\" bắt buộc",
      "src=\"muc2\" của body",
      "id=\"muc2\""
    ],
    "answer": "D",
    "explain": "Fragment liên kết tới vị trí có ID tương ứng. Tra mục 6, tr. 10.",
    "topic": "HTML"
  },
  {
    "id": 9,
    "question": "Cặp nào đúng về liên kết?",
    "options": [
      "src là thuộc tính bắt buộc của mọi a.",
      "href là đích; target=\"_blank\" yêu cầu ngữ cảnh mới.",
      "href chỉ nhận URL tuyệt đối.",
      "target=\"_self\" luôn tạo tab mới."
    ],
    "answer": "B",
    "explain": "Href có thể nhận URL tương đối, tuyệt đối hoặc fragment. Tra mục 6, tr. 10.",
    "topic": "HTML"
  },
  {
    "id": 10,
    "question": "Muốn gộp một ô ngang qua ba cột, dùng gì?",
    "options": [
      "colspan=\"3\"",
      "rowspan=\"3\"",
      "merge=\"3\"",
      "columns=\"3\" trên tr"
    ],
    "answer": "A",
    "explain": "Colspan gộp theo cột; rowspan kéo qua các hàng. Tra mục 7, tr. 11.",
    "topic": "HTML"
  },
  {
    "id": 11,
    "question": "Cặp thẻ nào dùng tạo danh sách có thứ tự?",
    "options": [
      "table và li",
      "ul và td",
      "ol và li",
      "nav và tr"
    ],
    "answer": "C",
    "explain": "Ol là ordered list; từng mục là li. Tra mục 7, tr. 11.",
    "topic": "HTML"
  },
  {
    "id": 12,
    "question": "Thẻ nào phù hợp một bài viết có thể tồn tại tương đối độc lập?",
    "options": [
      "input",
      "br",
      "article",
      "head"
    ],
    "answer": "C",
    "explain": "Article biểu đạt nội dung độc lập; section là phần có chủ đề. Tra mục 7, tr. 11.",
    "topic": "HTML"
  },
  {
    "id": 13,
    "question": "Selector nào chỉ chọn p là con trực tiếp của div?",
    "options": [
      "div + p",
      "div, p",
      "div p",
      "div > p"
    ],
    "answer": "D",
    "explain": "Dấu > là quan hệ con trực tiếp; khoảng trắng chọn mọi hậu duệ phù hợp. Tra mục 10, tr. 14.",
    "topic": "CSS"
  },
  {
    "id": 14,
    "question": "Đơn vị rem thường liên quan tới gì?",
    "options": [
      "Font-size của phần tử liền trước.",
      "Số cột Bootstrap.",
      "Chiều rộng màn hình vật lý.",
      "Font-size của phần tử gốc html."
    ],
    "answer": "D",
    "explain": "Rem tham chiếu root font-size, không phải trực tiếp font-size cha như cách hiểu phổ biến của em. Tra mục 11, tr. 15.",
    "topic": "CSS"
  },
  {
    "id": 15,
    "question": "Cách ẩn nào bỏ cả phần tử khỏi không gian bố cục?",
    "options": [
      "visibility:hidden",
      "opacity:0",
      "color:transparent",
      "display:none"
    ],
    "answer": "D",
    "explain": "Display none loại hộp khỏi layout; hai cách còn lại thường giữ chỗ. Tra mục 11, tr. 15.",
    "topic": "CSS"
  },
  {
    "id": 16,
    "question": "Kiểu display nào thường cho hộp nằm cùng dòng và nhận width/height như hộp khối?",
    "options": [
      "none",
      "contents bắt buộc",
      "inline đối với span thường",
      "inline-block"
    ],
    "answer": "D",
    "explain": "Inline-block kết hợp cách tham gia dòng với hộp có kích thước. Tra mục 12, tr. 16.",
    "topic": "CSS"
  },
  {
    "id": 17,
    "question": "transition:color 0.5s ease-out 1s có delay là bao nhiêu?",
    "options": [
      "Không có delay",
      "1 mili giây",
      "0.5 giây",
      "1 giây"
    ],
    "answer": "D",
    "explain": "Giá trị thời gian đầu là duration; giá trị sau là delay. Tra mục 14, tr. 18.",
    "topic": "CSS"
  },
  {
    "id": 18,
    "question": "Thuộc tính nào làm ảnh bị mờ 5px?",
    "options": [
      "transform:blur(5px)",
      "filter:blur(5px)",
      "transition:blur(5px)",
      "opacity:blur(5px)"
    ],
    "answer": "B",
    "explain": "Blur là hàm filter; transform phục vụ biến đổi hình học. Tra mục 14, tr. 18.",
    "topic": "CSS"
  },
  {
    "id": 19,
    "question": "Bootstrap 5 dùng ngưỡng md từ bao nhiêu CSS px?",
    "options": [
      "992",
      "768",
      "576",
      "1400"
    ],
    "answer": "B",
    "explain": "Bảng Bootstrap 5: sm 576, md 768, lg 992, xl 1200, xxl 1400. Tra mục 17, tr. 21.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 20,
    "question": "Class nào biểu diễn nửa hàng từ mọi cỡ trong Bootstrap 5?",
    "options": [
      "col-md-12",
      "col-xs-6",
      "col-6",
      "row-6"
    ],
    "answer": "C",
    "explain": "Col-6 có 6/12 và không có tiền tố xs trong Bootstrap 5. Tra mục 17, tr. 21.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 21,
    "question": "Container-fluid của Bootstrap thường có đặc điểm gì?",
    "options": [
      "Chiều rộng 100% theo khối chứa.",
      "Luôn rộng chính xác 540px.",
      "Chỉ hoạt động khi có jQuery.",
      "Không chứa được row."
    ],
    "answer": "A",
    "explain": "Container-fluid là vùng rộng toàn phần; container dùng max-width theo breakpoint. Tra mục 17, tr. 21.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 22,
    "question": "for(let i=0;i<3;i++) thực hiện thân vòng lặp mấy lần?",
    "options": [
      "2",
      "3",
      "0",
      "4"
    ],
    "answer": "B",
    "explain": "i nhận 0,1,2; khi i=3 điều kiện sai. Tra mục 20, tr. 24.",
    "topic": "JavaScript"
  },
  {
    "id": 23,
    "question": "Hàm không return giá trị một cách rõ ràng trả gì?",
    "options": [
      "null bắt buộc",
      "0 mặc định",
      "false bắt buộc",
      "undefined"
    ],
    "answer": "D",
    "explain": "Hàm JS không có giá trị return trả undefined. Tra mục 20, tr. 24.",
    "topic": "JavaScript"
  },
  {
    "id": 24,
    "question": "a.push(9) thường trả về gì?",
    "options": [
      "Luôn undefined.",
      "Bản sao sâu của mảng.",
      "Độ dài mới của mảng.",
      "Phần tử đầu tiên."
    ],
    "answer": "C",
    "explain": "Push sửa mảng và trả length sau khi thêm. Tra mục 21, tr. 25.",
    "topic": "JavaScript"
  },
  {
    "id": 25,
    "question": "document.querySelectorAll(\".item\") trả gì?",
    "options": [
      "Một database table.",
      "Chỉ một phần tử đầu.",
      "Luôn một chuỗi HTML.",
      "NodeList các phần tử khớp."
    ],
    "answer": "D",
    "explain": "QuerySelectorAll trả danh sách tĩnh; querySelector chỉ trả phần tử đầu hoặc null. Tra mục 22, tr. 26.",
    "topic": "JavaScript"
  },
  {
    "id": 26,
    "question": "Đọc giá trị người dùng nhập trong input nên dùng thuộc tính nào?",
    "options": [
      "alt",
      "value",
      "innerHTML luôn là giá trị nhập",
      "href"
    ],
    "answer": "B",
    "explain": "Input là control; giá trị hiện tại đọc qua value. Tra mục 22, tr. 26.",
    "topic": "JavaScript"
  },
  {
    "id": 27,
    "question": "$(\"p.intro\") chọn gì?",
    "options": [
      "Phần tử có id p.intro.",
      "Chỉ p đầu tiên bất kể class.",
      "Mọi phần tử intro bên trong p.",
      "Các p có class intro."
    ],
    "answer": "D",
    "explain": "Selector kết hợp tag và class trên cùng phần tử. Tra mục 25, tr. 29.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 28,
    "question": "fadeToggle(3000) thể hiện thời lượng nào?",
    "options": [
      "3 phút",
      "3 giây",
      "3000 giây",
      "0.003 giây"
    ],
    "answer": "B",
    "explain": "Tham số số của hiệu ứng trong ví dụ tính bằng mili giây. Tra mục 26, tr. 30.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 29,
    "question": "$.getJSON thường dùng method nào?",
    "options": [
      "GET",
      "DELETE",
      "Không tạo request",
      "POST bắt buộc"
    ],
    "answer": "A",
    "explain": "GetJSON là cách lấy JSON bằng HTTP GET. Tra mục 26, tr. 30.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 30,
    "question": "Lệnh sass input.scss output.css làm gì?",
    "options": [
      "Chạy database MySQL.",
      "Biên dịch PHP thành SQL.",
      "Biên dịch SCSS thành CSS.",
      "Nạp React state."
    ],
    "answer": "C",
    "explain": "Browser dùng CSS đầu ra, Sass là bước tiền xử lý. Tra mục 27, tr. 31.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 31,
    "question": "Từ khóa nào đưa mixin Sass đã định nghĩa vào một rule?",
    "options": [
      "@include",
      "@HttpPost",
      "@import-state",
      "@model"
    ],
    "answer": "A",
    "explain": "Mixin được định nghĩa bằng @mixin và gọi bằng @include. Tra mục 27, tr. 31.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 32,
    "question": "Trong React, props thường được hiểu là gì?",
    "options": [
      "Tên khác của Apache.",
      "Database riêng tự tạo cho mỗi nút.",
      "Dữ liệu truyền vào component và được xem như chỉ đọc.",
      "Biến luôn phải sửa trực tiếp."
    ],
    "answer": "C",
    "explain": "Props là input component; state là bộ nhớ component quản lý. Tra mục 28, tr. 32.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 33,
    "question": "useState thường trả về cặp nào?",
    "options": [
      "Hai chuỗi HTML bắt buộc.",
      "Tên bảng và cổng database.",
      "Giá trị state và hàm cập nhật.",
      "Hai DOM element."
    ],
    "answer": "C",
    "explain": "Setter dùng để yêu cầu React cập nhật state và render phù hợp. Tra mục 28, tr. 32.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 34,
    "question": "Gỡ một component khỏi giao diện được gọi là gì?",
    "options": [
      "Parse JSON",
      "Mount",
      "Seed database",
      "Unmount"
    ],
    "answer": "D",
    "explain": "Mount là gắn, update là cập nhật, unmount là gỡ. Tra mục 28, tr. 32.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 35,
    "question": "Trong MVC, View chủ yếu làm gì?",
    "options": [
      "Thay thế toàn bộ routing.",
      "Là bản thân database vật lý.",
      "Tự cấp quyền cho mọi tài khoản.",
      "Trình bày dữ liệu thành giao diện."
    ],
    "answer": "D",
    "explain": "View phụ trách presentation; controller điều phối, model quản lý dữ liệu và quy tắc. Tra mục 29, tr. 33.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 36,
    "question": "Lệnh nào tạo project MVC mới theo ví dụ?",
    "options": [
      "dotnet ef database update",
      "npm start mvc",
      "dotnet new mvc -o MvcMovie",
      "php new css"
    ],
    "answer": "C",
    "explain": "New mvc chọn template dự án; -o chỉ thư mục đầu ra. Tra mục 31, tr. 35.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 37,
    "question": "Node.js thuộc nhóm nào?",
    "options": [
      "Một CSS framework.",
      "Môi trường chạy JavaScript.",
      "Hệ quản trị SQL.",
      "Một ngôn ngữ khác JavaScript."
    ],
    "answer": "B",
    "explain": "Node sử dụng V8 để chạy JS; Express mới là ví dụ framework web. Tra mục 34, tr. 38.",
    "topic": "Node.js"
  },
  {
    "id": 38,
    "question": "response.end() trong ví dụ HTTP server có vai trò gì?",
    "options": [
      "Nạp module http.",
      "Bắt đầu lắng nghe cổng.",
      "Kết thúc phản hồi.",
      "Khởi tạo MySQL."
    ],
    "answer": "C",
    "explain": "Listen bắt đầu nghe; end hoàn tất response sau khi ghi header/body. Tra mục 34, tr. 38.",
    "topic": "Node.js"
  },
  {
    "id": 39,
    "question": "Chạy server.listen(8080), địa chỉ thử local theo ví dụ là gì?",
    "options": [
      "file:///8080.php bắt buộc",
      "https://github.com:8080 luôn là server local",
      "http://localhost:3306",
      "http://localhost:8080"
    ],
    "answer": "D",
    "explain": "Cổng 8080 trong URL khớp số listen của server ví dụ. Tra mục 34, tr. 38.",
    "topic": "Node.js"
  },
  {
    "id": 40,
    "question": "Trong LAMP của bài, chữ A là gì?",
    "options": [
      "Ajax",
      "Apache",
      "ASP.NET",
      "Angular"
    ],
    "answer": "B",
    "explain": "LAMP trong bài là Linux, Apache, MySQL, PHP. Tra mục 35, tr. 39.",
    "topic": "PHP"
  },
  {
    "id": 41,
    "question": "Mã PHP trong website thường được thực thi ở đâu?",
    "options": [
      "Phía server.",
      "Chỉ trong card màn hình.",
      "Trong tệp CSS của client.",
      "Bắt buộc bên trong canvas browser."
    ],
    "answer": "A",
    "explain": "Server thực thi PHP rồi trả đầu ra như HTML cho browser. Tra mục 35, tr. 39.",
    "topic": "PHP"
  },
  {
    "id": 42,
    "question": "Thư mục document root XAMPP mặc định thường gặp trong slide là gì?",
    "options": [
      "node_modules",
      "Migrations",
      "htdocs",
      "Views/Shared"
    ],
    "answer": "C",
    "explain": "Slide đặt HelloWorld.php trong xampp/htdocs để Apache phục vụ. Tra mục 35, tr. 39.",
    "topic": "PHP"
  },
  {
    "id": 43,
    "question": "Toán tử nối chuỗi trong PHP ở ví dụ nền tảng là gì?",
    "options": [
      "Dấu nhân *",
      "Dấu chấm .",
      "Dấu cộng + luôn giống JS",
      "Dấu hai chấm :"
    ],
    "answer": "B",
    "explain": "PHP dùng . cho nối chuỗi; cần phân biệt với + của phép tính. Tra mục 36, tr. 40.",
    "topic": "PHP"
  },
  {
    "id": 44,
    "question": "$_GET thường lấy dữ liệu từ đâu?",
    "options": [
      "Mọi state React.",
      "Chỉ body JSON của POST.",
      "Query string của request.",
      "Mọi tệp ảnh trên máy."
    ],
    "answer": "C",
    "explain": "$_GET phản ánh tham số URL; $_POST dành dữ liệu form POST theo cách xử lý tương ứng. Tra mục 36, tr. 40.",
    "topic": "PHP"
  },
  {
    "id": 45,
    "question": "Kết quả trả về trực tiếp của forEach là gì?",
    "options": [
      "Luôn là true",
      "Mảng mới đã biến đổi",
      "undefined",
      "Phần tử đầu tiên thỏa điều kiện"
    ],
    "answer": "C",
    "explain": "ForEach thực hiện callback; muốn tạo mảng kết quả thường dùng map. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 46,
    "question": "Phương thức đặt trên Card.prototype thường có lợi ích nào?",
    "options": [
      "Mọi thuộc tính instance đều bị xóa.",
      "Card không thể dùng new nữa.",
      "Các instance có thể dùng chung phương thức.",
      "Mỗi instance bắt buộc có một bản sao hàm riêng."
    ],
    "answer": "C",
    "explain": "Instance tra cứu phương thức qua prototype thay vì phải tự chứa một hàm riêng. Tra mục 39, tr. 43.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 47,
    "question": "Từ khóa nào khai báo lớp con trong JavaScript?",
    "options": [
      "prototype-of",
      "extends",
      "implements-only",
      "inherits-from"
    ],
    "answer": "B",
    "explain": "Class Child extends Parent khai báo quan hệ kế thừa; super dùng cho cơ chế lớp cha. Tra mục 39, tr. 43.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 48,
    "question": "Để đưa một named binding ra ngoài ES module, dùng từ khóa nào?",
    "options": [
      "export",
      "public-only",
      "globalize",
      "include"
    ],
    "answer": "A",
    "explain": "Export công bố binding; import nhận binding ở module khác. Tra mục 40, tr. 44.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 49,
    "question": "Fetch mặc định dùng HTTP method nào nếu không đặt method?",
    "options": [
      "PUT",
      "POST",
      "GET",
      "OPTIONS cho mọi request"
    ],
    "answer": "C",
    "explain": "Fetch mặc định GET; OPTIONS có thể xuất hiện như preflight trong tình huống CORS riêng. Tra mục 41, tr. 45.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 50,
    "question": "Origin trong chính sách cùng nguồn gồm bộ nào?",
    "options": [
      "Chỉ tên miền, luôn bỏ qua giao thức.",
      "Scheme, host và port.",
      "Username, password và cookie.",
      "Tên file, class và id."
    ],
    "answer": "B",
    "explain": "Khác scheme hoặc port cũng có thể là khác origin dù host giống nhau. Tra mục 41, tr. 45.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 51,
    "question": "speechSynthesis.speak chủ yếu thực hiện việc gì?",
    "options": [
      "Ghi dữ liệu vào MySQL.",
      "Phát lời nói từ văn bản.",
      "Tìm tọa độ GPS.",
      "Nhận dạng giọng nói thành văn bản."
    ],
    "answer": "B",
    "explain": "Speech synthesis là text-to-speech, khác speech recognition. Tra mục 43, tr. 47.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 52,
    "question": "Trong Plotly.newPlot(id, data, layout, options), data thường là gì?",
    "options": [
      "Mảng các trace.",
      "Đối tượng navigator.geolocation.",
      "Chỉ một chuỗi API key.",
      "Đường dẫn CSS bắt buộc."
    ],
    "answer": "A",
    "explain": "Mỗi trace chứa dữ liệu như x, y, type, name; layout cấu hình bố cục. Tra mục 44, tr. 48.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 53,
    "question": "Class component React thông thường cần phương thức nào để mô tả UI?",
    "options": [
      "newPlot",
      "render",
      "response.end",
      "querySelectorAll"
    ],
    "answer": "B",
    "explain": "Render trả mô tả giao diện; các tên còn lại thuộc ngữ cảnh khác. Tra mục 45, tr. 49.",
    "topic": "React"
  },
  {
    "id": 54,
    "question": "Fragment trong JSX có tác dụng gì?",
    "options": [
      "Gom nhiều phần tử mà không thêm một thẻ DOM bao ngoài.",
      "Biến mọi props thành state.",
      "Bắt buộc reload trang.",
      "Tự tạo database."
    ],
    "answer": "A",
    "explain": "Cú pháp <>...</> cho phép trả nhóm phần tử dưới một biểu thức JSX. Tra mục 45, tr. 49.",
    "topic": "React"
  },
  {
    "id": 55,
    "question": "Controlled input kiểu text thường kết hợp cặp nào?",
    "options": [
      "zoom và center gắn với state.",
      "src và alt gắn với timer.",
      "value và onChange gắn với state.",
      "href và target gắn với Redux."
    ],
    "answer": "C",
    "explain": "State là nguồn giá trị; handler cập nhật state khi người dùng nhập. Tra mục 47, tr. 51.",
    "topic": "React"
  },
  {
    "id": 56,
    "question": "Trong class component, nơi nào thường tải dữ liệu sau lần mount đầu?",
    "options": [
      "componentDidMount",
      "componentWillUnmount để hiển thị lần đầu",
      "Trong mọi lần render không điều kiện",
      "constructor trước super bắt buộc"
    ],
    "answer": "A",
    "explain": "ComponentDidMount chạy sau lần render và gắn vào DOM đầu tiên. Tra mục 48, tr. 52.",
    "topic": "React"
  },
  {
    "id": 57,
    "question": "Link của React Router thường dùng thuộc tính nào làm đích điều hướng?",
    "options": [
      "src",
      "foreignKey",
      "to",
      "actionType"
    ],
    "answer": "C",
    "explain": "Link to=\"/products\" mô tả điều hướng client theo router. Tra mục 49, tr. 53.",
    "topic": "React"
  },
  {
    "id": 58,
    "question": "Context thường giúp giảm vấn đề nào?",
    "options": [
      "Mọi request mạng chậm.",
      "Sự cần thiết của HTML và CSS.",
      "Mọi lỗi SQL injection tự động.",
      "Prop drilling qua nhiều tầng trung gian."
    ],
    "answer": "D",
    "explain": "Context cung cấp giá trị chung cho cây con; không thay nhiệm vụ backend hay trình bày. Tra mục 50, tr. 54.",
    "topic": "React"
  },
  {
    "id": 59,
    "question": "Trong Redux, dispatch thường nhận gì?",
    "options": [
      "Mọi bảng SQL của server.",
      "Luôn là DOM node img.",
      "Action mô tả sự kiện cần xử lý.",
      "Chỉ một tệp CSS."
    ],
    "answer": "C",
    "explain": "Action có type; reducer dùng action và state trước để tính state sau. Tra mục 50, tr. 54.",
    "topic": "React"
  },
  {
    "id": 60,
    "question": "Với form tìm kiếm cần lưu bookmark chứa từ khóa, chọn method nào thường phù hợp?",
    "options": [
      "POST bắt buộc",
      "PUT bắt buộc",
      "GET",
      "Không thể chia sẻ kết quả tìm kiếm"
    ],
    "answer": "C",
    "explain": "GET đưa dữ liệu form vào query string nên URL có thể mang điều kiện tìm kiếm. Tra mục 2, tr. 6.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 61,
    "question": "Phát biểu nào đúng về POST?",
    "options": [
      "POST không tự mã hóa dữ liệu; vẫn cần HTTPS.",
      "POST không bao giờ có body.",
      "POST chỉ dùng để tải ảnh.",
      "POST luôn an toàn hơn HTTPS."
    ],
    "answer": "A",
    "explain": "Method không thay thế cơ chế bảo vệ đường truyền. Tra mục 2, tr. 6.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 62,
    "question": "Trong cơ chế session truyền thống, điều gì thường được lưu ở browser?",
    "options": [
      "Mọi dữ liệu phiên bắt buộc nằm trong URL.",
      "Mật khẩu mọi người dùng.",
      "Toàn bộ database của server.",
      "Session ID, thường trong cookie."
    ],
    "answer": "D",
    "explain": "Dữ liệu phiên thường nằm phía server; client mang mã tham chiếu. Tra mục 3, tr. 7.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 63,
    "question": "Một JWT được ký có payload đọc được. Kết luận nào đúng?",
    "options": [
      "Chữ ký giúp kiểm tra toàn vẹn, không mặc nhiên giữ bí mật payload.",
      "Ai đọc được đều biết khóa ký.",
      "JWT chắc chắn không hợp lệ vì đọc được.",
      "Không cần xác minh chữ ký nếu JSON đúng cú pháp."
    ],
    "answer": "A",
    "explain": "Giải mã biểu diễn không phải xác minh chữ ký; ký và mã hóa bí mật khác nhau. Tra mục 3, tr. 7.",
    "topic": "Tổng quan Web"
  },
  {
    "id": 64,
    "question": "Khai báo nào không phải một phần tử có nội dung cần thẻ đóng tương ứng?",
    "options": [
      "<!DOCTYPE html>",
      "<div>",
      "<script>",
      "<title>"
    ],
    "answer": "A",
    "explain": "DOCTYPE là khai báo kiểu tài liệu, không phải container HTML. Tra mục 5, tr. 9.",
    "topic": "HTML"
  },
  {
    "id": 65,
    "question": "Control có id nhưng không có name. Khi gửi form thông thường, kết luận nào phù hợp?",
    "options": [
      "Server luôn tự dùng id làm tên.",
      "Browser tự tạo database cho id.",
      "Form chắc chắn không hiện.",
      "Không tự được gửi dưới tên id đó."
    ],
    "answer": "D",
    "explain": "Name quyết định tên trường khi submit; id phục vụ nhận diện DOM và label. Tra mục 8, tr. 12.",
    "topic": "HTML"
  },
  {
    "id": 66,
    "question": "Khác biệt thông thường giữa readonly và disabled là gì?",
    "options": [
      "Disabled chỉ đổi màu chữ.",
      "Readonly mã hóa giá trị.",
      "Cả hai luôn xóa control khỏi DOM.",
      "Readonly có thể được gửi; disabled thường không được gửi."
    ],
    "answer": "D",
    "explain": "Readonly không cho sửa trực tiếp nhưng không loại giá trị khỏi dữ liệu gửi như disabled. Tra mục 8, tr. 12.",
    "topic": "HTML"
  },
  {
    "id": 67,
    "question": "localStorage lưu object đúng cách trong ví dụ giỏ hàng bằng lệnh nào?",
    "options": [
      "querySelectorAll(object)",
      "setItem(key, JSON.parse(object))",
      "getItem(key, object)",
      "setItem(key, JSON.stringify(object))"
    ],
    "answer": "D",
    "explain": "Storage lưu chuỗi; stringify tạo văn bản JSON rồi parse khi đọc để khôi phục dữ liệu. Tra mục 9, tr. 13.",
    "topic": "HTML"
  },
  {
    "id": 68,
    "question": "Selector .card.active chọn gì?",
    "options": [
      "Chỉ phần tử có id active.",
      "Hai phần tử riêng bất kỳ.",
      "Phần tử đồng thời có cả hai class.",
      "Mọi active nằm trong card."
    ],
    "answer": "C",
    "explain": "Không có khoảng trắng nên hai class cùng áp vào một phần tử. Tra mục 10, tr. 14.",
    "topic": "CSS"
  },
  {
    "id": 69,
    "question": "Trong cùng nguồn và mức quan trọng, selector nào có specificity lớn nhất?",
    "options": [
      "div.note",
      ".a.b.c",
      "main p",
      "#box"
    ],
    "answer": "D",
    "explain": "Thành phần ID được so trước class và type trong specificity. Tra mục 10, tr. 14.",
    "topic": "CSS"
  },
  {
    "id": 70,
    "question": "Hai rule cùng specificity và mức quan trọng cùng đặt color. Thông thường rule nào thắng?",
    "options": [
      "Rule hợp lệ xuất hiện sau.",
      "Luôn rule xuất hiện trước.",
      "Rule có tên selector dài hơn.",
      "Rule trong tệp có tên ngắn hơn."
    ],
    "answer": "A",
    "explain": "Source order dùng khi các tiêu chí ưu tiên trước đã bằng nhau. Tra mục 10, tr. 14.",
    "topic": "CSS"
  },
  {
    "id": 71,
    "question": "Một nút opacity:0 có thể còn nhận click không?",
    "options": [
      "Opacity tự đặt disabled.",
      "Chỉ khi có MySQL.",
      "Có thể, nếu không có điều kiện khác ngăn tương tác.",
      "Không bao giờ."
    ],
    "answer": "C",
    "explain": "Trong suốt không đồng nghĩa disabled hoặc pointer-events:none. Tra mục 11, tr. 15.",
    "topic": "CSS"
  },
  {
    "id": 72,
    "question": "Content-box có width 200px, padding 10px mỗi cạnh, border 2px mỗi cạnh. Rộng tới viền ngoài là bao nhiêu?",
    "options": [
      "200px",
      "212px",
      "234px",
      "224px"
    ],
    "answer": "D",
    "explain": "200 + 10 + 10 + 2 + 2 = 224; chưa tính margin. Tra mục 12, tr. 16.",
    "topic": "CSS"
  },
  {
    "id": 73,
    "question": "Nếu đổi hộp câu trước thành border-box và không có ràng buộc khác, bề rộng tới viền ngoài là gì?",
    "options": [
      "240px",
      "224px",
      "200px",
      "176px"
    ],
    "answer": "C",
    "explain": "Border-box tính padding và border trong width 200px; 176px là content. Tra mục 12, tr. 16.",
    "topic": "CSS"
  },
  {
    "id": 74,
    "question": "margin:10px 20px 30px có nghĩa gì?",
    "options": [
      "Mọi cạnh 30.",
      "Trên 10, trái phải 20, dưới 30.",
      "Trên 10, phải 20, trái 30, dưới 0.",
      "Trên dưới 20, trái phải 10."
    ],
    "answer": "B",
    "explain": "Ba giá trị phân phối top, horizontal, bottom. Tra mục 12, tr. 16.",
    "topic": "CSS"
  },
  {
    "id": 75,
    "question": "position:relative dịch phần tử thì chỗ ban đầu trong luồng ra sao?",
    "options": [
      "Vẫn được giữ.",
      "Luôn bị xóa như display:none.",
      "Bắt buộc tràn sang trang mới.",
      "Được thay bằng một ảnh."
    ],
    "answer": "A",
    "explain": "Relative định vị tương đối nhưng không loại vị trí gốc khỏi normal flow. Tra mục 13, tr. 17.",
    "topic": "CSS"
  },
  {
    "id": 76,
    "question": "Để badge absolute nằm theo góc của card trong ví dụ cơ bản, thường đặt gì trên card?",
    "options": [
      "font-style:italic",
      "display:none",
      "opacity:0",
      "position:relative"
    ],
    "answer": "D",
    "explain": "Card relative tạo khối tham chiếu thường gặp cho con absolute. Tra mục 13, tr. 17.",
    "topic": "CSS"
  },
  {
    "id": 77,
    "question": "Footer phải tránh các float bên trái và phải trước nó. Dùng gì?",
    "options": [
      "clear:both",
      "filter:blur(0)",
      "position:relative luôn đủ",
      "text-align:center"
    ],
    "answer": "A",
    "explain": "Clear both tạo khoảng tránh cả hai phía float trước đó. Tra mục 13, tr. 17.",
    "topic": "CSS"
  },
  {
    "id": 78,
    "question": "Bộ thuộc tính nào thường dùng tạo một dòng cắt bằng dấu ...?",
    "options": [
      "white-space:nowrap; overflow:hidden; text-overflow:ellipsis",
      "animation-name:ellipsis",
      "float:left; clear:both",
      "opacity:0; display:none"
    ],
    "answer": "A",
    "explain": "Ellipsis cần điều kiện chiều rộng và cắt tràn phù hợp, không chỉ tên thuộc tính đơn lẻ. Tra mục 13, tr. 17.",
    "topic": "CSS"
  },
  {
    "id": 79,
    "question": "Khi flex-direction:column, justify-content tác động theo hướng nào trong chế độ viết ngang thường gặp?",
    "options": [
      "Luôn theo ngang.",
      "Không có hiệu lực trong Flexbox.",
      "Theo trục chính dọc.",
      "Luôn chỉ đổi font."
    ],
    "answer": "C",
    "explain": "Justify theo main axis; column đổi main axis thành dọc. Tra mục 15, tr. 19.",
    "topic": "CSS"
  },
  {
    "id": 80,
    "question": "flex:1 1 200px đặt 200px là gì?",
    "options": [
      "Gap giữa mọi item.",
      "Flex-basis, kích thước cơ sở.",
      "Margin hai bên.",
      "Min-width chắc chắn."
    ],
    "answer": "B",
    "explain": "Shorthand gồm grow, shrink, basis; không tự tạo min-width 200px. Tra mục 15, tr. 19.",
    "topic": "CSS"
  },
  {
    "id": 81,
    "question": "Grid ba cột có item grid-column:1 / 4. Item chiếm mấy cột?",
    "options": [
      "0",
      "4",
      "3",
      "1"
    ],
    "answer": "C",
    "explain": "Các số là đường lưới; từ line 1 tới line 4 đi qua ba track. Tra mục 16, tr. 20.",
    "topic": "CSS"
  },
  {
    "id": 82,
    "question": "@media (max-width:768px) có khớp khi viewport đúng 768px không?",
    "options": [
      "Chỉ nếu dùng PHP.",
      "Không, chỉ nhỏ hơn.",
      "Chỉ khi in.",
      "Có."
    ],
    "answer": "D",
    "explain": "Max-width bao gồm giá trị biên. Tra mục 16, tr. 20.",
    "topic": "CSS"
  },
  {
    "id": 83,
    "question": "Meta viewport có tự thay thế media query và thiết kế responsive không?",
    "options": [
      "Có, mọi layout tự chuyển thành một cột.",
      "Không, nó chỉ là một phần cấu hình viewport.",
      "Nó chỉ dùng cho database.",
      "Có, nó tự viết CSS."
    ],
    "answer": "B",
    "explain": "Viewport giúp cách browser xử lý độ rộng; bố cục vẫn cần thiết kế phù hợp. Tra mục 16, tr. 20.",
    "topic": "CSS"
  },
  {
    "id": 84,
    "question": "Chỉ có class col-sm-4 trên mỗi cột. Với viewport 600px, một cột thường rộng bao nhiêu phần lưới?",
    "options": [
      "4/12",
      "6/12",
      "Không hiển thị",
      "12/12 bắt buộc"
    ],
    "answer": "A",
    "explain": "600 nằm từ sm 576 trở lên, nên kích hoạt col-sm-4 nếu không bị rule khác ghi đè. Tra mục 17, tr. 21.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 85,
    "question": "Phát biểu nào đúng với Bootstrap 5?",
    "options": [
      "Bắt buộc dùng jQuery 1.11 cho lưới.",
      "Dùng col-xs-* giống hệt Bootstrap 3.",
      "JavaScript plugin không bắt buộc phụ thuộc jQuery.",
      "Không có navbar collapse."
    ],
    "answer": "C",
    "explain": "Bootstrap 5 bỏ phụ thuộc jQuery; không trộn cú pháp Bootstrap 3 vào ví dụ 5. Tra mục 18, tr. 22.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 86,
    "question": "Nút mở menu Bootstrap 5 trỏ id=\"menu\" dùng thuộc tính nào?",
    "options": [
      "src=\"#menu\"",
      "data-target=\"menu\" luôn đúng trong Bootstrap 5",
      "href=\"javascript:menu\" bắt buộc",
      "data-bs-target=\"#menu\""
    ],
    "answer": "D",
    "explain": "Phiên bản 5 dùng tiền tố data-bs; giá trị selector cần # cho id. Tra mục 18, tr. 22.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 87,
    "question": "Kết quả biểu thức '5' + 2 trong JavaScript là gì?",
    "options": [
      "Lỗi cú pháp",
      "Số 7",
      "Số 3",
      "Chuỗi \"52\""
    ],
    "answer": "D",
    "explain": "Dấu + nối chuỗi khi một toán hạng là chuỗi trong ví dụ này. Tra mục 19, tr. 23.",
    "topic": "JavaScript"
  },
  {
    "id": 88,
    "question": "Kết quả 5 === '5' là gì?",
    "options": [
      "false",
      "undefined",
      "true",
      "\"55\""
    ],
    "answer": "A",
    "explain": "Strict equality không coi số 5 và chuỗi 5 là cùng kiểu và giá trị. Tra mục 19, tr. 23.",
    "topic": "JavaScript"
  },
  {
    "id": 89,
    "question": "const a=[1]; a.push(2); thực hiện ra sao?",
    "options": [
      "a trở thành null.",
      "Tự tạo a=[2].",
      "Lỗi vì const cấm mọi thay đổi nội dung.",
      "Hợp lệ, a trở thành [1,2]."
    ],
    "answer": "D",
    "explain": "Const không cấm phương thức sửa chính object/array; nó cấm gán lại liên kết a. Tra mục 19, tr. 23.",
    "topic": "JavaScript"
  },
  {
    "id": 90,
    "question": "Truy cập let trước khởi tạo trong cùng phạm vi thường gây gì?",
    "options": [
      "Tự khai báo thành const.",
      "Luôn trả 0.",
      "ReferenceError do temporal dead zone.",
      "Luôn trả undefined giống var."
    ],
    "answer": "C",
    "explain": "Let hoisted nhưng chưa được khởi tạo để sử dụng trước khai báo. Tra mục 19, tr. 23.",
    "topic": "JavaScript"
  },
  {
    "id": 91,
    "question": "Kết quả typeof null là chuỗi nào?",
    "options": [
      "\"false\"",
      "\"array\"",
      "\"object\"",
      "\"null\""
    ],
    "answer": "C",
    "explain": "Đây là hành vi lịch sử của JavaScript; null vẫn biểu diễn giá trị rỗng riêng. Tra mục 19, tr. 23.",
    "topic": "JavaScript"
  },
  {
    "id": 92,
    "question": "Arrow function nào trả object có thuộc tính x đúng?",
    "options": [
      "x => return {x:x}",
      "x => {x:x}",
      "x => <x:x>",
      "x => ({x:x})"
    ],
    "answer": "D",
    "explain": "Ngoặc tròn giúp biểu thức object không bị hiểu là thân khối. Tra mục 20, tr. 24.",
    "topic": "JavaScript"
  },
  {
    "id": 93,
    "question": "Math.floor(Math.random()*4) có thể nhận tập giá trị nào?",
    "options": [
      "0,1,2,3,4",
      "0,1,2,3",
      "1,2,3,4",
      "Chỉ 4"
    ],
    "answer": "B",
    "explain": "Random nhỏ hơn 1, nhân 4 nhỏ hơn 4 rồi floor. Tra mục 20, tr. 24.",
    "topic": "JavaScript"
  },
  {
    "id": 94,
    "question": "const a=[10,20]; const b=a; b.push(30); a.length là gì?",
    "options": [
      "3",
      "undefined",
      "2",
      "1"
    ],
    "answer": "A",
    "explain": "a và b trỏ cùng một array, nên push qua b cũng thay nội dung a. Tra mục 21, tr. 25.",
    "topic": "JavaScript"
  },
  {
    "id": 95,
    "question": "Dòng nào gắn handler click mà không gọi nó ngay?",
    "options": [
      "button.setTimeout(handler())",
      "button.click = handler()",
      "button.addEventListener(\"click\", handler)",
      "button.addEventListener(\"onclick\", handler())"
    ],
    "answer": "C",
    "explain": "Truyền tham chiếu hàm và tên sự kiện không có tiền tố on. Tra mục 22, tr. 26.",
    "topic": "JavaScript"
  },
  {
    "id": 96,
    "question": "find và filter khác nhau thế nào?",
    "options": [
      "Find lấy phần tử đầu; filter trả mảng mọi phần tử khớp.",
      "Cả hai luôn trả boolean.",
      "Filter chỉ trả phần tử cuối.",
      "Find sửa thứ tự mảng; filter xóa database."
    ],
    "answer": "A",
    "explain": "Cần chọn hàm theo loại đầu ra: một phần tử so với mảng. Tra mục 23, tr. 27.",
    "topic": "JavaScript"
  },
  {
    "id": 97,
    "question": "[3,10,2].sort((a,b)=>a-b) cho thứ tự nào?",
    "options": [
      "[10,2,3]",
      "[3,2,10]",
      "[3,10,2]",
      "[2,3,10]"
    ],
    "answer": "D",
    "explain": "Comparator a-b sắp tăng theo số; sort mặc định mới thường theo chuỗi. Tra mục 23, tr. 27.",
    "topic": "JavaScript"
  },
  {
    "id": 98,
    "question": "Fetch nhận response HTTP 404. Điều nào đúng?",
    "options": [
      "Luôn tự throw vì mọi 4xx đều reject.",
      "Promise có thể fulfilled; cần kiểm tra response.ok hoặc status.",
      "Fetch tự sửa URL rồi gửi lại.",
      "Response chắc chắn có status 200."
    ],
    "answer": "B",
    "explain": "HTTP error status không tự đồng nghĩa network rejection của fetch. Tra mục 24, tr. 28.",
    "topic": "JavaScript"
  },
  {
    "id": 99,
    "question": "Trong handler hàm thường của $(\"h2\").on(\"click\", function(){ $(this).hide(); }), điều gì bị ẩn?",
    "options": [
      "Toàn bộ body.",
      "Mọi h2 trên trang.",
      "Chỉ h2 đứng sau nút.",
      "H2 được bấm."
    ],
    "answer": "D",
    "explain": "This trong ngữ cảnh handler thường là phần tử đang xử lý, không phải cả tập h2. Tra mục 25, tr. 29.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 100,
    "question": "Muốn thêm nội dung sau phần tử, bên ngoài nó, dùng gì?",
    "options": [
      ".append(content)",
      ".html(content)",
      ".after(content)",
      ".val(content)"
    ],
    "answer": "C",
    "explain": "After thêm sibling sau; append thêm ở cuối bên trong. Tra mục 25, tr. 29.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 101,
    "question": "$(\"ul li\").first() lấy gì?",
    "options": [
      "Chỉ các ul rỗng.",
      "Một li khớp đầu tiên của toàn tập kết quả.",
      "Li đầu của mọi ul cùng lúc.",
      "Mọi li cuối cùng."
    ],
    "answer": "B",
    "explain": "First lọc toàn tập xuống phần tử đầu, khác first-child theo quan hệ cha con. Tra mục 25, tr. 29.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 102,
    "question": "Trong nesting .nav { &:hover { color:red; } }, selector đầu ra là gì?",
    "options": [
      ".nav :hover bắt buộc",
      ".nav:hover",
      "#nav-hover",
      ".hover .nav"
    ],
    "answer": "B",
    "explain": "Dấu & đại diện selector cha, không tự thêm quan hệ hậu duệ. Tra mục 27, tr. 31.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 103,
    "question": "Khẳng định nào phân biệt biến Sass và CSS custom property?",
    "options": [
      "CSS không thể có biến dưới bất kỳ dạng nào.",
      "Browser luôn tự biên dịch $color.",
      "Hai cú pháp hoàn toàn cùng một thứ.",
      "$color được xử lý khi biên dịch Sass; --color là custom property CSS."
    ],
    "answer": "D",
    "explain": "Sass variable và CSS custom property khác thời điểm và cơ chế xử lý. Tra mục 27, tr. 31.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 104,
    "question": "Cách giao handler React để chạy khi click là gì?",
    "options": [
      "onClick={handleClick}",
      "onClick={return handleClick}",
      "onClick={handleClick()} luôn tương đương",
      "onclick=\"handleClick\" đúng mọi JSX"
    ],
    "answer": "A",
    "explain": "Dùng tham chiếu hàm; gọi ngay bằng dấu () sẽ thực hiện trong lúc render. Tra mục 28, tr. 32.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 105,
    "question": "Với route thông thường /HelloWorld/Welcome?numTimes=4, Welcome là gì?",
    "options": [
      "Tên action.",
      "Tên package npm.",
      "Số cổng.",
      "Tên database."
    ],
    "answer": "A",
    "explain": "HelloWorld là phần controller, Welcome là action; numTimes là query parameter. Tra mục 29, tr. 33.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 106,
    "question": "@model Movie trong Razor có nhiệm vụ gì?",
    "options": [
      "Tạo migration trực tiếp.",
      "Khai báo kiểu model mà view nhận.",
      "Tự lưu một Movie vào database.",
      "Đổi cổng server."
    ],
    "answer": "B",
    "explain": "@model là chỉ thị khai báo kiểu; Model là đối tượng dữ liệu dùng trong view. Tra mục 30, tr. 34.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 107,
    "question": "return View(movie) thường làm gì?",
    "options": [
      "Trả view và truyền movie làm model.",
      "Gửi email tới mọi user.",
      "Luôn redirect sang website ngoài.",
      "Xóa movie khỏi context."
    ],
    "answer": "A",
    "explain": "View result khác redirect và khác thao tác lưu database. Tra mục 30, tr. 34.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 108,
    "question": "Khác biệt giữa migrations add và database update là gì?",
    "options": [
      "Database update chỉ đổi CSS.",
      "Cả hai chỉ tạo ảnh giao diện.",
      "Lệnh đầu sinh migration, lệnh sau áp dụng vào database.",
      "Lệnh đầu luôn xóa mọi dữ liệu."
    ],
    "answer": "C",
    "explain": "Sinh kế hoạch schema và thực thi kế hoạch lên DB là hai bước riêng. Tra mục 31, tr. 35.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 109,
    "question": "[DataType(DataType.Date)] có tự buộc ngày lớn hơn hôm nay không?",
    "options": [
      "Có, luôn cấm ngày quá khứ.",
      "Không, cần quy tắc kiểm tra riêng.",
      "Nó tự đổi DateTime thành SQL server.",
      "Có, nhưng chỉ với Chrome."
    ],
    "answer": "B",
    "explain": "DataType chủ yếu cung cấp metadata trình bày; không là validator ngày tương lai. Tra mục 32, tr. 36.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 110,
    "question": "[ValidateAntiForgeryToken] chủ yếu xử lý vấn đề nào?",
    "options": [
      "Mọi SQL injection tự động",
      "Mọi overposting tự động",
      "Nén ảnh tải lên",
      "CSRF"
    ],
    "answer": "D",
    "explain": "Antiforgery kiểm tra token chống giả mạo request; không thay input model hoặc query tham số. Tra mục 32, tr. 36.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 111,
    "question": "Khi client bỏ qua JavaScript validation, server nên làm gì?",
    "options": [
      "Tin hoàn toàn dữ liệu đã gửi.",
      "Vẫn kiểm tra ModelState và quy tắc dữ liệu.",
      "Tự xóa toàn bộ model.",
      "Chỉ đổi màu nút."
    ],
    "answer": "B",
    "explain": "Client có thể bị bỏ qua, nên validation phía server vẫn bắt buộc trong luồng lưu. Tra mục 32, tr. 36.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 112,
    "question": "Dấu ! trong m.Title!.Contains(...) của C# tự làm Title khác null không?",
    "options": [
      "Có, tự thay bằng chuỗi rỗng.",
      "Có, tự query database.",
      "Không; nó chỉ ảnh hưởng cảnh báo nullable của trình biên dịch.",
      "Nó là toán tử NOT cho string."
    ],
    "answer": "C",
    "explain": "Null-forgiving không thêm kiểm tra runtime; giá trị vẫn có thể null. Tra mục 33, tr. 37.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 113,
    "question": "Điều nào đúng về khả năng đồng thời của Node?",
    "options": [
      "Chỉ xử lý được một kết nối trong suốt vòng đời app.",
      "Mọi vòng lặp nặng đều tự chạy song song.",
      "Luồng JS chính dùng event loop, Node còn có worker pool.",
      "Không tồn tại bất kỳ luồng nào ngoài JS."
    ],
    "answer": "C",
    "explain": "Non-blocking giúp phục vụ nhiều I/O, nhưng tác vụ CPU dài vẫn có thể chặn luồng chính. Tra mục 34, tr. 38.",
    "topic": "Node.js"
  },
  {
    "id": 114,
    "question": "Cách nào phù hợp nhất để đưa input vào truy vấn SQL?",
    "options": [
      "Prepared statement với tham số.",
      "Dùng Html.Raw cho SQL.",
      "Chỉ đổi màu input.",
      "Nối thẳng input vào chuỗi SQL."
    ],
    "answer": "A",
    "explain": "Query tham số giữ dữ liệu tách khỏi cú pháp SQL; HTML escaping giải quyết ngữ cảnh khác. Tra mục 36, tr. 40.",
    "topic": "PHP"
  },
  {
    "id": 115,
    "question": "Giá trị [1,2,3,4].filter(x=>x%2===0).map(x=>x*3).reduce((s,x)=>s+x,0) là gì?",
    "options": [
      "30",
      "18",
      "12",
      "10"
    ],
    "answer": "B",
    "explain": "Filter còn 2 và 4, map thành 6 và 12, reduce cộng được 18. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 116,
    "question": "[1,2].map(x => { x * 2; }) tạo mảng giá trị nào?",
    "options": [
      "[undefined, undefined]",
      "[1,2]",
      "[]",
      "[2,4]"
    ],
    "answer": "A",
    "explain": "Arrow có thân khối nhưng không return nên callback trả undefined cho từng phần tử. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 117,
    "question": "[].reduce((s,x)=>s+x, 5) cho gì?",
    "options": [
      "Luôn TypeError vì mảng rỗng",
      "5",
      "0",
      "undefined"
    ],
    "answer": "B",
    "explain": "InitialValue được trả lại khi không có phần tử để xử lý; trường hợp không truyền initialValue mới gây lỗi ở mảng rỗng. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 118,
    "question": "Hai instance dùng chung prototype.label; gán riêng a.label = function(){}. Điều gì đúng?",
    "options": [
      "Prototype bị xóa khỏi cả hai.",
      "b tự nhận hàm riêng của a.",
      "a dùng hàm riêng; b vẫn tìm hàm trên prototype.",
      "Mọi instance không còn phương thức label."
    ],
    "answer": "C",
    "explain": "Thuộc tính riêng che thuộc tính cùng tên trên prototype cho chính object đó. Tra mục 39, tr. 43.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 119,
    "question": "Trong constructor lớp con có extends, lệnh nào cần thực hiện trước khi dùng this?",
    "options": [
      "Parent.prototype = null",
      "super(...)",
      "return undefined trước mọi lệnh",
      "this = new Object()"
    ],
    "answer": "B",
    "explain": "Super khởi tạo cơ chế instance kế thừa trước khi constructor con dùng this. Tra mục 39, tr. 43.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 120,
    "question": "Module có export default function sum(){}. Import nào hợp lệ?",
    "options": [
      "require default from \"./math.js\";",
      "export import add;",
      "import { add } from \"./math.js\"; khi không có named export add",
      "import add from \"./math.js\";"
    ],
    "answer": "D",
    "explain": "Default import có thể dùng tên local add; named import cần export đúng tên tương ứng. Tra mục 40, tr. 44.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 121,
    "question": "Sau const response = await fetch(url), để lấy object từ JSON body nên dùng gì?",
    "options": [
      "response.json như một object dữ liệu đã có",
      "JSON.stringify(response) để nhận body",
      "response.body.title luôn có sẵn",
      "await response.json()"
    ],
    "answer": "D",
    "explain": "Response.json là phương thức đọc và phân tích body, trả Promise cần chờ. Tra mục 41, tr. 45.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 122,
    "question": "API khác origin bị chặn đọc response. Cách nào xử lý đúng về nguyên tắc?",
    "options": [
      "Tự thêm Allow-Origin vào request là đủ.",
      "Đổi JSON.stringify thành JSON.parse luôn hết.",
      "Đặt mode no-cors để vẫn đọc được JSON thông thường.",
      "Cấu hình CORS phù hợp ở server/API."
    ],
    "answer": "D",
    "explain": "Quyền đọc response cross-origin do chính sách browser và response header phía server quyết định. Tra mục 41, tr. 45.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 123,
    "question": "Promise.all([p1,p2]) thành công, p2 xong trước p1. Mảng kết quả có thứ tự nào?",
    "options": [
      "Theo p1 rồi p2.",
      "Theo p2 rồi p1.",
      "Không có thứ tự xác định.",
      "Luôn được sort theo giá trị."
    ],
    "answer": "A",
    "explain": "Promise.all giữ thứ tự các phần tử đầu vào, không đổi theo tốc độ hoàn thành. Tra mục 42, tr. 46.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 124,
    "question": "Promise.reject(\"E\").catch(()=>5).then(x=>x+1) cuối cùng fulfilled bằng gì?",
    "options": [
      "\"E\"",
      "6",
      "5",
      "Luôn rejected vì catch không thể khôi phục chuỗi"
    ],
    "answer": "B",
    "explain": "Catch trả giá trị 5 nên Promise kế tiếp fulfilled, then biến đổi thành 6. Tra mục 42, tr. 46.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 125,
    "question": "Mỗi năm là một trace bar; muốn nhóm cột giữa các năm, đặt gì trong layout theo slide?",
    "options": [
      "method: \"POST\"",
      "component: \"bar\"",
      "barmode: \"group\"",
      "useEffect: []"
    ],
    "answer": "C",
    "explain": "Barmode trong layout quyết định cách bố trí các trace cột; group đặt theo nhóm. Tra mục 44, tr. 48.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 126,
    "question": "JSX nào truyền biến price dạng số vào Product?",
    "options": [
      "<Product price=\"price\" /> để truyền giá trị biến",
      "<Product price={price} />",
      "<product price={price} /> để gọi component Product",
      "<Product price:price>"
    ],
    "answer": "B",
    "explain": "Ngoặc nhọn nhúng biểu thức; chuỗi \"price\" là chính văn bản đó, chữ thường product chỉ tên thẻ DOM. Tra mục 45, tr. 49.",
    "topic": "React"
  },
  {
    "id": 127,
    "question": "Danh sách cho phép chèn/xóa/đổi thứ tự. Key nào thường phù hợp nhất?",
    "options": [
      "ID ổn định của item.",
      "Tiêu đề trùng nhau của mọi item.",
      "Luôn dùng index vì nó bất biến với mọi thao tác.",
      "Math.random() mỗi lần render."
    ],
    "answer": "A",
    "explain": "ID ổn định giúp React ghép đúng phần tử/state qua các lần render. Tra mục 46, tr. 50.",
    "topic": "React"
  },
  {
    "id": 128,
    "question": "Để khi click mới gọi remove với id, cách nào đúng?",
    "options": [
      "onClick={() => remove(id)}",
      "onClick=\"remove(id)\" như handler React chuẩn",
      "onClick={remove = id}",
      "onClick={remove(id)} nếu remove trực tiếp xóa item"
    ],
    "answer": "A",
    "explain": "Wrapper là hàm được giao cho React; gọi remove(id) trực tiếp sẽ chạy trong lúc render. Tra mục 47, tr. 51.",
    "topic": "React"
  },
  {
    "id": 129,
    "question": "Với controlled checkbox, giá trị boolean đang chọn thường đọc từ đâu?",
    "options": [
      "event.target.checked",
      "event.target.value luôn là boolean lựa chọn",
      "event.props.key",
      "event.response.ok"
    ],
    "answer": "A",
    "explain": "Checked là boolean trạng thái chọn; value là giá trị control và có vai trò khác. Tra mục 47, tr. 51.",
    "topic": "React"
  },
  {
    "id": 130,
    "question": "Trong uncontrolled input có ref, cách đọc giá trị hiện tại thường là gì?",
    "options": [
      "inputRef.setState()",
      "props.ref luôn chứa text vừa nhập",
      "inputRef.current.value",
      "inputRef.value.current"
    ],
    "answer": "C",
    "explain": "Current giữ DOM node; thuộc tính value trên node là giá trị input hiện tại. Tra mục 47, tr. 51.",
    "topic": "React"
  },
  {
    "id": 131,
    "question": "Bỏ qua Strict Mode dev, useEffect(setup,[id]) thường chạy lại khi nào?",
    "options": [
      "Sau mỗi ký tự nhập ở bất kỳ app nào dù id không đổi.",
      "Chỉ khi unmount.",
      "Sau commit có id đổi so với lần trước.",
      "Chỉ khi server khởi động lại."
    ],
    "answer": "C",
    "explain": "Dependencies được so với lần trước; effect còn có lần setup khi mount. Tra mục 48, tr. 52.",
    "topic": "React"
  },
  {
    "id": 132,
    "question": "Hai component anh em cùng sửa/đọc một danh sách. Thiết kế cơ bản nào phù hợp?",
    "options": [
      "Bắt buộc mọi trường hợp đều phải dùng Redux.",
      "Đặt state ở cha chung và truyền dữ liệu/callback.",
      "Mỗi con sửa trực tiếp props của con còn lại.",
      "Cho hai con tự sửa cùng một biến DOM bí mật."
    ],
    "answer": "B",
    "explain": "Lifting state up tạo một nguồn dữ liệu chung và luồng thay đổi rõ. Tra mục 46, tr. 50.",
    "topic": "React"
  },
  {
    "id": 133,
    "question": "<Route exact component={Home} /> gần nhất với kiểu API nào trong bài?",
    "options": [
      "React Router v5.",
      "Mọi phiên bản đều bắt buộc dạng này.",
      "React core không cần thư viện Router.",
      "CSS Grid."
    ],
    "answer": "A",
    "explain": "Slide dùng API v5; v6 thường dùng Routes và element, không giữ exact/component như thế. Tra mục 49, tr. 53.",
    "topic": "React"
  },
  {
    "id": 134,
    "question": "Import \"./Header.css\" thông thường có bảo đảm selector chỉ tác động Header không?",
    "options": [
      "Không thể import CSS trong hệ build React.",
      "Không; CSS thường vẫn có phạm vi selector toàn cục.",
      "Có, mọi import CSS tự tạo Shadow DOM.",
      "Có, mọi class đều được đổi thành ID."
    ],
    "answer": "B",
    "explain": "Cô lập CSS cần cơ chế như CSS Modules hoặc giải pháp riêng; import file thường không tự cô lập selector. Tra mục 49, tr. 53.",
    "topic": "React"
  },
  {
    "id": 135,
    "question": "Đoạn: log(\"A\"); setTimeout(()=>log(\"B\"),0); Promise.resolve().then(()=>log(\"C\")); log(\"D\"); có thứ tự nào trong ví dụ đơn giản?",
    "options": [
      "A D C B",
      "C B A D",
      "B A D C",
      "A B C D"
    ],
    "answer": "A",
    "explain": "Code đồng bộ A,D chạy trước; microtask C trước timer task B. Tra mục 24, tr. 28.",
    "topic": "JavaScript"
  },
  {
    "id": 136,
    "question": "const a=[{n:1}]; const b=a.filter(()=>true); b[0].n=9; Giá trị a[0].n là gì?",
    "options": [
      "Lỗi vì filter trả mảng bất biến",
      "undefined",
      "1",
      "9"
    ],
    "answer": "D",
    "explain": "Mảng b mới nhưng phần tử object vẫn là cùng tham chiếu với a[0]. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 137,
    "question": "Để sort số tăng dần và xử lý bằng nhau đúng, comparator nào phù hợp nhất?",
    "options": [
      "(a,b) => a>b",
      "(a,b) => a-b",
      "() => 1",
      "(a,b) => a<b ? -1 : 1"
    ],
    "answer": "B",
    "explain": "A-b cho âm, 0, dương; boolean thiếu một chiều thứ tự, biểu thức hai nhánh thiếu trường hợp bằng. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 138,
    "question": "Thứ tự log: log(\"A\"); new Promise(r=>{log(\"B\");r();}).then(()=>log(\"C\")); log(\"D\"); là gì?",
    "options": [
      "A D B C",
      "A B C D",
      "A B D C",
      "B C A D"
    ],
    "answer": "C",
    "explain": "Executor chạy ngay nên B đồng bộ; then chờ microtask sau D. Tra mục 42, tr. 46.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 139,
    "question": "Promise.resolve(2).then(x=>{x*3;}).then(x=>log(x)); log gì?",
    "options": [
      "undefined",
      "6",
      "2",
      "Lỗi cú pháp vì then không cho thân khối"
    ],
    "answer": "A",
    "explain": "Then đầu không return nên Promise truyền undefined sang then tiếp theo. Tra mục 42, tr. 46.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 140,
    "question": "Hai request đã khởi động, Promise.all tổng hợp chúng. Một request reject. Kết luận nào đúng?",
    "options": [
      "Promise.all luôn chờ mọi reject rồi trả mảng lỗi.",
      "Kết quả tổng reject; request kia không tự bị hủy.",
      "Promise.all trả kết quả thành công của request còn lại.",
      "Cả hai mạng tự bị hủy ngay."
    ],
    "answer": "B",
    "explain": "Promise.all fail-fast về kết quả tổng, không phải cơ chế hủy tác vụ đã chạy. Tra mục 42, tr. 46.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 141,
    "question": "Fetch khác origin dùng credentials include; server trả Allow-Origin: *. Muốn browser cho đọc response có credentials, cần gì?",
    "options": [
      "Chỉ giữ wildcard vì nó bao gồm mọi trường hợp.",
      "Thêm key vào localStorage tự vượt CORS.",
      "Cấp origin cụ thể và cho credentials phù hợp.",
      "Dùng querySelector trước fetch là đủ."
    ],
    "answer": "C",
    "explain": "Wildcard không hợp lệ cho quyền đọc response có credentials; phía server cần cấu hình origin và credentials đúng. Tra mục 41, tr. 45.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 142,
    "question": "math.js có const secret=7, chỉ export named double. app.js chỉ import double. Secret có tự trở thành binding trong app.js không?",
    "options": [
      "Không; phạm vi module giữ binding nội bộ.",
      "Có, vì hai file cùng thư mục.",
      "Có, mọi const tự public.",
      "Có, nếu import đặt trước console.log."
    ],
    "answer": "A",
    "explain": "Cùng thư mục không làm mất phạm vi module; thành phần dùng ngoài cần export/import thích hợp. Tra mục 40, tr. 44.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 143,
    "question": "Trong một handler, count ban đầu 0; gọi hai lần setCount(count+1). Sau render kế tiếp count thường là gì?",
    "options": [
      "undefined",
      "1",
      "0",
      "2"
    ],
    "answer": "B",
    "explain": "Cả hai lời gọi dùng cùng ảnh chụp count=0 và đều xếp yêu cầu thay bằng 1. Tra mục 46, tr. 50.",
    "topic": "React"
  },
  {
    "id": 144,
    "question": "Trong một handler, count ban đầu 0; gọi hai lần setCount(c=>c+1). Sau render kế tiếp count là gì?",
    "options": [
      "4",
      "1",
      "0",
      "2"
    ],
    "answer": "D",
    "explain": "Updater lần lượt nhận kết quả trước đó: 0→1→2. Tra mục 46, tr. 50.",
    "topic": "React"
  },
  {
    "id": 145,
    "question": "Effect không có dependency array, mỗi lần fetch thành công setPhotos bằng mảng mới. Vấn đề chính có thể là gì?",
    "options": [
      "Effect chỉ chạy lúc unmount.",
      "Fetch → setState → render → effect → fetch lặp lại.",
      "Mảng mới luôn tự được React bỏ qua như cùng tham chiếu.",
      "SetState không thể yêu cầu render."
    ],
    "answer": "B",
    "explain": "Không có array thì effect chạy sau mỗi commit; set state mới có thể duy trì vòng lặp. Tra mục 48, tr. 52.",
    "topic": "React"
  },
  {
    "id": 146,
    "question": "Đổi id nhanh; request cũ về sau request mới. Trong ví dụ effect có ignore và cleanup, ignore chủ yếu làm gì?",
    "options": [
      "Ngăn kết quả cũ ghi đè state sau cleanup.",
      "Bắt mọi fetch chạy đồng bộ.",
      "Tự sửa status 404 thành 200.",
      "Hủy gói mạng tại router vật lý."
    ],
    "answer": "A",
    "explain": "Ignore là cờ logic bỏ qua kết quả; muốn hủy mạng cần cơ chế khác như AbortController. Tra mục 48, tr. 52.",
    "topic": "React"
  },
  {
    "id": 147,
    "question": "Reducer thuần: const next={...state}; next.items.push(x); return next; với state.items là mảng. Nhận xét nào đúng?",
    "options": [
      "Spread object tự sao chép sâu vô hạn.",
      "Vẫn sửa mảng cũ do next.items cùng tham chiếu.",
      "Push luôn tạo mảng mới nên không ảnh hưởng state.",
      "Hoàn toàn immutable ở mọi cấp."
    ],
    "answer": "B",
    "explain": "Spread chỉ sao chép nông; cần tạo mảng mới ở cấp items để không mutate mảng trước. Tra mục 50, tr. 54.",
    "topic": "React"
  },
  {
    "id": 148,
    "question": "Context được tạo với mặc định null. Consumer nằm ngoài provider rồi destructure favorites từ useContext. Điều gì có thể xảy ra?",
    "options": [
      "Lỗi do destructure từ null.",
      "React tự tải database để điền favorites.",
      "Tự nhận favorites=[] dù chưa định nghĩa.",
      "Provider gần nhất phía dưới sẽ được đọc."
    ],
    "answer": "A",
    "explain": "Không có provider phía trên thì useContext trả mặc định null trong ngữ cảnh đã nêu. Tra mục 50, tr. 54.",
    "topic": "React"
  },
  {
    "id": 149,
    "question": "Items là []; JSX {items.length && <List />} có thể hiển thị gì ở vị trí đó?",
    "options": [
      "Luôn không có gì vì mọi falsy đều bị ẩn.",
      "Tự hiển thị một List rỗng.",
      "Chuỗi \"false\".",
      "Số 0."
    ],
    "answer": "D",
    "explain": "Toán tử && trả 0; React có thể render số 0. Dùng items.length > 0 để có boolean. Tra mục 47, tr. 51.",
    "topic": "React"
  },
  {
    "id": 150,
    "question": "Cùng nguồn/layer và không important: .a {color:red} đứng sau #x {color:blue}. Phần tử id=x class=a có màu gì?",
    "options": [
      "Red vì đứng sau.",
      "Cả hai trộn thành tím.",
      "Blue.",
      "Không có màu vì trùng selector."
    ],
    "answer": "C",
    "explain": "Specificity của ID thắng class trước khi xét source order. Vị trí sau không tự thắng độ ưu tiên cao hơn. Tra mục 10, tr. 14.",
    "topic": "CSS"
  },
  {
    "id": 151,
    "question": "Hộp border-box rộng 240px, padding trái/phải 15px, border trái/phải 5px, không ràng buộc khác. Content rộng bao nhiêu?",
    "options": [
      "200px",
      "240px",
      "280px",
      "210px"
    ],
    "answer": "A",
    "explain": "Width border-box gồm content+padding+border: 240-30-10=200. Tra mục 12, tr. 16.",
    "topic": "CSS"
  },
  {
    "id": 152,
    "question": "Chế độ viết ngang, flex-direction:column; cần căn giữa ngang các item trong container. Thuộc tính nào phù hợp?",
    "options": [
      "grid-column:center",
      "align-items:center",
      "justify-content:center để căn ngang trong mọi direction",
      "flex-basis:center"
    ],
    "answer": "B",
    "explain": "Với column, main axis dọc, cross axis ngang; align-items căn theo cross axis. Tra mục 15, tr. 19.",
    "topic": "CSS"
  },
  {
    "id": 153,
    "question": "Bootstrap 5, ba cột đều có col-12 col-md-6 col-lg-4. Viewport 800 CSS px. Mỗi cột thường chiếm bao nhiêu và xếp thế nào?",
    "options": [
      "12/12; mỗi cột một hàng.",
      "6/12; thường hai cột hàng đầu, cột ba xuống hàng.",
      "4/12; cả ba cùng hàng.",
      "6/12; ba cột luôn cùng hàng dù tổng 18/12."
    ],
    "answer": "B",
    "explain": "800 đã qua md=768 nhưng chưa tới lg=992, nên col-md-6 áp dụng và hàng có wrap. Tra mục 17, tr. 21.",
    "topic": "Frontend nâng cao"
  },
  {
    "id": 154,
    "question": "Dữ liệu JSON là [{price:5,done:false},{price:7,done:true}]. Sau await json(), lọc !done rồi reduce tổng price với initialValue 0, kết quả là gì?",
    "options": [
      "7",
      "0",
      "12",
      "5"
    ],
    "answer": "D",
    "explain": "Chỉ phần tử chưa hoàn thành có price 5 được giữ; khâu await chỉ lấy dữ liệu, không đổi điều kiện lọc. Tra mục 38, tr. 42.",
    "topic": "JavaScript nâng cao"
  },
  {
    "id": 155,
    "question": "Người dùng tắt JavaScript và gửi ngày không hợp lệ bằng HTTP trực tiếp. Controller POST muốn chặn lưu sai cần gì?",
    "options": [
      "Chỉ ẩn nút submit bằng CSS.",
      "Chạy validation server và kiểm tra ModelState.IsValid trước khi lưu.",
      "Chỉ giữ span asp-validation-for là đủ.",
      "Chỉ đổi DataType thành Date để buộc ngày tương lai."
    ],
    "answer": "B",
    "explain": "Client có thể bị bỏ qua; server phải kiểm tra dữ liệu và điều kiện nghiệp vụ trước SaveChanges. Tra mục 32, tr. 36.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 156,
    "question": "Đã tạo migration thêm cột nhưng database đích chưa cập nhật schema. Deploy code có bảo đảm cột xuất hiện không?",
    "options": [
      "Có, migration chỉ là giao diện nên không cần chạy.",
      "Có, chỉ copy DLL là mọi database tự đổi.",
      "Không thể thay schema bằng EF.",
      "Không; cần áp migration vào đúng database đích theo quy trình."
    ],
    "answer": "D",
    "explain": "Tạo migration ghi thay đổi schema; việc áp dụng là bước riêng, phải trỏ đúng connection/database. Tra mục 31, tr. 35.",
    "topic": "ASP.NET MVC"
  },
  {
    "id": 157,
    "question": "Chuỗi tìm kiếm chứa dấu nháy hoặc SQL bất thường. Biện pháp nào xử lý đúng khi ghép điều kiện query?",
    "options": [
      "Truyền giá trị qua tham số prepared statement.",
      "Bỏ mọi dấu cách rồi nối SQL.",
      "Chỉ kiểm tra độ dài chuỗi ở CSS.",
      "Nối trực tiếp input nếu form dùng POST."
    ],
    "answer": "A",
    "explain": "Tham số hóa tách giá trị khỏi cú pháp SQL; method POST không ngăn SQL injection. Tra mục 36, tr. 40.",
    "topic": "PHP"
  },
  {
    "id": 158,
    "question": "Một callback Node thực hiện vòng lặp CPU rất lâu trên luồng JavaScript. Request khác có thể bị ảnh hưởng thế nào?",
    "options": [
      "Bị trì hoãn vì event loop không rảnh xử lý callback khác.",
      "Không ảnh hưởng vì mọi hàm JS tự chạy trên thread riêng.",
      "Timer luôn chạy đúng mili giây bất chấp callback hiện tại.",
      "Node tự chuyển mọi vòng for sang database."
    ],
    "answer": "A",
    "explain": "I/O bất đồng bộ không làm đoạn JS CPU dài trở thành không chặn; event loop cần được nhường để xử lý tác vụ khác. Tra mục 34, tr. 38.",
    "topic": "Node.js"
  },
  {
    "id": 159,
    "question": "Con dùng useState(props.name) làm giá trị đầu. Sau đó cha đổi props.name, không có logic đồng bộ khác. State name của con có tự nhận props mới không?",
    "options": [
      "Không; đối số chỉ dùng khởi tạo state cho lần mount.",
      "Con tự gây lỗi cú pháp ngay.",
      "Có, mọi render sẽ xóa state cũ.",
      "Có, props và state là cùng một binding."
    ],
    "answer": "A",
    "explain": "State giữ bộ nhớ qua render; dùng prop trực tiếp hoặc thiết kế đồng bộ/cập nhật phù hợp nếu có yêu cầu đó. Tra mục 46, tr. 50.",
    "topic": "React"
  },
  {
    "id": 160,
    "question": "Form có input name=a readonly giá trị 1, input name=b disabled giá trị 2, input id=c không name giá trị 3. Khi submit thông thường, trường nào trong ba trường được gửi?",
    "options": [
      "Chỉ b=2",
      "Chỉ c=3",
      "a=1, b=2, c=3",
      "a=1"
    ],
    "answer": "D",
    "explain": "Readonly không loại trường khỏi submit; disabled và control thiếu name không được gửi như các trường tên tương ứng. Tra mục 8, tr. 12.",
    "topic": "HTML"
  }
]