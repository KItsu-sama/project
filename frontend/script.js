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

// Phần ĐÚNG/SAI BẢNG (một câu lớn chứa 4 câu nhỏ, hiển thị dưới dạng bảng 3 cột)
const PART_TABLE_QUESTIONS = [
    {
        id: "T-1",
        part: "table",
        partLabel: "Phần Đúng/Sai (Bảng)",
        type: "table",
        title: "Câu 1: Xác định tính đúng sai của các nhận xét sau",
        rows: [
            { statement: "Nhận xét số 1 về lịch sử", answer: true },
            { statement: "Nhận xét số 2 về lịch sử", answer: false },
            { statement: "Nhận xét số 3 về lịch sử", answer: true },
            { statement: "Nhận xét số 4 về lịch sử", answer: false },
        ]
    },
    {
        id: "T-2",
        part: "table",
        partLabel: "Phần Đúng/Sai (Bảng)",
        type: "table",
        title: "Câu 2: Xác định tính đúng sai của các diễn biến sau",
        rows: [
            { statement: "Diễn biến số 1 liên quan đến cách mạng", answer: false },
            { statement: "Diễn biến số 2 liên quan đến đế quốc", answer: true },
            { statement: "Diễn biến số 3 liên quan đến tư bản", answer: true },
            { statement: "Diễn biến số 4 liên quan đến phong kiến", answer: false },
        ]
    }
];

// All questions combined for easy access
const ALL_QUESTIONS = [...PART_I_QUESTIONS, ...PART_TABLE_QUESTIONS, ...PART_III_QUESTIONS];

// Part configuration
const PARTS = {
    part1: { label: "Phần I: Trắc nghiệm", questions: PART_I_QUESTIONS, count: 12 },
    part2: { label: "Phần II: Đúng/Sai", questions: PART_TABLE_QUESTIONS, count: PART_TABLE_QUESTIONS.length },
    part3: { label: "Phần III: Tự luận", questions: PART_III_QUESTIONS, count: 2 },
    all: { label: "Tất cả", questions: [...PART_I_QUESTIONS, ...PART_TABLE_QUESTIONS, ...PART_III_QUESTIONS], count: 16 }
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
    questionCard: document.querySelector('.question-card'),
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
    newPartBtn: document.getElementById('newPartBtn'),
    backBtn: document.getElementById('backBtn'),
    toast: document.getElementById('toast'),
    toastText: document.getElementById('toastText')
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
            ...shuffleArray([...PART_TABLE_QUESTIONS]),
            ...shuffleArray([...PART_III_QUESTIONS])
        ];
    }
    const partQuestions = PARTS[partKey].questions;
    // Shuffle questions for variety
    return shuffleArray([...partQuestions]);
}

// Cubic-bezier ease-out mirroring --ease-out (0.23, 1, 0.32, 1)
function cubicBezier(x1, y1, x2, y2) {
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;

    function sampleCurveDerivativeX(t) {
        return (3 * ax * t + 2 * bx) * t + cx;
    }
    function sampleCurveX(t) {
        return (ax * t + bx) * t * t + cx * t;
    }
    function sampleCurveY(t) {
        return (ay * t + by) * t * t + cy * t;
    }
    function solveCurveX(x) {
        let t0 = 0;
        let t1 = 1;
        let t2 = x;
        let x2;
        let d2;
        while (t0 < t1) {
            x2 = sampleCurveX(t2) - x;
            if (Math.abs(x2) < 1e-3) return t2;
            d2 = sampleCurveDerivativeX(t2);
            if (Math.abs(d2) < 1e-6) break;
            t2 -= x2 / d2;
            if (t2 < t0 || t2 > t1) break;
        }
        while (t0 < t1) {
            t2 = (t0 + t1) * 0.5;
            x2 = sampleCurveX(t2) - x;
            if (Math.abs(x2) < 1e-3) return t2;
            if (x2 > 0) t1 = t2; else t0 = t2;
        }
        return t2;
    }
    return t => sampleCurveY(solveCurveX(t));
}

const easeOut = cubicBezier(0.23, 1, 0.32, 1);

/**
 * Animate a text count-up from `from` to `to` over `duration` ms.
 * `formatter` turns the number into the rendered text (e.g. v => v + '%').
 */
function countUp(element, from, to, duration = 300, formatter = String) {
    const start = performance.now();
    function tick(now) {
        let t = (now - start) / duration;
        if (t > 1) t = 1;
        const value = Math.round(from + (to - from) * easeOut(t));
        element.textContent = formatter(value);
        if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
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

function showScreen(screen, onComplete) {
    const current = document.querySelector('.screen:not([hidden])');
    if (current && current !== screen) {
        current.classList.add('screen-exit');
        current.addEventListener('transitionend', function onExitEnd() {
            current.removeEventListener('transitionend', onExitEnd);
            current.setAttribute('hidden', '');
            current.classList.remove('screen-exit');
            enterScreen();
        }, { once: true });
        return;
    }
    enterScreen();

    function enterScreen() {
        screen.removeAttribute('hidden');
        screen.classList.add('screen-enter');
        // Force reflow then kick into active state
        requestAnimationFrame(() => {
            screen.classList.add('screen-enter-active');
            screen.addEventListener('transitionend', function onEnterEnd() {
                screen.removeEventListener('transitionend', onEnterEnd);
                screen.classList.remove('screen-enter', 'screen-enter-active');
            }, { once: true });
        });
        if (onComplete) onComplete();
    }
}

function updateProgress() {
    const progress = ((state.currentIndex) / state.questions.length) * 100;
    elements.progressFill.style.transform = 'scaleX(' + progress / 100 + ')';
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

    // Crossfade the whole question content on change
    elements.questionCard.classList.add('question-switching');

    requestAnimationFrame(() => {
        elements.questionText.textContent = q.type === 'table' ? q.title : q.question;

        // Hide feedback and reset buttons
        elements.feedback.setAttribute('hidden', '');
        elements.submitBtn.removeAttribute('hidden');
        elements.nextBtn.setAttribute('hidden', '');

    if (q.type === 'table') {
        renderTableQuestion(q);
        elements.submitBtn.disabled = !tableAnswersComplete();
        elements.questionCard.classList.remove('question-switching');
        return;
    }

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

    elements.submitBtn.disabled = true;
    elements.questionCard.classList.remove('question-switching');
    });
}

function renderTableQuestion(q) {
    elements.optionsContainer.innerHTML = '';
    const table = document.createElement('table');
    table.className = 'table-quiz';
    table.innerHTML = `
        <thead>
            <tr>
                <th style="text-align:left">Nội dung</th>
                <th style="text-align:center">Đúng</th>
                <th style="text-align:center">Sai</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    const tbody = table.querySelector('tbody');
    q.rows.forEach((row, ri) => {
        const tr = document.createElement('tr');
        const tdContent = document.createElement('td');
        tdContent.textContent = (ri + 1) + ". " + row.statement;
        const tdTrue = document.createElement('td');
        tdTrue.style.textAlign = 'center';
        const tdFalse = document.createElement('td');
        tdFalse.style.textAlign = 'center';
        const inputTrue = document.createElement('input');
        inputTrue.type = 'radio';
        inputTrue.name = 'table-' + q.id + '-' + ri;
        inputTrue.value = 'true';
        inputTrue.dataset.row = ri;
        inputTrue.className = 'table-input';
        inputTrue.addEventListener('change', () => { elements.submitBtn.disabled = !tableAnswersComplete(); });
        const inputFalse = document.createElement('input');
        inputFalse.type = 'radio';
        inputFalse.name = 'table-' + q.id + '-' + ri;
        inputFalse.value = 'false';
        inputFalse.dataset.row = ri;
        inputFalse.className = 'table-input';
        inputFalse.addEventListener('change', () => { elements.submitBtn.disabled = !tableAnswersComplete(); });
        tdTrue.appendChild(inputTrue);
        tdFalse.appendChild(inputFalse);
        tr.appendChild(tdContent);
        tr.appendChild(tdTrue);
        tr.appendChild(tdFalse);
        tbody.appendChild(tr);
    });
    elements.optionsContainer.appendChild(table);
}

function tableAnswersComplete() {
    const inputs = document.querySelectorAll('.table-input');
    const answered = new Set();
    inputs.forEach(inp => { if (inp.checked) answered.add(inp.dataset.row); });
    const q = state.questions[state.currentIndex];
    return q && answered.size === q.rows.length;
}

function getTableUserAnswers() {
    const q = state.questions[state.currentIndex];
    const answers = {};
    document.querySelectorAll('.table-input').forEach(inp => {
        if (inp.checked) answers[inp.dataset.row] = inp.value === 'true';
    });
    return { q, answers };
}

function selectOption(optionEl) {
    // Prevent changing selection after answer is submitted
    if (optionEl.classList.contains('disabled')) return;

    document.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
    optionEl.classList.add('selected');
    optionEl.querySelector('.option-input').checked = true;
    elements.submitBtn.disabled = false;

    // Letter pop micro-feedback on select
    const letter = optionEl.querySelector('.option-letter');
    if (letter) {
        letter.classList.add('pop');
        setTimeout(() => letter.classList.remove('pop'), 140);
    }
}

function checkAnswer() {
    const q = state.questions[state.currentIndex];
    elements.submitBtn.setAttribute('aria-busy', 'true');

    // Table Đúng/Sa i question type
    if (q.type === 'table') {
        const { answers } = getTableUserAnswers();
        let answeredRows = 0;
        const rows = elements.optionsContainer.querySelectorAll('tbody tr');
        q.rows.forEach((row, ri) => {
            const tr = rows[ri];
            if (!tr) return;
            const userVal = answers[ri];
            if (userVal === undefined) return;
            answeredRows++;
            const isCorrect = userVal === row.answer;
            tr.classList.add(isCorrect ? 'correct' : 'incorrect');
            const cell = tr.children[userVal ? 1 : 2];
            if (cell) cell.classList.add(isCorrect ? 'correct' : 'incorrect');
        });
        if (answeredRows < q.rows.length) return;

        const correctCount = Object.values(answers).filter((v, ri) => v === q.rows[ri].answer).length;
        state.score.correct += correctCount;
        state.score.incorrect += (q.rows.length - correctCount);
        showFeedback(correctCount > 0, q.explanation || `Bạn đúng ${correctCount}/${q.rows.length} nhận xét.`);

        state.answers[state.currentIndex] = {
            question: q,
            userAnswer: answers,
            correctAnswer: q.rows.map(r => r.answer),
            isCorrect: correctCount === q.rows.length,
            correctCount,
            totalRows: q.rows.length
        };

        elements.submitBtn.setAttribute('hidden', '');
        elements.nextBtn.removeAttribute('hidden');
        updateProgress();
        elements.submitBtn.removeAttribute('aria-busy');
        return;
    }

    const selected = document.querySelector('.option.selected');
    if (!selected) return;
    const userAnswer = parseInt(selected.dataset.originalIndex);
    const isCorrect = userAnswer === q.correctAnswer;

    // Mark correct/incorrect
    document.querySelectorAll('.option').forEach(el => {
        el.classList.add('disabled');
        const origIdx = parseInt(el.dataset.originalIndex);
        const isCorrectAns = origIdx === q.correctAnswer;
        const isUserWrong = origIdx === userAnswer && !isCorrect;

        if (isCorrectAns) {
            el.classList.add('correct');
        } else if (isUserWrong) {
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
    elements.submitBtn.removeAttribute('aria-busy');
}

function showFeedback(correct, explanation) {
    elements.feedback.removeAttribute('hidden');
    elements.feedback.className = 'feedback ' + (correct ? 'correct' : 'incorrect');
    elements.feedbackIcon.textContent = correct ? '✓' : '✗';
    elements.feedbackText.textContent = correct ? 'Đúng!' : 'Sai!';
    elements.feedbackExplanation.textContent = explanation;

    // Reset then apply the show class so the entrance transition plays every time
    elements.feedback.classList.remove('show');
    requestAnimationFrame(() => {
        elements.feedback.classList.add('show');
    });
}

function showToast(message, kind = 'info') {
    elements.toastText.textContent = message;
    elements.toast.className = 'toast show ' + kind;
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        elements.toast.className = 'toast';
    }, 4000);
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

    // Count-up stat values, staggered 60ms apart
    const statRows = [
        [elements.finalCorrect, state.score.correct],
        [elements.finalIncorrect, state.score.incorrect],
        [elements.finalTotal, total]
    ];
    statRows.forEach(([el, value], index) => {
        setTimeout(() => countUp(el, 0, value, 300), index * 60);
    });

    // Set score circle — animate the reveal on results entry
    const circumference = 2 * Math.PI * 70; // r=70
    const offset = circumference - (percentage / 100) * circumference;
    const progressCircle = elements.scoreCircle.querySelector('.progress-circle');
    if (progressCircle) {
        progressCircle.style.strokeDashoffset = circumference; // start: empty
        elements.scorePercentage.textContent = '0%';
        requestAnimationFrame(() => {
            progressCircle.style.strokeDashoffset = offset;
        });
        countUp(elements.scorePercentage, 0, percentage, 300, v => v + '%');
    }

    // Render review list
    elements.reviewList.innerHTML = '';
    state.answers.forEach((answer, idx) => {
        if (!answer) return;
        const q = answer.question;
        const item = document.createElement('div');
        item.className = 'review-item';

        let userOpt, correctOpt;
        if (q.type === 'table') {
            const userRows = Object.entries(answer.userAnswer).map(([ri, v]) => (v ? "Đúng" : "Sai") + " (dòng " + (parseInt(ri) + 1) + ")").join(", ");
            const correctRows = q.rows.map((r, ri) => (r.answer ? "Đúng" : "Sai") + " (dòng " + (ri + 1) + ")").join(", ");
            userOpt = userRows || "Chưa trả lời";
            correctOpt = correctRows;
        } else {
            userOpt = answer.userAnswer >= 0 ? q.options[answer.userAnswer] : 'Chưa trả lời';
            correctOpt = q.options[answer.correctAnswer];
        }

        item.innerHTML = `
            <div class="review-header">
                <span class="review-number">Câu ${idx + 1}</span>
                <span class="review-category" style="background: var(--accent-primary-light); color: var(--accent-primary);">${q.partLabel}</span>
            </div>
            <p class="review-question">${q.type === 'table' ? q.title : q.question}</p>
            <div class="review-answer">
                <span class="review-user-answer ${answer.isCorrect ? 'correct' : ''}">Đáp án của bạn: ${userOpt}</span>
                ${!answer.isCorrect ? `<span class="review-correct-answer">Đáp án đúng: ${correctOpt}</span>` : ''}
                ${answer.correctCount !== undefined ? `<span class="review-correct-answer">Đúng ${answer.correctCount}/${answer.totalRows} nhận xét</span>` : ''}
            </div>
        `;
        elements.reviewList.appendChild(item);
    });

    showScreen(elements.resultsScreen);
    showToast('Hoàn thành! Bạn đúng ' + state.score.correct + '/' + state.questions.length + ' câu.');
}

function resetQuiz() {
    // Stop any existing timer
    stopTimer();
    elements.startBtn.setAttribute('aria-busy', 'true');

    // Read timer setting
    const timerValue = parseInt(elements.timerSelect.dataset.value);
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
    elements.startBtn.removeAttribute('aria-busy');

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
    const toggle = elements.themeToggle;
    const outgoing = state.theme === 'light'
        ? toggle.querySelector('.icon-sun')
        : toggle.querySelector('.icon-moon');
    const incoming = state.theme === 'light'
        ? toggle.querySelector('.icon-moon')
        : toggle.querySelector('.icon-sun');

    // Outgoing icon fades + rotates out
    outgoing.classList.add('icon-exit');

    // Incoming icon fades + rotates in on the next frame
    requestAnimationFrame(() => {
        incoming.classList.add('icon-enter');
    });

    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('historyQuizTheme', state.theme);

    // Let the icons settle to their final theme state
    setTimeout(() => {
        outgoing.classList.remove('icon-exit');
        incoming.classList.remove('icon-enter');
    }, 300);
}

// ========================================
// Custom select dropdowns
// ========================================

function openSelect(selectEl) {
    document.querySelectorAll('.custom-select').forEach(s => {
        if (s !== selectEl) closeSelect(s);
    });

    const list = selectEl.querySelector('.select-list');
    const trigger = selectEl.querySelector('.select-trigger');
    const chevron = selectEl.querySelector('.select-chevron');

    list.classList.add('open');
    if (chevron) chevron.classList.add('rotate');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');

    // Stagger option entrance: each option fades/slides in 80ms after the previous,
    // starting at 80ms so the first choice appears alongside the dropdown shape
    const options = list.querySelectorAll('.select-option');
    options.forEach((opt, index) => {
        opt.style.transitionDelay = `${(index + 1) * 80}ms`;
    });

    // Clear entry delays once all options have finished entering so hover stays crisp
    const lastFinishMs = options.length * 80 + 200;
    setTimeout(() => {
        options.forEach(opt => { opt.style.transitionDelay = ''; });
    }, lastFinishMs);
}

function closeSelect(selectEl) {
    const list = selectEl.querySelector('.select-list');
    const trigger = selectEl.querySelector('.select-trigger');
    const chevron = selectEl.querySelector('.select-chevron');

    list.classList.remove('open');
    if (chevron) chevron.classList.remove('rotate');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');

    const options = list.querySelectorAll('.select-option');
    options.forEach(opt => { opt.style.transitionDelay = ''; });
}

function initCustomSelect(selectEl) {
    const trigger = selectEl.querySelector('.select-trigger');
    const list = selectEl.querySelector('.select-list');

    trigger.addEventListener('click', () => {
        const isOpen = list.classList.contains('open');
        isOpen ? closeSelect(selectEl) : openSelect(selectEl);
    });

    selectEl.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSelect(selectEl);
            trigger.focus();
        }
    });

    selectEl.querySelectorAll('.select-option').forEach(option => {
        option.addEventListener('click', () => {
            selectEl.setAttribute('data-value', option.dataset.value);
            selectEl.querySelector('.select-value').textContent = option.textContent;
            selectEl.querySelectorAll('.select-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            closeSelect(selectEl);
            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        });
    });
}

function closeSelectsOnClickOutside(e) {
    if (!e.target.closest('.custom-select')) {
        document.querySelectorAll('.custom-select').forEach(closeSelect);
    }
}

document.addEventListener('click', closeSelectsOnClickOutside);

// ========================================
// Event Listeners
// ========================================

elements.themeToggle.addEventListener('click', toggleTheme);

elements.partSelect.addEventListener('change', (e) => {
    state.currentPart = e.target.dataset.value;
});

elements.startBtn.addEventListener('click', resetQuiz);

elements.submitBtn.addEventListener('click', checkAnswer);

elements.nextBtn.addEventListener('click', nextQuestion);

elements.retryBtn.addEventListener('click', resetQuiz);

elements.newPartBtn.addEventListener('click', startNewPart);
elements.backBtn.addEventListener('click', startNewPart);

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
initCustomSelect(elements.partSelect);
initCustomSelect(elements.timerSelect);