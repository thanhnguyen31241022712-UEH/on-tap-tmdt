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
    ],
    "units": [
      {
        "title": "1. Hình dung hệ thống",
        "sections": [
          {
            "heading": "Internet, Web và URL",
            "text": "Internet kết nối các mạng, còn Web là một dịch vụ chạy trên mạng đó. Khi mở https://shop.example/products?q=ao#review, trình duyệt dùng tên miền để tìm máy chủ, tạo kết nối và gửi yêu cầu. Trong ví dụ này, /products là đường dẫn, q=ao là query và #review là fragment dùng ở trình duyệt. Vậy thay fragment có thể cuộn trong cùng trang mà không cần yêu cầu trang mới."
          },
          {
            "heading": "Tĩnh, động và giao diện cập nhật",
            "text": "Web tĩnh có thể tải tệp HTML, CSS và JavaScript có sẵn. JavaScript chạy sau khi tải vẫn có thể làm menu mở, đổi màu hoặc lọc dữ liệu đang có. Web động phía server tạo kết quả theo request, chẳng hạn lấy giá theo mã sản phẩm. Một hệ thống có thể kết hợp cả hai: gửi khung HTML rồi lấy tồn kho riêng bằng một request dữ liệu."
          }
        ]
      },
      {
        "title": "2. Đọc luồng mua hàng",
        "sections": [
          {
            "heading": "Tách từng request",
            "text": "Một trang có thể sinh nhiều request. HTML trả 200, ảnh trả 404 và API giỏ hàng trả 403 là ba kết quả độc lập. Đọc từng dòng trong Network theo thứ tự: URL → method → dữ liệu gửi → mã phản hồi → nội dung trả về. 400 thường báo dữ liệu yêu cầu có vấn đề, 401 liên quan xác thực, 403 là từ chối, 404 là không tìm thấy và 500 là lỗi phía máy chủ."
          },
          {
            "heading": "GET, POST và phiên",
            "text": "GET phù hợp với tìm kiếm vì bộ lọc có thể nằm ngay trong URL. Khi đặt hàng, POST chuyển dữ liệu về để xử lý. HTTPS bảo vệ dữ liệu truyền cho cả hai. Cookie có thể chứa mã phiên, server dùng mã đó để tìm giỏ. localStorage thuộc trình duyệt và không tự gửi trong request. Xóa mã phiên ở máy khách có thể làm mất liên kết với giỏ, dù dữ liệu giỏ phía server còn đó."
          }
        ]
      },
      {
        "title": "3. Xây và đánh giá website",
        "sections": [
          {
            "heading": "Từ yêu cầu đến thử nghiệm",
            "text": "Hãy xuất phát từ một việc người dùng cần hoàn thành, ví dụ mua được một sản phẩm. Thiết kế hành trình tìm → xem → thêm giỏ → đặt. Tách giao diện, xử lý tồn kho và lưu giao dịch. Kiểm thử cả lúc đủ hàng, hết hàng và giỏ trống. Sau triển khai, theo dõi lỗi và phản hồi để điều chỉnh."
          },
          {
            "heading": "Công cụ và chất lượng",
            "text": "Editor sửa mã, DevTools quan sát trang và request, Git ghi lại phiên bản, công cụ đánh giá giúp xem hiệu năng và khả năng sử dụng. Với lỗi nút mua, trước hết thử tái hiện. Nếu Network không có request, xem sự kiện giao diện. Nếu có request thất bại, đọc response trước khi thay đổi CSS."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Khung tài liệu",
        "sections": [
          {
            "heading": "Khai báo và hai vùng chính",
            "text": "Doctype báo trình duyệt dùng cách xử lý tài liệu HTML tiêu chuẩn. Trong head, title hiện trên tab, charset chỉ cách giải mã ký tự và viewport giúp thiết lập khung nhìn trên thiết bị di động. Body giữ nội dung người dùng thấy. Đổi title không đổi h1 vì hai thẻ nằm ở hai vùng và có hai vai trò."
          },
          {
            "heading": "Metadata và ý nghĩa của thẻ",
            "text": "Meta description mô tả nội dung, còn robots đưa chỉ dẫn cho công cụ lập chỉ mục. Dùng nav cho điều hướng, main cho nội dung chính và article cho bài có thể đứng riêng. Thẻ div hữu ích khi cần gom phần tử mà không cần ý nghĩa riêng. CSS có thể đổi article sang hiển thị inline mà không đổi ngữ nghĩa của HTML."
          }
        ]
      },
      {
        "title": "2. Tổ chức nội dung",
        "sections": [
          {
            "heading": "Văn bản, đường dẫn và ảnh",
            "text": "Đặt cấp tiêu đề theo cấu trúc tài liệu. Với liên kết, href nhận đường dẫn hoặc fragment. href=\"#thongso\" nhắm tới phần tử có id=\"thongso\". Với ảnh, src chỉ tệp còn alt mô tả ý nghĩa của ảnh. Phụ đề video đi qua track. Nếu ảnh có chữ quan trọng, phần mô tả thay thế nên truyền được thông tin đó."
          },
          {
            "heading": "Danh sách và bảng",
            "text": "Danh sách có thứ tự dùng ol, danh sách không cần thứ tự dùng ul, từng mục dùng li. Bảng dữ liệu có caption giới thiệu chủ đề, th đặt tiêu đề và td chứa giá trị. colspan hợp nhiều cột theo ngang, rowspan hợp nhiều hàng theo dọc. Hãy phác lưới hàng và cột trước rồi mới quyết định ô nào phải gộp."
          }
        ]
      },
      {
        "title": "3. Biểu mẫu và HTML5",
        "sections": [
          {
            "heading": "Theo dấu dữ liệu gửi",
            "text": "label for=qty tìm input id=qty. Khi submit, name mới đóng vai tên trường. Hai radio cùng name thường thuộc nhóm một lựa chọn. Input disabled thường không được gửi, readonly vẫn có thể gửi nếu có name. Thử dự đoán URL của form GET: input name=q có giá trị ao sẽ tạo q=ao trong query nếu trường đó tham gia gửi."
          },
          {
            "heading": "Kiểm tra và lưu cục bộ",
            "text": "required hỗ trợ kiểm tra tại trình duyệt, còn server phải kiểm tra lại. Canvas cho JavaScript một bề mặt vẽ. Geolocation phụ thuộc quyền truy cập. localStorage và sessionStorage lưu ở máy khách, với vòng đời khác nhau. Khi thiết kế giỏ, phân biệt dữ liệu nháp phía trình duyệt với giá và tồn kho cần kiểm tra ở server."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Đọc bộ chọn và cascade",
        "sections": [
          {
            "heading": "Cùng một dấu chấm, khác quan hệ",
            "text": ".card.sale đòi cùng phần tử có cả hai class. .card .sale tìm hậu duệ ở bất kỳ cấp nào. .card > .sale chỉ lấy con trực tiếp. :hover mô tả trạng thái, ::first-letter nhắm đến phần chữ đầu. Hãy vẽ cây HTML rồi thử từng selector trước khi so độ ưu tiên."
          },
          {
            "heading": "Vì sao thuộc tính có giá trị như vậy",
            "text": "CSS có thể nằm trong tệp ngoài, trong style hoặc thuộc tính style. Nhiều khai báo có thể cùng khớp phần tử; xét cascade trước, specificity sau và thứ tự khi các tiêu chí trước ngang nhau. Một số thuộc tính như color có thể kế thừa, margin thường không. DevTools cho thấy quy tắc nào bị gạch bỏ để bạn kiểm tra giả thuyết."
          }
        ]
      },
      {
        "title": "2. Kích thước và vị trí",
        "sections": [
          {
            "heading": "Tính box model",
            "text": "Với content-box, width là phần nội dung. Hộp width 200px, padding ngang tổng 20px và border tổng 4px sẽ rộng 224px trước margin. Đổi border-box thì cả hộp rộng 200px, nội dung còn 176px. Khi thấy hai thẻ 50% không nằm cạnh nhau, kiểm tra padding, border, gap và box-sizing."
          },
          {
            "heading": "Vị trí, ẩn và tràn",
            "text": "Relative giữ chỗ và có thể tạo mốc cho con absolute. Fixed thường bám viewport, sticky bám trong vùng cuộn theo ngưỡng đặt trước. display:none bỏ hộp, visibility:hidden thường giữ chỗ, opacity:0 làm trong suốt. Overflow của cha có thể cắt phần tràn; tăng z-index chỉ đổi thứ tự chồng trong phạm vi liên quan."
          }
        ]
      },
      {
        "title": "3. Bố cục và trình bày",
        "sections": [
          {
            "heading": "Flex, Grid và responsive",
            "text": "Flex căn theo một trục chính. Khi direction là column, justify-content điều chỉnh dọc và align-items điều chỉnh ngang. Grid mô tả hàng và cột, phù hợp lưới sản phẩm. Dùng media query để đổi số cột theo viewport. Float phù hợp khi muốn chữ chạy quanh ảnh, còn bố cục chính có thể dùng Flex hoặc Grid."
          },
          {
            "heading": "Chữ, ảnh và chuyển động",
            "text": "rem dựa trên cỡ chữ gốc; phần trăm tùy thuộc tính và mốc tính. object-fit:cover giữ tỉ lệ và có thể cắt ảnh. clip-path giới hạn vùng nhìn thấy, filter tạo hiệu ứng ảnh. Transform thay hình học, transition nội suy khi giá trị đổi, animation mô tả các mốc với keyframes và có thể chạy khi tải trang."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Đọc biểu thức và luồng điều khiển",
        "sections": [
          {
            "heading": "Giá trị, biến và phép so sánh",
            "text": "let gán lại được và có phạm vi khối. const cố định binding, vẫn có thể sửa thuộc tính object mà binding trỏ tới. === xét cả kiểu. 2 + \"3\" nối thành \"23\", còn Number(\"3\") + 2 cho 5. Khi nhập liệu, đừng suy ra kiểu số chỉ vì ô nhìn giống số."
          },
          {
            "heading": "Điều kiện, vòng lặp và hàm",
            "text": "Lần vết for theo thứ tự khởi tạo, kiểm tra, chạy thân rồi cập nhật. Với i từ 1 đến 4, điều kiện i % 2 === 0 chọn 2 và 4, tổng là 6. Hàm nhận đầu vào qua tham số, trả đầu ra bằng return. console.log giúp quan sát khi gỡ lỗi; việc in ra khác với trả kết quả."
          }
        ]
      },
      {
        "title": "2. Gom và biến đổi dữ liệu",
        "sections": [
          {
            "heading": "Mảng, object và giá trị trả về",
            "text": "Mảng phù hợp danh sách, object phù hợp mô tả một mục với các thuộc tính. push sửa mảng rồi trả độ dài mới. map tạo mảng với kết quả biến đổi từng phần tử. Khi đọc đoạn a.push(x), hãy hỏi hai việc: giá trị của biểu thức trả về và trạng thái của a thay đổi thế nào."
          },
          {
            "heading": "Tham chiếu và sao chép",
            "text": "b=a khiến hai biến trỏ cùng dữ liệu. [...a] tạo mảng ngoài khác nhưng object bên trong vẫn có thể dùng chung. Ví dụ a=[{p:2}], b=[...a], b[0].p=5 thì a[0].p cũng là 5. Để hiểu lỗi, vẽ hai biến và các mũi tên tới object."
          }
        ]
      },
      {
        "title": "3. Kết nối với trang",
        "sections": [
          {
            "heading": "DOM, input và sự kiện",
            "text": "DOM là cây biểu diễn tài liệu. querySelector trả phần tử đầu tiên hoặc null; querySelectorAll trả danh sách tĩnh. Gắn listener sau khi phần tử tồn tại. Đọc input.value rồi chuyển kiểu và kiểm tra. Khi xử lý submit bằng JS, preventDefault chặn hành vi gửi mặc định để hàm của bạn xử lý tiếp."
          },
          {
            "heading": "Timer và yêu cầu dữ liệu",
            "text": "Timer lên lịch callback, không chen vào giữa đoạn đồng bộ đang chạy. Với yêu cầu từ xa, giao diện nên phản ánh ba trạng thái đang tải, thành công và lỗi. Ví dụ bộ lọc đổi → báo tải → nhận danh sách → thay nội dung DOM hoặc hiện lỗi. Tách việc lấy dữ liệu khỏi việc kết xuất để dễ tìm lỗi."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Responsive và Bootstrap",
        "sections": [
          {
            "heading": "Bắt đầu từ vùng cần thay đổi",
            "text": "Xác định navigation, ảnh, cột nội dung và thẻ sản phẩm sẽ đổi ra sao trên màn hình nhỏ. Dùng viewport phù hợp, ảnh có thể co, bố cục linh hoạt và media query. Ví dụ lưới 3 cột có thể xuống 2 rồi 1 theo chỗ trống, thay vì cố giữ độ rộng máy tính."
          },
          {
            "heading": "Đọc lưới và component",
            "text": "Container bao row, row chứa cột. col-12 col-md-6 dùng 12/12 cột ở mức nhỏ và 6/12 từ md. Container thường giới hạn chiều rộng theo breakpoint; container-fluid dùng toàn chiều rộng. Khi dùng modal hoặc navbar tương tác, kiểm tra tải đúng JavaScript và cú pháp theo phiên bản. Bootstrap 5 dùng data-bs-*."
          }
        ]
      },
      {
        "title": "2. jQuery và Sass",
        "sections": [
          {
            "heading": "Từ selector đến phản hồi",
            "text": "Đọc selector như CSS rồi mới xem phương thức. .on() đăng ký sự kiện. Nếu phương thức trả đối tượng jQuery, có thể nối tiếp như addClass rồi hide. Nếu phương thức đọc ra một chuỗi hay số thì không thể giả định chuỗi gọi còn là jQuery. Với Ajax, phân biệt đang tải, lỗi và kết quả rỗng; cập nhật đúng vùng DOM."
          },
          {
            "heading": "Nguồn SCSS và CSS đầu ra",
            "text": "Biến giữ giá trị dùng lại, nesting gom quy tắc theo cấu trúc, mixin nhận tham số, extend chia sẻ selector. Ví dụ muốn hai nút cùng padding nhưng khác màu, viết mixin nhận màu và gọi bằng include ở mỗi nút. Trình duyệt tải CSS đã biên dịch. Nếu chỉnh SCSS mà trang chưa đổi, kiểm tra CSS đầu ra trước."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Từ URL đến giao diện",
        "sections": [
          {
            "heading": "Route, action và dữ liệu",
            "text": "Với route quy ước controller/action/id, /Movies/Details/3 có thể trỏ MoviesController, action Details và id=3. Controller nhận yêu cầu và tìm dữ liệu. Nếu không tìm thấy phim có thể trả NotFound. Nếu có, truyền model cho view. Nhờ vậy bài toán tìm dữ liệu tách được khỏi bài toán trình bày."
          },
          {
            "heading": "Razor, layout và truyền dữ liệu",
            "text": "Razor đưa biểu thức C# vào markup. View nhận model có kiểu để trình bày dữ liệu. Layout giữ khung chung như menu và footer, partial dùng lại một đoạn như thẻ phim. Có thể gặp ViewData để chuyển một giá trị phụ như tiêu đề. Đối với danh sách phim, model có kiểu giúp thấy rõ dữ liệu nào cần có."
          }
        ]
      },
      {
        "title": "2. Từ model đến SQLite",
        "sections": [
          {
            "heading": "Entity, DbContext và migration",
            "text": "Entity mô tả thuộc tính cần lưu. DbContext là nơi ứng dụng làm việc với dữ liệu qua EF. Gói NuGet hỗ trợ provider và công cụ liên quan. Migration tạo mô tả thay đổi schema, bước cập nhật database mới áp thay đổi. Nếu thêm cột mà app báo thiếu, kiểm tra kết nối database của app với nơi đã áp migration."
          },
          {
            "heading": "Nhận form và sửa dữ liệu",
            "text": "GET Edit tìm bản ghi rồi mở form. POST Edit nhận dữ liệu đã sửa, kiểm tra đối tượng và tính hợp lệ, sau đó lưu khi đạt yêu cầu. Khi không hợp lệ, trả cùng view để giữ dữ liệu người dùng vừa nhập. Khi lưu thành công, redirect về GET giúp tải lại trang danh sách mà không gửi lặp POST."
          }
        ]
      },
      {
        "title": "3. Tìm kiếm và kiểm tra dữ liệu",
        "sections": [
          {
            "heading": "Xây truy vấn từng bước",
            "text": "Bắt đầu từ tập phim. Chỉ thêm điều kiện tên nếu ô tìm kiếm có giá trị. Chỉ thêm điều kiện thể loại khi có lựa chọn. Sắp xếp trước khi chia trang, lấy kết quả sau khi xây truy vấn. Ví dụ lọc thể loại trước giúp trang 1 chứa các phim đúng thể loại, kể cả khi chúng nằm xa trong danh sách ban đầu."
          },
          {
            "heading": "Ràng buộc và trình bày",
            "text": "Required yêu cầu có giá trị, Range kiểm tra miền, StringLength đặt giới hạn độ dài. DataType thường cung cấp gợi ý về kiểu hiển thị hay nhập liệu; hãy phân biệt với ràng buộc kiểm tra giá trị. Kiểm tra ModelState trước khi lưu. Khi form báo sai, thông báo nên gắn gần trường cần sửa."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Môi trường chạy và kiến trúc",
        "sections": [
          {
            "heading": "V8, Node và công cụ",
            "text": "V8 thực thi JavaScript. Node bổ sung API để làm việc với tệp, mạng và các chức năng hệ thống. npm quản lý phụ thuộc và script. Express chạy trên Node và cung cấp tiện ích cho routing và middleware. Bạn có thể dùng mô-đun http của Node để học luồng cơ bản trước khi học Express."
          },
          {
            "heading": "Chờ I/O và chạy JavaScript",
            "text": "Đọc tệp bất đồng bộ cho phép ứng dụng xử lý việc sẵn sàng khác khi chờ dữ liệu. Vòng lặp JavaScript đồng bộ nặng chiếm luồng và làm các callback khác chờ. Phân biệt thời gian chờ tài nguyên với công việc đang giữ luồng khi phân tích server chậm."
          }
        ]
      },
      {
        "title": "2. Bài lab HTTP",
        "sections": [
          {
            "heading": "Lần theo request",
            "text": "Server nghe một cổng. Trình duyệt nối đúng cổng rồi gửi request có URL và method. Handler đọc /products hay /orders để chọn nhánh. Sau đó đặt status hoặc header cần thiết và kết thúc response. Nếu tài nguyên không tồn tại, 404 nằm trong phản hồi; cổng server không thay đổi."
          },
          {
            "heading": "Cách khoanh vùng lỗi",
            "text": "Nếu trình duyệt không kết nối được, kiểm tra tiến trình và cổng. Nếu kết nối được nhưng trả 404, kiểm tra đường dẫn. Nếu phản hồi cứ chờ, kiểm tra nhánh có kết thúc response chưa. Chạy lại ví dụ với một URL đúng và một URL sai để thấy sự khác nhau giữa lỗi kết nối và lỗi HTTP."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. Chạy dự án cục bộ",
        "sections": [
          {
            "heading": "Phân vai PHP, Apache và MySQL",
            "text": "Apache nhận HTTP, PHP xử lý logic và tạo đầu ra, MySQL lưu dữ liệu. Trong bản cài XAMPP điển hình, đặt dự án trong htdocs rồi mở URL localhost. Nếu Apache dùng cổng 89, Portal nằm ở http://localhost:89/Portal. Mở file:// không đi qua máy chủ."
          },
          {
            "heading": "Khi bài lab không mở",
            "text": "Kiểm tra Apache đang chạy và đúng cổng trước. Sau đó so đường dẫn URL với thư mục trong htdocs. Nếu trang PHP chạy nhưng lỗi khi đọc dữ liệu, kiểm tra MySQL và cấu hình kết nối. Hãy tách lỗi cổng, lỗi đường dẫn và lỗi truy vấn để tránh thử sai nhiều tầng một lúc."
          }
        ]
      },
      {
        "title": "2. Đọc mã và dữ liệu như một request",
        "sections": [
          {
            "heading": "Biến, chuỗi và form",
            "text": "Biến PHP bắt đầu bằng $. Dấu chấm nối chuỗi, echo đưa giá trị vào đầu ra. Với POST /order?page=2, page nằm trong $_GET còn quantity gửi từ form thuộc $_POST nếu dùng định dạng biểu mẫu phù hợp. Phương thức POST không làm chuỗi truy vấn biến mất."
          },
          {
            "heading": "Ví dụ đăng nhập và nhập sai",
            "text": "Form gửi dữ liệu, PHP kiểm tra trường cần có rồi đối chiếu thông tin ở server. Chỉ tạo phiên khi kết quả phù hợp. Với form đặt hàng, quantity=abc cần bị từ chối trước khi ghi. Truy vấn tham số giúp truyền giá trị tách khỏi cấu trúc truy vấn. Phản hồi nên nói rõ trường nào cần sửa."
          }
        ]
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
    ],
    "units": [
      {
        "title": "1. JavaScript nâng cao",
        "sections": [
          {
            "heading": "Xử lý và tổ chức dữ liệu",
            "text": "map biến đổi từng phần tử, filter giữ mục đạt điều kiện, reduce gom nhiều mục thành một giá trị. Ví dụ lọc giỏ chỉ giữ mục còn hàng, map thành các dòng hiển thị, reduce tính tổng. Prototype tham gia tra cứu thuộc tính hoặc phương thức khi object không có trực tiếp. Module import và export kết nối phần mã ở các tệp."
          },
          {
            "heading": "Promise, Fetch và tầng trình duyệt",
            "text": "Promise thể hiện kết quả sẽ có. Promise.all chờ mọi tác vụ thành công và giữ thứ tự đầu vào. Fetch nhận Response ngay cả khi HTTP trả 404, nên kiểm tra response.ok rồi mới dùng dữ liệu. CORS liên quan quyền trình duyệt cho phép đọc phản hồi khác origin. Storage, geolocation, bản đồ và biểu đồ là các cách dùng API cho trải nghiệm và trình bày dữ liệu."
          }
        ]
      },
      {
        "title": "2. React và vòng đời giao diện",
        "sections": [
          {
            "heading": "Từ props đến render",
            "text": "JSX mô tả giao diện. Props truyền dữ liệu từ cha, state giữ phần thay đổi của component. Với input được điều khiển, value đến từ state và onChange cập nhật qua setter. Điều kiện chọn phần giao diện cần hiển thị. Dùng key ổn định để React nhận đúng mục khi danh sách đổi thứ tự."
          },
          {
            "heading": "Effect, điều hướng và trạng thái chung",
            "text": "Effect dùng để đồng bộ với hệ thống bên ngoài, chẳng hạn đăng ký sự kiện. Nếu effect đăng ký listener, cleanup cần gỡ listener khi thích hợp. Router ánh xạ URL với màn hình. Context truyền dữ liệu qua cây. Reducer tính state mới từ action. Redux tổ chức cập nhật trạng thái chung qua store, action và reducer. Build đóng gói tài nguyên để triển khai."
          }
        ]
      }
    ]
  }
};