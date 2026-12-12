/**
 * History Quiz - Main Application Logic (Tiếng Việt)
 * Dựa trên Đề Kiểm Tra Giữa Kì I - Môn Lịch Sử 11 - Trường THPT Nam Hà - Mã 104
 * Cấu trúc: Phần I - Trắc nghiệm (12 câu), Phần II - Đúng/Sai (16 ý), Phần III - Tự luận (2 câu)
 */

// ========================================
// Question Database - Organized by Document Parts
// ========================================

// Phần I: TRẮC NGHIỆM (12 câu - Câu 1-12 của tài liệu)
const PART_I_QUESTIONS = [
    // Câu 1: Tổ chức độc quyền
    {
        id: "I-1",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Đâu không phải một loại tổ chức độc quyền?",
        options: [
            "Syndicate",
            "Composition",
            "Cartel",
            "Trust"
        ],
        correctAnswer: 1,
        explanation: "Composition không phải là một loại tổ chức độc quyền. Các loại tổ chức độc quyền chính: Cartel, Syndicate, Trust, Concern, Konzern."
    },
    // Câu 2: Đặc điểm mới của CNTC hiện đại
    {
        id: "I-2",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Đặc điểm mới của Chủ nghĩa tư bản hiện đại là",
        options: [
            "Chủ nghĩa tư bản tự do cạnh tranh",
            "Chủ nghĩa tư bản toàn cầu hóa",
            "Chủ nghĩa tư bản độc quyền",
            "Chủ nghĩa tư bản công nghiệp"
        ],
        correctAnswer: 1,
        explanation: "Chủ nghĩa tư bản toàn cầu hóa là đặc điểm mới của CNTC hiện đại, khác với CNTC độc quyền (giai đoạn trước) và CNTC tự do cạnh tranh (giai đoạn đầu)."
    },
    // Câu 3: Biểu hiện mới tiêu biểu
    {
        id: "I-3",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Một trong những biểu hiện mới tiêu biểu của chủ nghĩa tư bản hiện đại là gì?",
        options: [
            "Sự đảm bảo công bằng tài chính và nguồn nhân lực chất lượng cao giữa các công ty lớn với các công ty nhỏ",
            "Sự kết hợp khoa học công nghệ hiện đại với những giá trị truyền thống được đề cao",
            "Sự kết hợp sức mạnh kinh tế của các tổ chức độc quyền tư nhân với sức mạnh chính trị của nhà nước tư bản",
            "Tất cả các đáp án trên"
        ],
        correctAnswer: 2,
        explanation: "Biểu hiện mới tiêu biểu của CNTC hiện đại là sự kết hợp (liên minh) giữa sức mạnh kinh tế của các tổ chức độc quyền tư nhân với sức mạnh chính trị của nhà nước tư bản - hình thành độc quyền nhà nước."
    },
    // Câu 4: Giai cấp giàu có nhưng không có quyền lực chính trị
    {
        id: "I-4",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Vào thế kỉ XVI đến đầu thế kỉ XX, giai cấp nào sau đây tuy giàu có về kinh tế nhưng không có quyền lực chính trị tương xứng trong xã hội?",
        options: [
            "Giai cấp nông dân, dân nghèo thành thị",
            "Quý tộc phong kiến, địa chủ",
            "Giai cấp tư sản và đồng minh",
            "Giai cấp công nhân, thợ thủ công"
        ],
        correctAnswer: 2,
        explanation: "Giai cấp tư sản và đồng minh trong giai đoạn này đã tích lũy được lực lượng kinh tế nhưng chưa nắm được quyền lực chính trị (do quyền lực còn thuộc về quý tộc phong kiến/nhà vua)."
    },
    // Câu 5: Kinh tế nông nghiệp Pháp giữa thế kỉ XVIII
    {
        id: "I-5",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Tình hình kinh tế nông nghiệp ở Pháp đến giữa thế kỉ XVIII, có đặc điểm là",
        options: [
            "được cơ giới hóa toàn bộ",
            "nông nghiệp phát triển nhanh chóng",
            "nông nghiệp vẫn rất lạc hậu",
            "phụ thuộc vào bên ngoài"
        ],
        correctAnswer: 2,
        explanation: "Nông nghiệp Pháp giữa thế kỉ XVIII vẫn rất lạc hậu, sản xuất thủ công, công cụ làm việc thô sơ, phương pháp canh tác lạc hậu - đây là một trong những nguyên nhân dẫn đến Cách mạng Pháp 1789."
    },
    // Câu 6: Duy tân Minh Trị
    {
        id: "I-6",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Ở châu Á, cuộc Duy tân Minh Trị bắt đầu từ năm 1868, đã đưa Nhật Bản:",
        options: [
            "Từ một nước phong kiến trở thành nước tư bản chủ nghĩa",
            "Từ một nước cộng sản chủ nghĩa trở thành một nước tư bản chủ nghĩa",
            "Từ một nước phong kiến trở thành nước vô sản chủ nghĩa",
            "Từ một nước với chế độ quân chủ lập hiến trở thành một nước với chế độ cộng hoà tổng thống"
        ],
        correctAnswer: 0,
        explanation: "Duy tân Minh Trị (1868) đã chuyển Nhật Bản từ chế độ phong kiến (Bakufu Tokugawa) sang nước tư bản chủ nghĩa hiện đại theo mô hình phương Tây."
    },
    // Câu 7: Thời kỳ xác lập CNTC
    {
        id: "I-7",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Thời kỳ xác lập chủ nghĩa tư bản là thời kỳ:",
        options: [
            "Hình thành độc quyền",
            "Áp bức bóc lột của chính quyền đối với giai cấp tư sản",
            "Áp bức đè nén của giai cấp tư sản đối với chính quyền",
            "Tự do cạnh tranh"
        ],
        correctAnswer: 3,
        explanation: "Thời kỳ xác lập CNTC (từ thế kỉ XVI đến giữa thế kỉ XIX) là thời kỳ tư bản chủ nghĩa tự do cạnh tranh, chưa hình thành độc quyền."
    },
    // Câu 8: Đẳng cấp thứ nhất xã hội Pháp
    {
        id: "I-8",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Lực lượng nào sau đây thuộc Đẳng cấp thứ nhất trong xã hội Pháp (từ cuối thế kỉ XVIII)?",
        options: [
            "Tăng lữ Giáo hội",
            "Bình dân thành thị",
            "Giai cấp tư sản",
            "Nông dân"
        ],
        correctAnswer: 0,
        explanation: "Đẳng cấp thứ nhất (Đẳng cấp Thần quyền) là Tăng lữ Giáo hội. Đẳng cấp thứ hai là Quý tộc. Đẳng cấp thứ ba bao gồm Tư sản, nông dân, công nhân..."
    },
    // Câu 9: Mục tiêu đấu tranh cách mạng tư sản
    {
        id: "I-9",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Mục tiêu đấu tranh của các cuộc cách mạng tư sản từ giữa thế kỉ XVI đến đầu thế kỉ XX là",
        options: [
            "xác lập sự thống trị của chủ nghĩa thực dân",
            "xóa bỏ ách áp bức bóc lột của phong kiến, thực dân",
            "đưa giai cấp công nhân lên nắm chính quyền",
            "xóa bỏ triệt để những mâu thuẫn trong xã hội"
        ],
        correctAnswer: 1,
        explanation: "Mục tiêu của cách mạng tư sản là xóa bỏ chế độ phong kiến, thực dân để xác lập chế độ tư bản chủ nghĩa - quyền lực của giai cấp tư sản."
    },
    // Câu 10: Đế quốc "Mặt Trời không bao giờ lặn"
    {
        id: "I-10",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Trong số các nước đế quốc, nước nào được mệnh danh là 'đế quốc mà Mặt Trời không bao giờ lặn'?",
        options: [
            "Anh",
            "Pháp",
            "Mỹ",
            "Đức"
        ],
        correctAnswer: 0,
        explanation: "Anh được mệnh danh là 'đế quốc mà Mặt Trời không bao giờ lặn' vì hệ thống thuộc địa của Anh trải rộng khắp các lục địa, luôn có mặt trời chiếu rọi vào ít nhất một thuộc địa."
    },
    // Câu 11: Chính sách cai trị hà khắc
    {
        id: "I-11",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Chính sách cai trị hà khắc của chính quốc đối với thuộc địa về kinh tế đã",
        options: [
            "tạo ra rào cản đối với sự phát triển kinh tế tư bản chủ nghĩa",
            "hình thành thị trường dân tộc thống nhất ở các nước",
            "làm suy thoái và trầm trọng hơn các ngành kinh tế",
            "thúc đẩy kinh tế tư bản chủ nghĩa phát triển mạnh mẽ"
        ],
        correctAnswer: 0,
        explanation: "Chính sách cai trị hà khắc, bóc lột của chính quốc (chế độ độc quyền thương mại, cấm công nghiệp hóa thuộc địa...) tạo ra rào cản lớn cho sự phát triển kinh tế tư bản chủ nghĩa tại các thuộc địa."
    },
    // Câu 12: Tiền đề các cuộc cách mạng tư sản
    {
        id: "I-12",
        part: "part1",
        partLabel: "Phần I: Trắc nghiệm",
        question: "Các cuộc cách mạng tư sản (giữa thế kỉ XVI đến đầu thế kỉ XX) nổ ra và thắng lợi xuất phát từ tiền đề nào sau đây?",
        options: [
            "Tiền đề về kỹ thuật",
            "Tiền đề về quân sự",
            "Tiền đề về văn hóa",
            "Tiền đề về kinh tế"
        ],
        correctAnswer: 3,
        explanation: "Các cuộc cách mạng tư sản nổ ra và thắng lợi xuất phát từ tiền đề KINH TẾ: sự phát triển của quan hệ sản xuất tư bản chủ nghĩa trong lòng xã hội phong kiến, giai cấp tư sản hình thành và lớn mạnh."
    }
];

// Phần II: ĐÚNG/SAI (16 ý - 4 câu × 4 mục a,b,c,d của tài liệu)
const PART_II_QUESTIONS = [
    // Câu 1: Bảng dữ liệu nước đế quốc và thuộc địa năm 1914 (4 mục)
    {
        id: "II-1a",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Trong số các nước được thống kê, Nga là nước có diện tích thuộc địa đứng thứ hai.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Diện tích thuộc địa: Anh 33,5; Nga 17,4; Pháp 10,6; Đức 2,9 (triệu km²). Nga đứng thứ 2 sau Anh."
    },
    {
        id: "II-1b",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Pháp có diện tích thuộc địa gấp hơn 5 lần của Đức.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1,
        explanation: "Sai. Pháp: 10,6 triệu km²; Đức: 2,9 triệu km². 10,6 / 2,9 ≈ 3,65 lần - KHÔNG gấp hơn 5 lần."
    },
    {
        id: "II-1c",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Anh là nước có hệ thống thuộc địa rộng lớn nhất thế giới.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Anh có diện tích thuộc địa 33,5 triệu km² và dân số thuộc địa 393,5 triệu - lớn nhất trong 4 nước đế quốc được thống kê và trên thế giới lúc bấy giờ."
    },
    {
        id: "II-1d",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Diện tích thuộc địa của Anh nhiều hơn cả diện tích thuộc địa của Nga, Pháp, Đức cộng lại.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Anh: 33,5 triệu km². Nga+Pháp+Đức = 17,4+10,6+2,9 = 30,9 triệu km². 33,5 > 30,9, nên diện tích thuộc địa Anh lớn hơn tổng 3 nước kia."
    },

    // Câu 2: Đoạn tư liệu về đế quốc chủ nghĩa (4 mục)
    {
        id: "II-2a",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Cuối thế kỉ XIX đầu thế kỉ XX, các nước tư bản chủ nghĩa chuyển sang giai đoạn đế quốc chủ nghĩa.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Đây là nhận định chính xác về thời kỳ hình thành đế quốc chủ nghĩa (từ cuối XIX - đầu XX)."
    },
    {
        id: "II-2b",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Các nước đế quốc xâm lược thuộc địa bằng nhiều phương thức khác nhau.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Các phương thức: quân sự (chiến tranh, cưỡng ép), chính trị (bảo hộ, hiệp định bất bình đẳng), kinh tế (đầu tư, vay nợ, kiểm soát tài nguyên), văn hóa (tôn giáo, giáo dục)..."
    },
    {
        id: "II-2c",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Chủ nghĩa đế quốc ra đời gắn liền với chính sách mở rộng và duy trì quyền kiểm soát hoặc ảnh hưởng đối với các quốc gia hay dân tộc yếu hơn ở châu Âu và châu Mỹ.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1,
        explanation: "Sai. Đế quốc chủ nghĩa xâm lược chủ yếu ở CHÂU Á, CHÂU PHI, CHÂU MỸ LATINH - các quốc gia dân tộc yếu hơn ở các lục địa này, KHÔNG phải ở châu Âu và châu Mỹ (chính là nơi các nước đế quốc nằm)."
    },
    {
        id: "II-2d",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Sử dụng sức mạnh quân sự là phương thức xâm lược thuộc địa chủ yếu của các nước tư bản châu Âu.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Vũ lực quân sự (chiến tranh xâm lược, cưỡng ép ký hiệp ước...) là phương thức chủ yếu và trực tiếp nhất để thiết lập quyền cai trị thuộc địa."
    },

    // Câu 3: Sơ đồ tiềm năng CNTC hiện đại (4 mục)
    {
        id: "II-3a",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Chủ nghĩa tư bản hiện đại có ưu thế trong việc sử dụng những thành tựu của cách mạng khoa học - kỹ thuật.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. CNTC hiện đại dẫn đầu về khoa học - công nghệ, áp dụng Cách mạng công nghiệp 4.0 vào sản xuất, tạo ưu thế cạnh tranh lớn."
    },
    {
        id: "II-3b",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Chủ nghĩa tư bản hiện đại không có bề dày kinh nghiệm và phương pháp quản lý kinh tế.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1,
        explanation: "Sai. CNTC hiện đại CÓ bề dày kinh nghiệm và phương pháp quản lý kinh tế, có nền tảng pháp chế hoàn chỉnh - đây là một trong những tiềm năng/tự biến của nó."
    },
    {
        id: "II-3c",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Chủ nghĩa tư bản hiện đại có khả năng tự điều chỉnh để tồn tại và phát triển.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Khả năng tự điều chỉnh (thông qua chính sách kinh tế, xã hội, cải cách...) là đặc điểm giúp CNTC hiện đại tồn tại và phát triển qua nhiều khủng hoảng."
    },
    {
        id: "II-3d",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Trong tương lai, các nước tư bản phát triển trở thành trung tâm kinh tế, tài chính thế giới.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Xu hướng toàn cầu hóa và vị thế của các nước tư bản phát triển (G7, OECD...) khiến chúng tiếp tục là trung tâm kinh tế, tài chính, công nghệ toàn cầu."
    },

    // Câu 4: Bức tranh biếm họa "Quyền lực các tổ chức độc quyền ở Mỹ" (4 mục)
    {
        id: "II-4a",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Hình ảnh con mãng xà khổng lồ là biểu tượng quyền lực của các tổ chức độc quyền Mỹ.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Con mãng xà (boa/rắn hùm) trên người có chữ 'monopoly' (độc quyền) là hình ảnh ẩn dụ cho quyền lực to lớn, đáng sợ của các trust/tổ chức độc quyền."
    },
    {
        id: "II-4b",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Nữ thần Tự do đại diện người dân, tinh thần Mỹ nắm quyền lực tòa nhà quốc hội Mỹ.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1,
        explanation: "Sai. Bức tranh miêu tả con mãng xà quấn vào NHÀ TRẮNG (White House - Tổng thống), không phải Quốc hội. Không có Nữ thần Tự do trong mô tả này."
    },
    {
        id: "II-4c",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Các tổ chức độc quyền Mỹ cấu kết chặt chẽ và chi phối nhà nước tư sản.",
        options: ["Đúng", "Sai"],
        correctAnswer: 0,
        explanation: "Đúng. Đây chính là nội dung cốt lõi của bức tranh biếm họa: độc quyền kinh tế (mãng xà) quấn chặt vào quyền lực chính trị (Nhà Trắng), thể hiện sự cấu kết độc quyền - nhà nước."
    },
    {
        id: "II-4d",
        part: "part2",
        partLabel: "Phần II: Đúng/Sai",
        question: "Tổ chức độc quyền không thể chi phối đến nhà nước và nhân dân Mỹ.",
        options: ["Đúng", "Sai"],
        correctAnswer: 1,
        explanation: "Sai. Ngược lại, bức tranh phản ánh thực tế tổ chức độc quyền ĐÃ chi phối được nhà nước (quấn Nhà Trắng) và đe dọa nhân dân (há miệng nuốt chửng)."
    }
];

// Phần III: TỰ LUẬN (2 câu - Câu 1-2 của tài liệu)
const PART_III_QUESTIONS = [
    {
        id: "III-1",
        part: "part3",
        partLabel: "Phần III: Tự luận",
        question: "Câu 1: Trình bày tiền đề xã hội của các cuộc cách mạng tư sản (2 điểm)",
        options: [
            "Sự hình thành và lớn mạnh của giai cấp tư sản; Sự ra đời của giai cấp công nhân; Mâu thuẫn giữa quan hệ sản xuất tư bản chủ nghĩa mọc nở với chế độ phong kiến",
            "Chỉ có sự phát triển của khoa học kỹ thuật",
            "Chỉ có sự suy yếu của nhà nước phong kiến",
            "Chỉ có vận động quần chúng nông dân"
        ],
        correctAnswer: 0,
        explanation: "Tiền đề xã hội: (1) Giai cấp tư sản hình thành, lớn mạnh về kinh tế, yêu cầu quyền lực chính trị. (2) Giai cấp công nhân ra đời, trở thành lực lượng cơ bản của cách mạng. (3) Mâu thuẫn cơ bản: QSX TBCN mọc nở trong lòng XHCN phong kiến bị kìm hãm bởi quan hệ sản xuất phong kiến."
    },
    {
        id: "III-2",
        part: "part3",
        partLabel: "Phần III: Tự luận",
        question: "Câu 2: Triết học Ánh sáng đã tác động như thế nào đến sự bùng nổ của cách mạng tư sản Pháp? (1 điểm)",
        options: [
            "Phủ nhận uy tín cho chế độ phong kiến, tuyên truyền tự do, bình đẳng, bác ái; Chuẩn bị tư tưởng cho Cách mạng Pháp 1789",
            "Tổ chức trực tiếp các cuộc khởi nghĩa",
            "Cung cấp vũ khí và quân đội cho cách mạng",
            "Thiết lập chính quyền mới sau cách mạng"
        ],
        correctAnswer: 0,
        explanation: "Triết học Ánh sáng (Voltaire, Rousseau, Montesquieu...): (1) Phê phán, bác bỏ tư tưởng thần quyền vua quyền, chế độ phong kiến. (2) Tuyên truyền tự do, bình đẳng, nhân quyền, phân quyền ba bộ. (3) Chuẩn bị điều kiện tư tưởng, lý luận cho Cách mạng Pháp bùng nổ năm 1789."
    }
];

// All questions combined for easy access
const ALL_QUESTIONS = [...PART_I_QUESTIONS, ...PART_II_QUESTIONS, ...PART_III_QUESTIONS];

// Part configuration
const PARTS = {
    part1: { label: "Phần I: Trắc nghiệm", questions: PART_I_QUESTIONS, count: 12 },
    part2: { label: "Phần II: Đúng/Sai", questions: PART_II_QUESTIONS, count: 16 },
    part3: { label: "Phần III: Tự luận", questions: PART_III_QUESTIONS, count: 2 },
    all: { label: "Tất cả", questions: [...PART_I_QUESTIONS, ...PART_II_QUESTIONS, ...PART_III_QUESTIONS], count: 30 }
};

// ========================================
// Application State
// ========================================

const state = {
    currentPart: 'part1',
    questions: [],
    currentIndex: 0,
    answers: [],
    score: { correct: 0, incorrect: 0 },
    theme: 'light',
    timerEnabled: false,
    timerDuration: 2700, // 45 minutes in seconds
    timeRemaining: 0,
    timerInterval: null
};

// ========================================
// DOM Elements
// ========================================

const elements = {
    themeToggle: document.getElementById('themeToggle'),
    startScreen: document.getElementById('startScreen'),
    quizScreen: document.getElementById('quizScreen'),
    resultsScreen: document.getElementById('resultsScreen'),
    partSelect: document.getElementById('partSelect'),
    timerSelect: document.getElementById('timerSelect'),
    startBtn: document.getElementById('startBtn'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    timerDisplay: document.getElementById('timerDisplay'),
    timerValue: document.getElementById('timerValue'),
    correctCount: document.getElementById('correctCount'),
    incorrectCount: document.getElementById('incorrectCount'),
    questionCategory: document.getElementById('questionCategory'),
    questionDifficulty: document.getElementById('questionDifficulty'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    feedback: document.getElementById('feedback'),
    feedbackIcon: document.getElementById('feedbackIcon'),
    feedbackText: document.getElementById('feedbackText'),
    feedbackExplanation: document.getElementById('feedbackExplanation'),
    submitBtn: document.getElementById('submitBtn'),
    nextBtn: document.getElementById('nextBtn'),
    scoreCircle: document.getElementById('scoreCircle'),
    scorePercentage: document.getElementById('scorePercentage'),
    finalCorrect: document.getElementById('finalCorrect'),
    finalIncorrect: document.getElementById('finalIncorrect'),
    finalTotal: document.getElementById('finalTotal'),
    reviewList: document.getElementById('reviewList'),
    retryBtn: document.getElementById('retryBtn'),
    newPartBtn: document.getElementById('newPartBtn')
};

// ========================================
// Utility Functions
// ========================================

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getQuestionsForPart(partKey) {
    if (partKey === 'all') {
        // Keep order: Part I → Part II → Part III, shuffle within each part
        return [
            ...shuffleArray([...PART_I_QUESTIONS]),
            ...shuffleArray([...PART_II_QUESTIONS]),
            ...shuffleArray([...PART_III_QUESTIONS])
        ];
    }
    const partQuestions = PARTS[partKey].questions;
    // Shuffle questions for variety
    return shuffleArray([...partQuestions]);
}

// ========================================
// Timer Functions
// ========================================

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimerDisplay() {
    if (!state.timerEnabled) return;

    elements.timerValue.textContent = formatTime(state.timeRemaining);

    // Warning state when < 5 minutes
    if (state.timeRemaining < 300) {
        elements.timerDisplay.classList.add('warning');
    } else {
        elements.timerDisplay.classList.remove('warning');
    }
}

function startTimer() {
    if (!state.timerEnabled) {
        elements.timerDisplay.setAttribute('hidden', '');
        return;
    }

    // Load from sessionStorage if available (for refresh recovery)
    const savedTime = sessionStorage.getItem('historyQuizTimeRemaining');
    const savedStart = sessionStorage.getItem('historyQuizTimerStart');

    if (savedTime && savedStart) {
        const elapsed = Math.floor((Date.now() - parseInt(savedStart)) / 1000);
        state.timeRemaining = Math.max(0, parseInt(savedTime) - elapsed);
    } else {
        state.timeRemaining = state.timerDuration;
    }

    elements.timerDisplay.removeAttribute('hidden');
    updateTimerDisplay();

    // Save start time
    sessionStorage.setItem('historyQuizTimerStart', Date.now().toString());
    sessionStorage.setItem('historyQuizTimeRemaining', state.timeRemaining.toString());

    state.timerInterval = setInterval(() => {
        state.timeRemaining--;
        updateTimerDisplay();
        sessionStorage.setItem('historyQuizTimeRemaining', state.timeRemaining.toString());

        if (state.timeRemaining <= 0) {
            handleTimerExpiry();
        }
    }, 1000);
}

function stopTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
    sessionStorage.removeItem('historyQuizTimerStart');
    sessionStorage.removeItem('historyQuizTimeRemaining');
    elements.timerDisplay.setAttribute('hidden', '');
    elements.timerDisplay.classList.remove('warning');
}

function handleTimerExpiry() {
    stopTimer();

    // Auto-submit current question if not answered
    const selected = document.querySelector('.option.selected');
    if (selected && !elements.submitBtn.hidden) {
        checkAnswer();
    } else if (!elements.submitBtn.hidden) {
        // No answer selected - mark as incorrect
        const q = state.questions[state.currentIndex];
        state.score.incorrect++;
        state.answers[state.currentIndex] = {
            question: q,
            userAnswer: -1,
            correctAnswer: q.correctAnswer,
            isCorrect: false
        };
    }

    // Brief pause then show results
    setTimeout(() => {
        showResults();
    }, 1500);
}

function showScreen(screen) {
    [elements.startScreen, elements.quizScreen, elements.resultsScreen].forEach(s => s.setAttribute('hidden', ''));
    screen.removeAttribute('hidden');
}

function updateProgress() {
    const progress = ((state.currentIndex) / state.questions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = `Câu ${state.currentIndex} của ${state.questions.length}`;
    elements.correctCount.textContent = `✓ ${state.score.correct}`;
    elements.incorrectCount.textContent = `✗ ${state.score.incorrect}`;
}

function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    elements.questionCategory.textContent = q.partLabel;
    elements.questionDifficulty.textContent = '';
    elements.questionDifficulty.style.background = 'transparent';

    elements.questionText.textContent = q.question;

    // Shuffle options
    const optionIndices = shuffleArray(q.options.map((_, i) => i));
    const shuffledOptions = optionIndices.map(i => ({ text: q.options[i], originalIndex: i }));

    elements.optionsContainer.innerHTML = '';
    shuffledOptions.forEach((opt, idx) => {
        const optionEl = document.createElement('label');
        optionEl.className = 'option';
        optionEl.dataset.index = idx;
        optionEl.dataset.originalIndex = opt.originalIndex;

        optionEl.innerHTML = `
            <input type="radio" name="answer" class="option-input" value="${opt.originalIndex}" aria-label="Đáp án ${String.fromCharCode(65 + idx)}">
            <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="option-label">${opt.text}</span>
        `;

        optionEl.addEventListener('click', () => selectOption(optionEl));
        elements.optionsContainer.appendChild(optionEl);
    });

    // Hide feedback and reset buttons
    elements.feedback.setAttribute('hidden', '');
    elements.submitBtn.removeAttribute('hidden');
    elements.nextBtn.setAttribute('hidden', '');
    elements.submitBtn.disabled = true;
}

function selectOption(optionEl) {
    // Prevent changing selection after answer is submitted
    if (optionEl.classList.contains('disabled')) return;

    document.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
    optionEl.classList.add('selected');
    optionEl.querySelector('.option-input').checked = true;
    elements.submitBtn.disabled = false;
}

function checkAnswer() {
    const selected = document.querySelector('.option.selected');
    if (!selected) return;

    const q = state.questions[state.currentIndex];
    const userAnswer = parseInt(selected.dataset.originalIndex);
    const isCorrect = userAnswer === q.correctAnswer;

    // Mark correct/incorrect
    document.querySelectorAll('.option').forEach(el => {
        el.classList.add('disabled');
        const origIdx = parseInt(el.dataset.originalIndex);
        if (origIdx === q.correctAnswer) {
            el.classList.add('correct');
        } else if (origIdx === userAnswer && !isCorrect) {
            el.classList.add('incorrect');
        }
    });

    // Update score
    if (isCorrect) {
        state.score.correct++;
        showFeedback(true, q.explanation);
    } else {
        state.score.incorrect++;
        showFeedback(false, q.explanation);
    }

    state.answers[state.currentIndex] = {
        question: q,
        userAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect
    };

    elements.submitBtn.setAttribute('hidden', '');
    elements.nextBtn.removeAttribute('hidden');
    updateProgress();
}

function showFeedback(correct, explanation) {
    elements.feedback.removeAttribute('hidden');
    elements.feedback.className = 'feedback ' + (correct ? 'correct' : 'incorrect');
    elements.feedbackIcon.textContent = correct ? '✓' : '✗';
    elements.feedbackText.textContent = correct ? 'Đúng!' : 'Sai!';
    elements.feedbackExplanation.textContent = explanation;
}

function nextQuestion() {
    state.currentIndex++;
    if (state.currentIndex < state.questions.length) {
        renderQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    stopTimer();

    const total = state.questions.length;
    const percentage = Math.round((state.score.correct / total) * 100);

    elements.scorePercentage.textContent = `${percentage}%`;
    elements.finalCorrect.textContent = state.score.correct;
    elements.finalIncorrect.textContent = state.score.incorrect;
    elements.finalTotal.textContent = total;

    // Animate score circle
    const circumference = 2 * Math.PI * 70; // r=70
    const offset = circumference - (percentage / 100) * circumference;
    const progressCircle = elements.scoreCircle.querySelector('.progress-circle');
    if (progressCircle) {
        progressCircle.style.strokeDashoffset = offset;
    }

    // Render review list
    elements.reviewList.innerHTML = '';
    state.answers.forEach((answer, idx) => {
        if (!answer) return;
        const q = answer.question;
        const item = document.createElement('div');
        item.className = 'review-item';

        const userOpt = answer.userAnswer >= 0 ? q.options[answer.userAnswer] : 'Chưa trả lời';
        const correctOpt = q.options[answer.correctAnswer];

        item.innerHTML = `
            <div class="review-header">
                <span class="review-number">Câu ${idx + 1}</span>
                <span class="review-category" style="background: var(--accent-primary-light); color: var(--accent-primary);">${q.partLabel}</span>
            </div>
            <p class="review-question">${q.question}</p>
            <div class="review-answer">
                <span class="review-user-answer ${answer.isCorrect ? 'correct' : ''}">Đáp án của bạn: ${userOpt}</span>
                ${!answer.isCorrect ? `<span class="review-correct-answer">Đáp án đúng: ${correctOpt}</span>` : ''}
            </div>
        `;
        elements.reviewList.appendChild(item);
    });

    showScreen(elements.resultsScreen);
}

function resetQuiz() {
    // Stop any existing timer
    stopTimer();

    // Read timer setting
    const timerValue = parseInt(elements.timerSelect.value);
    state.timerEnabled = timerValue > 0;
    state.timerDuration = timerValue;
    state.timeRemaining = timerValue;

    state.currentIndex = 0;
    state.answers = [];
    state.score = { correct: 0, incorrect: 0 };
    state.questions = getQuestionsForPart(state.currentPart);

    if (state.questions.length === 0) {
        alert('Không có câu hỏi cho phần này.');
        return;
    }

    renderQuestion();
    updateProgress();
    showScreen(elements.quizScreen);

    // Start timer if enabled
    if (state.timerEnabled) {
        startTimer();
    }
}

function startNewPart() {
    stopTimer();
    showScreen(elements.startScreen);
}

// ========================================
// Theme Management
// ========================================

function initTheme() {
    const savedTheme = localStorage.getItem('historyQuizTheme') || 'light';
    state.theme = savedTheme;
    document.documentElement.setAttribute('data-theme', state.theme);
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('historyQuizTheme', state.theme);
}

// ========================================
// Event Listeners
// ========================================

elements.themeToggle.addEventListener('click', toggleTheme);

elements.partSelect.addEventListener('change', (e) => {
    state.currentPart = e.target.value;
});

elements.startBtn.addEventListener('click', resetQuiz);

elements.submitBtn.addEventListener('click', checkAnswer);

elements.nextBtn.addEventListener('click', nextQuestion);

elements.retryBtn.addEventListener('click', resetQuiz);

elements.newPartBtn.addEventListener('click', startNewPart);

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (elements.quizScreen.hidden) return;

    if (e.key >= '1' && e.key <= '4') {
        const idx = parseInt(e.key) - 1;
        const options = document.querySelectorAll('.option');
        if (options[idx] && !options[idx].classList.contains('disabled')) {
            selectOption(options[idx]);
        }
    }

    if (e.key === 'Enter' || e.key === ' ') {
        if (!elements.submitBtn.hidden && !elements.submitBtn.disabled) {
            checkAnswer();
        } else if (!elements.nextBtn.hidden) {
            nextQuestion();
        }
    }
});

// ========================================
// Initialize
// ========================================

initTheme();