window.VISUAL_LESSONS = {
  "web": [
    {
      "title": "Từ URL đến trang sản phẩm",
      "nodes": [
        [
          "Tên miền",
          "DNS tìm địa chỉ máy chủ"
        ],
        [
          "HTTP",
          "Trình duyệt gửi method, path và header"
        ],
        [
          "Backend",
          "Xử lý yêu cầu hoặc đọc dữ liệu"
        ],
        [
          "Response",
          "Trả trạng thái và nội dung"
        ],
        [
          "Browser",
          "Đọc HTML rồi tải CSS, JS và ảnh"
        ]
      ],
      "example": "Mở /products?q=ao#reviews. Máy chủ nhận đường dẫn và query. Trình duyệt dùng #reviews để cuộn đến mục.",
      "file": "web-1.svg"
    },
    {
      "title": "Giỏ hàng qua nhiều yêu cầu",
      "nodes": [
        [
          "Cookie",
          "Trình duyệt có thể gửi mã phiên"
        ],
        [
          "Session",
          "Máy chủ tìm dữ liệu giỏ theo mã phiên"
        ],
        [
          "Kiểm tra",
          "Đối chiếu tồn kho và dữ liệu gửi lên"
        ],
        [
          "Phản hồi",
          "Trả giỏ cập nhật hoặc lỗi"
        ]
      ],
      "example": "localStorage lưu trên máy khách và không tự đi kèm HTTP. POST vẫn cần HTTPS.",
      "file": "web-2.svg"
    },
    {
      "title": "Từ ý tưởng đến triển khai",
      "nodes": [
        [
          "Nhu cầu",
          "Xác định khách hàng và mục tiêu"
        ],
        [
          "Thiết kế",
          "Vẽ hành trình mua hàng"
        ],
        [
          "Lập trình",
          "Kết nối giao diện, nghiệp vụ và dữ liệu"
        ],
        [
          "Kiểm thử",
          "Thử cả giỏ trống và hết hàng"
        ],
        [
          "Vận hành",
          "Triển khai, theo dõi và sửa lỗi"
        ]
      ],
      "example": "Web tĩnh gửi tệp có sẵn và vẫn có thể có JS. Web động tạo phản hồi theo yêu cầu.",
      "file": "web-3.svg"
    },
    {
      "title": "Tiến hóa Web và công cụ phát triển",
      "nodes": [
        [
          "Web 1.0",
          "Người dùng chủ yếu đọc nội dung"
        ],
        [
          "Web 2.0",
          "Người dùng tương tác và tạo nội dung"
        ],
        [
          "Web 3.0",
          "Slide dùng để thảo luận xu hướng mới"
        ],
        [
          "Công cụ",
          "Editor, DevTools và Git hỗ trợ thực hành"
        ],
        [
          "Chất lượng",
          "Xem hiệu năng, khả năng dùng và bảo trì"
        ]
      ],
      "example": "Lưu phiên bản bằng commit. Dùng DevTools để xem request, DOM và lỗi khi trang gặp vấn đề.",
      "file": "web-4.svg"
    }
  ],
  "html": [
    {
      "title": "Cây cấu trúc HTML",
      "nodes": [
        [
          "doctype",
          "Khai báo tài liệu HTML"
        ],
        [
          "head",
          "Chứa title, charset và metadata"
        ],
        [
          "body",
          "Chứa nội dung hiển thị"
        ],
        [
          "Ngữ nghĩa",
          "nav, main, article và footer tách vai trò"
        ],
        [
          "Nội dung",
          "a, img, danh sách, bảng tổ chức thông tin"
        ]
      ],
      "example": "title đặt tên tab. h1 là tiêu đề nội dung. href chỉ đích và src chỉ nguồn.",
      "file": "html-1.svg"
    },
    {
      "title": "Theo dấu một biểu mẫu",
      "nodes": [
        [
          "label",
          "for trỏ đến id của input"
        ],
        [
          "input",
          "name đặt tên dữ liệu"
        ],
        [
          "validation",
          "required hỗ trợ kiểm tra trên trình duyệt"
        ],
        [
          "submit",
          "action và method chọn đích và cách gửi"
        ],
        [
          "server",
          "Kiểm tra lại giá trị"
        ]
      ],
      "example": "Input disabled thường không được gửi. Input readonly có name vẫn có thể gửi.",
      "file": "html-2.svg"
    },
    {
      "title": "Bảng, đa phương tiện và API",
      "nodes": [
        [
          "Bảng",
          "caption mô tả, th đặt tiêu đề, td chứa dữ liệu"
        ],
        [
          "Gộp ô",
          "colspan theo cột, rowspan theo hàng"
        ],
        [
          "Ảnh",
          "src trỏ tệp và alt mô tả ảnh"
        ],
        [
          "Canvas",
          "JavaScript vẽ trên bề mặt"
        ],
        [
          "Storage",
          "localStorage bền hơn sessionStorage"
        ]
      ],
      "example": "Geolocation cần quyền. Canvas là bề mặt vẽ, không phải nơi lưu dữ liệu.",
      "file": "html-3.svg"
    },
    {
      "title": "Metadata và cách tổ chức nội dung",
      "nodes": [
        [
          "Charset",
          "Giải mã đúng ký tự"
        ],
        [
          "Viewport",
          "Chỉ dẫn khung nhìn trên thiết bị"
        ],
        [
          "Robots",
          "Đưa chỉ dẫn lập chỉ mục cho crawler"
        ],
        [
          "Block và inline",
          "Kiểu trình bày mặc định"
        ],
        [
          "Semantic",
          "Giữ ý nghĩa nội dung"
        ]
      ],
      "example": "Dùng CSS để đổi cách hiển thị. Ý nghĩa của nav hoặc article vẫn do HTML mô tả.",
      "file": "html-4.svg"
    }
  ],
  "css": [
    {
      "title": "Vì sao một quy tắc CSS thắng",
      "nodes": [
        [
          "Selector",
          "Tìm phần tử phù hợp"
        ],
        [
          "Cascade",
          "Xét nguồn, mức ưu tiên và layer nếu có"
        ],
        [
          "Specificity",
          "So độ đặc hiệu khi mức trước ngang nhau"
        ],
        [
          "Thứ tự",
          "Quy tắc sau thắng khi các tiêu chí trước bằng nhau"
        ]
      ],
      "example": ".card.sale yêu cầu hai lớp cùng phần tử. .card .sale chọn hậu duệ.",
      "file": "css-1.svg"
    },
    {
      "title": "Đọc kích thước và vị trí hộp",
      "nodes": [
        [
          "Content",
          "Vùng nội dung"
        ],
        [
          "Padding",
          "Khoảng trong viền"
        ],
        [
          "Border",
          "Khung viền"
        ],
        [
          "Margin",
          "Khoảng ngoài viền"
        ],
        [
          "Position",
          "Chọn cách neo hộp"
        ]
      ],
      "example": "border-box rộng 200px với tổng padding ngang 20px và viền 4px thì nội dung còn 176px. display none bỏ chỗ, visibility hidden giữ chỗ.",
      "file": "css-2.svg"
    },
    {
      "title": "Bố cục và chuyển động",
      "nodes": [
        [
          "Flexbox",
          "Xác định trục chính và trục phụ"
        ],
        [
          "Grid",
          "Chia vùng theo hàng và cột"
        ],
        [
          "Media query",
          "Đổi số cột theo màn hình"
        ],
        [
          "Transform",
          "Biến đổi hình học"
        ],
        [
          "Transition",
          "Chuyển dần giữa hai giá trị"
        ],
        [
          "Animation",
          "Điều khiển chuỗi trạng thái bằng keyframes"
        ]
      ],
      "example": "Khi flex-direction là column, justify-content làm việc trên trục dọc.",
      "file": "css-3.svg"
    },
    {
      "title": "Từ văn bản đến hình ảnh",
      "nodes": [
        [
          "Đơn vị",
          "px, em, rem và phần trăm dựa trên mốc khác nhau"
        ],
        [
          "Văn bản",
          "Chọn font, line-height và căn chữ"
        ],
        [
          "Ảnh",
          "object-fit quyết định cách khớp khung"
        ],
        [
          "Float",
          "Cho nội dung chảy quanh phần tử"
        ],
        [
          "Overflow",
          "Chọn cách xử lý phần nội dung tràn"
        ],
        [
          "Clip và filter",
          "Đổi vùng nhìn thấy hoặc hiệu ứng hình ảnh"
        ]
      ],
      "example": "Nếu ảnh phải lấp đầy khung thẻ sản phẩm mà vẫn giữ tỉ lệ, object-fit cover có thể cắt bớt ảnh.",
      "file": "css-4.svg"
    }
  ],
  "js": [
    {
      "title": "Đọc chương trình từ trái sang phải",
      "nodes": [
        [
          "Biến",
          "let có thể gán lại, const giữ binding"
        ],
        [
          "Kiểu",
          "Chuỗi và số có quy tắc khác nhau"
        ],
        [
          "Điều kiện",
          "Chọn nhánh theo biểu thức"
        ],
        [
          "Vòng lặp",
          "Theo dõi biến từng lượt"
        ],
        [
          "Hàm",
          "return đưa kết quả về nơi gọi"
        ]
      ],
      "example": "Trong vòng lặp i < 3 bắt đầu từ 0, các lượt là 0, 1, 2.",
      "file": "js-1.svg"
    },
    {
      "title": "Mảng, hàm và tham chiếu",
      "nodes": [
        [
          "Đầu vào",
          "Xác định mảng và phần tử"
        ],
        [
          "push",
          "Sửa mảng và trả độ dài"
        ],
        [
          "map",
          "Tạo mảng kết quả"
        ],
        [
          "Tham chiếu",
          "Hằng hoặc biến có thể trỏ cùng object"
        ],
        [
          "Đầu ra",
          "Phân biệt giá trị trả về và dữ liệu bị sửa"
        ]
      ],
      "example": "Nếu b = a rồi b.push(2), a quan sát cùng thay đổi.",
      "file": "js-2.svg"
    },
    {
      "title": "Từ sự kiện đến giao diện mới",
      "nodes": [
        [
          "Chọn DOM",
          "querySelector trả phần tử đầu hoặc null"
        ],
        [
          "Đăng ký",
          "addEventListener nối sự kiện với hàm"
        ],
        [
          "Đọc input",
          "value thường là chuỗi"
        ],
        [
          "Xử lý",
          "Chuyển kiểu, kiểm tra và tính toán"
        ],
        [
          "Cập nhật",
          "Ghi kết quả lên giao diện"
        ]
      ],
      "example": "Khi tự xử lý form, preventDefault chặn submit mặc định. Timer lên lịch callback, không đảm bảo chạy đúng từng mili giây.",
      "file": "js-3.svg"
    },
    {
      "title": "Sự kiện, thời gian và dữ liệu từ xa",
      "nodes": [
        [
          "Sự kiện",
          "Callback chạy khi thao tác xảy ra"
        ],
        [
          "Timer",
          "Lên lịch thực thi sau một khoảng thời gian"
        ],
        [
          "Request bất đồng bộ",
          "Yêu cầu dữ liệu mà không giữ giao diện chờ đồng bộ"
        ],
        [
          "Kết quả",
          "Kiểm tra lỗi trước khi cập nhật DOM"
        ]
      ],
      "example": "Đặt trạng thái đang tải khi yêu cầu chạy và thông báo lỗi nếu không nhận được dữ liệu.",
      "file": "js-4.svg"
    }
  ],
  "front": [
    {
      "title": "Bootstrap từ grid đến component",
      "nodes": [
        [
          "Container",
          "Giới hạn hoặc mở rộng chiều ngang"
        ],
        [
          "Row",
          "Tạo hàng chứa cột"
        ],
        [
          "Column",
          "Chia theo hệ 12 cột"
        ],
        [
          "Breakpoint",
          "Thay cách chia ở kích thước quy định"
        ],
        [
          "Component",
          "Dùng navbar hoặc modal theo phiên bản"
        ]
      ],
      "example": "col-12 col-md-6 nghĩa là cả hàng ở kích thước nhỏ, nửa hàng từ md.",
      "file": "front-1.svg"
    },
    {
      "title": "jQuery từ chọn đến cập nhật",
      "nodes": [
        [
          "Selector",
          "Chọn đúng phần tử"
        ],
        [
          "Event",
          "Gắn hàm xử lý"
        ],
        [
          "Effect",
          "Đổi hiển thị hoặc chạy hiệu ứng"
        ],
        [
          "Ajax",
          "Lấy dữ liệu từ máy chủ"
        ],
        [
          "DOM",
          "Cập nhật phần trang cần đổi"
        ]
      ],
      "example": "Xử lý riêng đang tải, có dữ liệu và lỗi. Đơn vị số trong nhiều hiệu ứng là mili giây.",
      "file": "front-2.svg"
    },
    {
      "title": "Sass đi qua trình biên dịch",
      "nodes": [
        [
          "SCSS",
          "Viết biến, nesting và mixin"
        ],
        [
          "Tái sử dụng",
          "@include gọi mixin"
        ],
        [
          "Biên dịch",
          "Tạo CSS đầu ra"
        ],
        [
          "Trình duyệt",
          "Đọc CSS đã liên kết"
        ]
      ],
      "example": "Khi sửa SCSS mà trang không đổi, kiểm tra bước biên dịch và đường dẫn CSS.",
      "file": "front-3.svg"
    }
  ],
  "mvc": [
    {
      "title": "Đường đi của một request MVC",
      "nodes": [
        [
          "Route",
          "Đọc controller, action và id"
        ],
        [
          "Controller",
          "Nhận request và điều phối"
        ],
        [
          "Model",
          "Biểu diễn dữ liệu và nghiệp vụ"
        ],
        [
          "Razor",
          "Kết xuất model thành HTML"
        ],
        [
          "Layout",
          "Áp khung dùng chung"
        ]
      ],
      "example": "/Products/Details/3 theo route quy ước có thể gọi Details với id 3.",
      "file": "mvc-1.svg"
    },
    {
      "title": "Từ biểu mẫu đến dữ liệu",
      "nodes": [
        [
          "GET",
          "Mở biểu mẫu chỉnh sửa"
        ],
        [
          "POST",
          "Nhận dữ liệu mới"
        ],
        [
          "Validation",
          "Trả form với lỗi nếu không hợp lệ"
        ],
        [
          "EF",
          "Lưu thay đổi nếu hợp lệ"
        ],
        [
          "Redirect",
          "Mở danh sách bằng GET"
        ]
      ],
      "example": "Migration mô tả thay đổi schema và cần áp vào đúng database.",
      "file": "mvc-2.svg"
    },
    {
      "title": "Tìm kiếm và tái sử dụng giao diện",
      "nodes": [
        [
          "Query",
          "Đọc từ khóa từ request"
        ],
        [
          "LINQ",
          "Where lọc và OrderBy sắp xếp"
        ],
        [
          "Kết quả",
          "Truy xuất tập dữ liệu cần"
        ],
        [
          "View",
          "Hiển thị danh sách"
        ],
        [
          "Partial",
          "Dùng lại mẫu thẻ ở nhiều màn hình"
        ]
      ],
      "example": "Đặt việc lọc ở bước xử lý/truy vấn. View nhận dữ liệu để trình bày.",
      "file": "mvc-3.svg"
    },
    {
      "title": "Khởi tạo và chạy dự án",
      "nodes": [
        [
          "Template",
          "dotnet new mvc tạo khung dự án"
        ],
        [
          "Cấu hình",
          "Chọn kết nối dữ liệu theo môi trường"
        ],
        [
          "DbContext",
          "Liên kết đối tượng với dữ liệu"
        ],
        [
          "Migration",
          "Áp schema vào cơ sở dữ liệu đích"
        ],
        [
          "Chạy",
          "Kiểm tra route, view và dữ liệu mẫu"
        ]
      ],
      "example": "Slide sử dụng ví dụ SQLite trong môi trường phát triển. Xác nhận connection string trước khi áp migration.",
      "file": "mvc-4.svg"
    }
  ],
  "node": [
    {
      "title": "Dựng máy chủ HTTP",
      "nodes": [
        [
          "Node.js",
          "Môi trường chạy JavaScript dùng V8"
        ],
        [
          "http",
          "Tạo server và đăng ký handler"
        ],
        [
          "listen",
          "Mở cổng"
        ],
        [
          "Request",
          "Đọc URL hay method"
        ],
        [
          "Response",
          "Đặt trạng thái và kết thúc bằng end"
        ]
      ],
      "example": "Server nghe cổng 8080 thì truy cập localhost với cổng 8080.",
      "file": "node-1.svg"
    },
    {
      "title": "Bất đồng bộ và khả năng phản hồi",
      "nodes": [
        [
          "I/O",
          "Chờ đọc tệp hay mạng"
        ],
        [
          "Event loop",
          "Tiếp tục xử lý công việc sẵn sàng"
        ],
        [
          "Callback",
          "Nhận kết quả khi được lên lịch"
        ],
        [
          "CPU",
          "Vòng lặp nặng có thể làm hàng đợi chậm"
        ],
        [
          "npm",
          "Quản lý gói và script"
        ]
      ],
      "example": "Express là framework chạy trên Node. Mô-đun HTTP có thể hoạt động mà không dùng Express.",
      "file": "node-2.svg"
    }
  ],
  "php": [
    {
      "title": "Từ localhost đến HTML",
      "nodes": [
        [
          "Trình duyệt",
          "Gửi HTTP request"
        ],
        [
          "Apache",
          "Phục vụ đường dẫn trong cấu hình"
        ],
        [
          "PHP",
          "Chạy mã phía máy chủ"
        ],
        [
          "MySQL",
          "Lưu và truy vấn dữ liệu khi cần"
        ],
        [
          "HTML",
          "Kết quả gửi về trình duyệt"
        ]
      ],
      "example": "Trong ví dụ XAMPP, đặt PHP vào htdocs và truy cập qua localhost. file:// không thực thi PHP.",
      "file": "php-1.svg"
    },
    {
      "title": "Từ form đến truy vấn",
      "nodes": [
        [
          "Query",
          "Đọc bằng $_GET"
        ],
        [
          "Form POST",
          "Đọc bằng $_POST"
        ],
        [
          "Validation",
          "Kiểm tra có dữ liệu, kiểu và phạm vi"
        ],
        [
          "Database",
          "Truyền giá trị bằng tham số"
        ],
        [
          "Output",
          "Kết xuất kết quả"
        ]
      ],
      "example": "URL có thể có query ngay cả khi request là POST. PHP dùng dấu chấm để nối chuỗi.",
      "file": "php-2.svg"
    }
  ],
  "extra": [
    {
      "title": "JavaScript nâng cao và API",
      "nodes": [
        [
          "Mảng",
          "map, filter và reduce có mục đích khác nhau"
        ],
        [
          "Module",
          "import và export nối các tệp"
        ],
        [
          "Promise",
          "Biểu diễn kết quả sẽ có"
        ],
        [
          "Fetch",
          "Kiểm tra response.ok và đọc JSON"
        ],
        [
          "API trình duyệt",
          "Sử dụng Storage, vị trí hoặc API giao diện"
        ]
      ],
      "example": "Promise.all giữ thứ tự đầu vào nhưng có thể bị từ chối nếu một promise thất bại.",
      "file": "extra-1.svg"
    },
    {
      "title": "Vòng đời dữ liệu của React",
      "nodes": [
        [
          "JSX",
          "Mô tả giao diện"
        ],
        [
          "Props",
          "Nhận dữ liệu từ cha"
        ],
        [
          "State",
          "Lưu trạng thái riêng và cập nhật qua setter"
        ],
        [
          "Render",
          "Hiển thị lại theo dữ liệu"
        ],
        [
          "Effect",
          "Đồng bộ hệ thống ngoài và dọn dẹp"
        ]
      ],
      "example": "Form có value từ state và onChange cập nhật state là controlled input.",
      "file": "extra-2.svg"
    },
    {
      "title": "Tổ chức ứng dụng React",
      "nodes": [
        [
          "List",
          "Dùng key ổn định"
        ],
        [
          "Router",
          "Giữ màn hình đồng bộ với URL"
        ],
        [
          "Context",
          "Chia sẻ giá trị theo cây"
        ],
        [
          "Reducer",
          "Chuyển state dựa trên action"
        ],
        [
          "Build",
          "Đóng gói tài nguyên cho triển khai"
        ]
      ],
      "example": "Các chủ đề này xuất hiện trong tài liệu tổng ôn. Dùng phần tra cứu chi tiết để học thêm prototype, CORS, Plotly và Redux.",
      "file": "extra-3.svg"
    }
  ]
}