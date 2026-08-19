export const INITIAL_PROFILE = {
  name: "Chidimma Adeleke",
  matricNo: "NOU202310892",
  faculty: "Sciences",
  department: "Computer Science",
  level: "300 Level",
  studyCentre: "Lagos Model Study Centre (Victoria Island)",
  email: "c.adeleke@student.noun.edu.ng",
  phone: "+234 803 123 4567",
  cgpa: "4.35 / 5.00",
  totalCredits: 68,
  studyStreak: 12, // in days
  quizzesCompleted: 24,
  tmasSubmitted: 9,
  tmasTotal: 12,
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
};

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 1,
    title: "TMA 1 Portal Is Now Open!",
    category: "Academic",
    date: "2025-02-15",
    content: "Tutor-Marked Assignment 1 (TMA 1) for 2025_1 Semester is now active on the e-Learn portal. Ensure you attempt your quizzes early.",
    important: true
  },
  {
    id: 2,
    title: "2025_1 Semester e-Exam Draft Timetable Released",
    category: "Exams",
    date: "2025-02-12",
    content: "The Directorate of Examinations has published the draft e-Exam timetable. Kindly verify your registered courses and study centers.",
    important: false
  },
  {
    id: 3,
    title: "Virtual Facilitation Schedule for GST Courses",
    category: "Facilitation",
    date: "2025-02-10",
    content: "Live facilitation sessions for GST107, GST103 and GST201 hold every Saturday at 10:00 AM via Zoom.",
    important: false
  }
];

export const INITIAL_COURSES = [
  {
    code: "GST107",
    title: "A Study Guide for the Distance Learner",
    units: 2,
    level: "100 Level",
    instructor: "Prof. O. B. Ogundele",
    progress: 85,
    pdfCount: 4,
    quizCount: 3,
    color: "#059669" // Green
  },
  {
    code: "CIT305",
    title: "Data Communication & Networks",
    units: 3,
    level: "300 Level",
    instructor: "Dr. A. K. Bello",
    progress: 60,
    pdfCount: 3,
    quizCount: 2,
    color: "#2563eb" // Blue
  },
  {
    code: "MTH101",
    title: "Elementary Mathematics I",
    units: 3,
    level: "100 Level",
    instructor: "Dr. Mrs. E. Nnamdi",
    progress: 45,
    pdfCount: 5,
    quizCount: 4,
    color: "#d97706" // Amber
  },
  {
    code: "LAW111",
    title: "Legal Method I",
    units: 4,
    level: "100 Level",
    instructor: "Bar. S. O. Alabi",
    progress: 70,
    pdfCount: 2,
    quizCount: 2,
    color: "#7c3aed" // Purple
  },
  {
    code: "BUS105",
    title: "Elements of Management I",
    units: 2,
    level: "100 Level",
    instructor: "Dr. K. O. Ibrahim",
    progress: 30,
    pdfCount: 3,
    quizCount: 2,
    color: "#e11d48" // Rose
  }
];

export const INITIAL_PDFS = [
  {
    id: "pdf-1",
    title: "GST107 Courseware Material - Full Study Guide",
    courseCode: "GST107",
    category: "Main Courseware",
    pages: 142,
    fileSize: "4.8 MB",
    uploadDate: "2025-01-10",
    uploadedBy: "Admin (Academic Planning)",
    downloads: 1240,
    url: "#",
    summary: "Comprehensive self-learning courseware covering distance learning strategies, time management, e-library navigation, and exam preparation in NOUN."
  },
  {
    id: "pdf-2",
    title: "CIT305 Data Communication Modules 1 - 4",
    courseCode: "CIT305",
    category: "Main Courseware",
    pages: 198,
    fileSize: "6.2 MB",
    uploadDate: "2025-01-15",
    uploadedBy: "Admin (Dept of Computer Science)",
    downloads: 850,
    url: "#",
    summary: "In-depth guide on OSI models, TCP/IP protocol suite, transmission media, digital modulation, and error detection techniques."
  },
  {
    id: "pdf-3",
    title: "MTH101 Past Questions & Solved Answers (2020 - 2024)",
    courseCode: "MTH101",
    category: "Past Questions",
    pages: 64,
    fileSize: "2.1 MB",
    uploadDate: "2025-01-20",
    uploadedBy: "Admin (Faculty of Sciences)",
    downloads: 2100,
    url: "#",
    summary: "Curated collection of e-Exam and POP questions on set theory, algebra, trigonometric functions, and calculus with step-by-step solutions."
  },
  {
    id: "pdf-4",
    title: "LAW111 Sources of Nigerian Law & Judicial Precedent",
    courseCode: "LAW111",
    category: "Summary Note",
    pages: 45,
    fileSize: "1.5 MB",
    uploadDate: "2025-02-01",
    uploadedBy: "Admin (Faculty of Law)",
    downloads: 620,
    url: "#",
    summary: "Concise review notes on customary law, received English law, statutory legislation, case laws, and the hierarchy of Nigerian courts."
  },
  {
    id: "pdf-5",
    title: "BUS105 TMA Preparation & Key Concepts Summary",
    courseCode: "BUS105",
    category: "TMA Guide",
    pages: 38,
    fileSize: "1.2 MB",
    uploadDate: "2025-02-05",
    uploadedBy: "Admin (Dept of Management)",
    downloads: 410,
    url: "#",
    summary: "Key summaries covering Fayol's 14 principles of management, organizational structures, decision-making, and motivation theories."
  }
];

export const INITIAL_QUIZZES = [
  {
    id: "q-gst107-1",
    courseCode: "GST107",
    title: "GST107: TMA 1 Mock Practice Quiz",
    description: "Prepare for your GST107 TMA 1 with instant answer explanations.",
    timeLimitMinutes: 10,
    questions: [
      {
        id: 1,
        question: "Which of the following is considered the primary characteristic of Open and Distance Learning (ODL) at NOUN?",
        options: [
          "A. Physical daily classroom attendance is mandatory",
          "B. Separation of teacher and learner in time and/or space",
          "C. Total absence of tutor assistance",
          "D. Exclusively oral instruction without text materials"
        ],
        correctAnswer: 1, // index 1
        explanation: "Distance learning is defined primarily by the physical or temporal separation between the instructor and the learner, bridged by high-quality courseware, study centers, and electronic tools."
      },
      {
        id: 2,
        question: "What does the acronym 'TMA' stand for in the NOUN academic assessment structure?",
        options: [
          "A. Total Marks Assessment",
          "B. Tutor-Marked Assignment",
          "C. Terminal Terminal Examination",
          "D. Technical Marking Assistant"
        ],
        correctAnswer: 1,
        explanation: "TMA stands for Tutor-Marked Assignment. NOUN students complete 3 TMAs per course, contributing 30% to their total final score."
      },
      {
        id: 3,
        question: "Which study strategy is recommended for effective time management in distance learning?",
        options: [
          "A. Reading all 14 modules the night before e-Exams",
          "B. SQ3R method (Survey, Question, Read, Recite, Review)",
          "C. Relying solely on facilitation chat forums without reading courseware",
          "D. Memorizing answers without understanding basic principles"
        ],
        correctAnswer: 1,
        explanation: "The SQ3R method is a widely recognized systematic reading technique that aids retention and comprehension of academic study materials."
      }
    ]
  },
  {
    id: "q-cit305-1",
    courseCode: "CIT305",
    title: "CIT305: OSI Reference Model & Networking Quiz",
    description: "Test your understanding of networking layers and transmission protocols.",
    timeLimitMinutes: 12,
    questions: [
      {
        id: 1,
        question: "Which layer of the OSI model is responsible for end-to-end packet routing across network segments?",
        options: [
          "A. Data Link Layer (Layer 2)",
          "B. Network Layer (Layer 3)",
          "C. Transport Layer (Layer 4)",
          "D. Physical Layer (Layer 1)"
        ],
        correctAnswer: 1,
        explanation: "Layer 3 (Network Layer) manages logical addressing (IP addresses) and routing of data packets across different subnets and networks."
      },
      {
        id: 2,
        question: "Which protocol operates at the Transport layer to provide reliable, connection-oriented data transfer?",
        options: [
          "A. UDP (User Datagram Protocol)",
          "B. IP (Internet Protocol)",
          "C. TCP (Transmission Control Protocol)",
          "D. ICMP (Internet Control Message Protocol)"
        ],
        correctAnswer: 2,
        explanation: "TCP handles connection establishment (3-way handshake), error control, sequence numbering, and flow control to guarantee reliable delivery."
      }
    ]
  },
  {
    id: "q-mth101-1",
    courseCode: "MTH101",
    title: "MTH101: Set Theory & Functions Quiz",
    description: "Practice essential algebraic set relations and quadratic function problems.",
    timeLimitMinutes: 15,
    questions: [
      {
        id: 1,
        question: "If set A = {1, 2, 3, 4} and set B = {3, 4, 5, 6}, what is the intersection (A ∩ B)?",
        options: [
          "A. {1, 2, 3, 4, 5, 6}",
          "B. {3, 4}",
          "C. {1, 2, 5, 6}",
          "D. Empty set Ø"
        ],
        correctAnswer: 1,
        explanation: "The intersection (A ∩ B) consists of elements present in BOTH set A and set B. Here, 3 and 4 are present in both sets."
      },
      {
        id: 2,
        question: "What are the roots of the quadratic equation x² - 5x + 6 = 0?",
        options: [
          "A. x = -2, -3",
          "B. x = 2, 3",
          "C. x = 1, 6",
          "D. x = -1, -6"
        ],
        correctAnswer: 1,
        explanation: "Factoring the equation gives (x - 2)(x - 3) = 0. Therefore, setting each factor to zero yields x = 2 and x = 3."
      }
    ]
  }
];

export const INITIAL_FLASHCARDS = [
  {
    id: "fc-1",
    courseCode: "GST107",
    front: "What is Formative Assessment in NOUN?",
    back: "Formative assessment includes TMAs (Tutor-Marked Assignments) designed to provide ongoing feedback and continuous assessment (30% weight).",
    mastery: "Needs Review"
  },
  {
    id: "fc-2",
    courseCode: "GST107",
    front: "What is Summative Assessment in NOUN?",
    back: "Summative assessment refers to the end-of-semester e-Exam or Pen-on-Paper (POP) examination (70% weight).",
    mastery: "Mastered"
  },
  {
    id: "fc-3",
    courseCode: "CIT305",
    front: "Difference between Bandwidth and Throughput",
    back: "Bandwidth is the maximum theoretical capacity of a link (e.g. 100 Mbps), whereas Throughput is the actual rate of successful data transfer measured over time.",
    mastery: "Needs Review"
  },
  {
    id: "fc-4",
    courseCode: "CIT305",
    front: "What is MAC Address vs IP Address?",
    back: "MAC address is a 48-bit physical hardware address burned into NICs (Data Link layer), while IP address is a 32-bit (IPv4) or 128-bit (IPv6) logical network address (Network layer).",
    mastery: "Mastered"
  },
  {
    id: "fc-5",
    courseCode: "LAW111",
    front: "Define Stare Decisis",
    back: "The legal doctrine requiring courts to adhere to precedents and legal principles established in previous decisions by higher courts.",
    mastery: "Needs Review"
  }
];

export const INITIAL_REMINDERS = [
  {
    id: "rem-1",
    title: "GST107 TMA 1 Submission Deadline",
    courseCode: "GST107",
    date: "2025-03-01",
    time: "23:59",
    type: "TMA",
    priority: "High",
    completed: false,
    note: "Submit through the official e-learn portal before 11:59 PM."
  },
  {
    id: "rem-2",
    title: "CIT305 TMA 1 Submission Deadline",
    courseCode: "CIT305",
    date: "2025-03-05",
    time: "23:59",
    type: "TMA",
    priority: "High",
    completed: false,
    note: "Complete practice quizzes beforehand."
  },
  {
    id: "rem-3",
    title: "GST107 Live Facilitation Zoom Session",
    courseCode: "GST107",
    date: "2025-02-22",
    time: "10:00 AM",
    type: "Facilitation",
    priority: "Medium",
    completed: false,
    note: "Topic: Module 3 - Time Management & Exam Strategies."
  },
  {
    id: "rem-4",
    title: "Start 2025_1 Semester e-Exam Revision",
    courseCode: "All Courses",
    date: "2025-03-15",
    time: "08:00 AM",
    type: "Exam Prep",
    priority: "High",
    completed: false,
    note: "Focus on past questions for MTH101 & CIT305."
  }
];
