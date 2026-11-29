window.SCENARIOS=[
  {
    "id": 449,
    "chapter": "web",
    "topic": "Tổng quan Web",
    "question": "Mở /shop?q=ao#reviews. Máy chủ thấy phần nào?",
    "options": [
      "Chỉ #reviews",
      "/shop#reviews",
      "/shop?q=ao",
      "Luôn thấy cả ba phần"
    ],
    "answer": "C",
    "explain": "Trình duyệt giữ fragment để cuộn. Path và query được gửi đi.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 450,
    "chapter": "html",
    "topic": "HTML",
    "question": "Form GET có input name=q value=ao và input name=p value=2 disabled. Dữ liệu gửi là gì?",
    "options": [
      "p=2",
      "q=ao",
      "q=ao và p=2",
      "Không có trường nào"
    ],
    "answer": "B",
    "explain": "Trường disabled bị bỏ qua. Trường q có name và đang hoạt động.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 451,
    "chapter": "css",
    "topic": "CSS",
    "question": "Một giá nằm trong .card > .inner > .price. Selector nào khớp?",
    "options": [
      ".card > .price",
      ".card.price",
      ".inner.price",
      ".card .price"
    ],
    "answer": "D",
    "explain": "Khoảng trắng chọn hậu duệ ở nhiều cấp.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 452,
    "chapter": "js",
    "topic": "JavaScript",
    "question": "const a=[1]; const b=a; const n=b.push(2). a và n lần lượt là gì?",
    "options": [
      "[1,2] và 2",
      "[1] và 2",
      "[1,2] và undefined",
      "[1] và [1,2]"
    ],
    "answer": "A",
    "explain": "b và a trỏ cùng mảng. push sửa mảng rồi trả độ dài mới.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 453,
    "chapter": "front",
    "topic": "Frontend nâng cao",
    "question": "Màn hình nhỏ cần một thẻ mỗi hàng, từ md cần hai thẻ mỗi hàng. Chọn lớp nào?",
    "options": [
      "col-6 col-md-12",
      "col-12 col-md-6",
      "container-fluid",
      "col-md-12"
    ],
    "answer": "B",
    "explain": "Từ md, sáu trong mười hai cột cho bề rộng một nửa.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 454,
    "chapter": "mvc",
    "topic": "ASP.NET MVC",
    "question": "POST Edit nhận giá không hợp lệ. Luồng nào đúng?",
    "options": [
      "Lưu rồi chuyển hướng",
      "Áp migration",
      "Trả lại view kèm model và lỗi",
      "Gọi lại Edit bằng GET và bỏ dữ liệu"
    ],
    "answer": "C",
    "explain": "Trả biểu mẫu với dữ liệu người dùng đã nhập để họ sửa được lỗi.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 455,
    "chapter": "node",
    "topic": "Node.js",
    "question": "Handler đầu chạy vòng lặp CPU dài. Request kế tiếp có thể bị gì?",
    "options": [
      "Phải đợi luồng JavaScript rảnh",
      "Luôn chạy ngay nhờ listen",
      "Chuyển sang V8 khác tự động",
      "Tự đổi cổng"
    ],
    "answer": "A",
    "explain": "Tác vụ JavaScript đồng bộ nặng giữ luồng xử lý callback.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 456,
    "chapter": "php",
    "topic": "PHP",
    "question": "POST /order?page=2 kèm form quantity=3. Chọn nguồn đúng?",
    "options": [
      "Cả hai từ $_POST",
      "Cả hai từ $_GET",
      "page từ $_POST và quantity từ $_GET",
      "page từ $_GET và quantity từ $_POST"
    ],
    "answer": "D",
    "explain": "Query của URL và dữ liệu form POST là hai nguồn riêng.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  },
  {
    "id": 457,
    "chapter": "extra",
    "topic": "React",
    "question": "Component con cần hiển thị giỏ hàng từ cha và giữ riêng trạng thái mở panel. Dùng gì?",
    "options": [
      "State cho prop của cha, key cho panel",
      "Effect cho cả hai",
      "Props cho giỏ, state cho panel",
      "Router cho giỏ, JSX tĩnh cho panel"
    ],
    "answer": "C",
    "explain": "Props truyền giá trị xuống. State lưu dữ liệu do component tự quản lý.",
    "authored": true,
    "study": true,
    "level": "Vận dụng từ sơ đồ",
    "hint": "Xác định bước xử lý và luồng dữ liệu trong tình huống trước khi chọn."
  }
];window.QUESTIONS.push(...window.SCENARIOS);