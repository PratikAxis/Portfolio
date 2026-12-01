// Single source of truth for all copy. Edit here; components never hardcode content.
export const person = {
  name: 'Pratik Sawant',
  role: 'AI & Machine Learning Developer',
  location: 'Pune, India',
  email: 'pratiksawant1982@gmail.com',
  web3formsKey: '29e66300-85e2-4d85-9482-65aef46c75b3',
  github: 'https://github.com/PratikAxis',
  linkedin: 'https://www.linkedin.com/in/pratik-sawant-854145367/',
  // Approved hero introduction — do not edit.
  intro: "Hi, I'm Pratik Sawant. I don't just train models, I build the whole system around them. Curiosity gets me started, and a habit of finishing and shipping is what sets my work apart.",
  portrait: '/assets/profile/pratik-portrait.webp',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Let’s talk', href: '#contact' },
]

export const about = {
  heading: ['Technology is the starting point.', 'Building useful things is the goal.'],
  paragraphs: [
    "I'm an AI and Machine Learning developer interested in turning ideas into practical software systems.",
    'My work spans machine learning, computer vision, retrieval-augmented generation and backend development.',
    'I enjoy working across the development process—from understanding a problem and preparing data to building APIs, integrating models and deploying applications.',
    "I believe good engineering is not only about making something work. It's about understanding the problem, building the right solution and making it usable.",
  ],
}

export const projects = [
  {
    id: 'repomind', n: '01', category: 'AI Engineering / Retrieval-Augmented Generation',
    title: 'RepoMind',
    statement: 'Understand any codebase without manually reading every file.',
    description: 'RepoMind is an AI-powered codebase assistant that helps developers and students understand unfamiliar GitHub repositories through natural-language questions.',
    problem: 'Understanding an unfamiliar repository requires manually exploring its structure, files and implementation.',
    solution: 'Users provide a GitHub repository URL and ask questions about its structure, purpose and code.',
    approach: ['Streamlit frontend', 'FastAPI backend', 'Repository processing and indexing', 'ChromaDB vector storage', 'LangChain', 'Groq-powered LLM inference', 'Docker and Docker Compose'],
    capabilities: ['GitHub repository analysis', 'Natural-language questions about code', 'Context-aware retrieval', 'AI-generated code explanations', 'Separate frontend and backend architecture'],
    stack: ['Streamlit', 'FastAPI', 'ChromaDB', 'LangChain', 'Groq', 'Docker'],
    links: [
      { label: 'View Live Project', href: 'https://repomind-lg5r.onrender.com', primary: true },
      { label: 'View Source Code', href: 'https://github.com/PratikAxis/RepoMind' },
    ],
    media: {
      poster: '/assets/repomind/repomind-poster.webp',
      ratio: '2880 / 1524',
    },
  },
  {
    id: 'spendsmart', n: '02', category: 'Applied Machine Learning / Financial Analytics',
    title: 'SpendSmart',
    statement: 'Understand your spending, predict what comes next, save better.',
    description: 'SpendSmart is a smart expense-management platform designed to help users understand their spending, predict future expenses and develop better saving habits.',
    problem: 'Traditional expense tracking helps users understand previous spending but often does little to help them anticipate future expenses or improve their financial habits.',
    solution: 'SpendSmart combines expense management, spending analytics, machine learning and an AI-powered chatbot.',
    approach: [],
    capabilities: ['Expense tracking', 'Spending analysis', 'ML-based expense prediction', 'Overspending detection and alerts', 'Groq-powered AI chatbot', 'Chatbot summaries', 'Saving recommendations', 'Savings reward and redemption system'],
    note: 'The reward system is simulated: users earn rewards through saving behaviour and can hypothetically redeem them at participating stores. There is no real store integration.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Scikit-learn', 'Groq', 'Docker'],
    links: [
      { label: 'View Source Code', href: 'https://github.com/PratikAxis/Spend-Smart', primary: true },
      { label: 'Deployment coming soon', disabled: true },
    ],
    media: {
      video: '/assets/spendsmart/spendsmart-demo.mp4', poster: '/assets/spendsmart/spendsmart-poster.jpg', ratio: '2878 / 1510',
      slides: [
        { src: '/assets/spendsmart/screen-dashboard.webp', label: 'Live Dashboard', caption: 'Spending metrics, net balance & active savings streak' },
        { src: '/assets/spendsmart/screen-ledger.webp', label: 'Statement Ledger', caption: 'Search, filter & import CSV, Excel or PDF statements' },
        { src: '/assets/spendsmart/screen-forecast.webp', label: 'AI Forecasting', caption: 'ML next-month prediction & Isolation Forest alerts' },
        { src: '/assets/spendsmart/screen-chatbot.webp', label: 'AI Finance Assistant', caption: 'Personalized saving tips & monthly summaries' },
        { src: '/assets/spendsmart/screen-rewards.webp', label: 'Rewards Ecosystem', caption: 'Simulated tiers, daily streaks & spin wheel' },
        { src: '/assets/spendsmart/screen-goals.webp', label: 'Budget & Goals', caption: 'Monthly spend limits & saving targets' },
      ],
      frames: [
        { src: '/assets/spendsmart/spendsmart-ledger.jpg', caption: 'Transaction ledger with filters and CSV import' },
        { src: '/assets/spendsmart/spendsmart-forecast.jpg', caption: 'ML forecast against monthly history' },
        { src: '/assets/spendsmart/spendsmart-anomalies.jpg', caption: 'Category limits and impulse-purchase log' },
        { src: '/assets/spendsmart/spendsmart-assistant.jpg', caption: 'AI finance assistant' },
        { src: '/assets/spendsmart/spendsmart-goals.jpg', caption: 'Budget and savings goal settings' },
      ],
    },
  },
  {
    id: 'gestureplay', n: '03', category: 'Computer Vision / Human-Computer Interaction',
    title: 'GesturePlay',
    statement: 'Play Subway Surfers with your hand, not your keyboard.',
    description: 'GesturePlay is a hands-free Subway Surfers control system that uses real-time hand tracking to translate physical gestures into keyboard actions.',
    problem: 'Traditional gameplay requires keyboard input.',
    solution: 'A webcam captures hand movements, MediaPipe detects hand landmarks, and gestures are translated into keyboard commands.',
    approach: [],
    capabilities: [],
    gestures: [
      ['Open hand', 'Jump'], ['Fist', 'Roll'], ['Point left', 'Move left'], ['Point right', 'Move right'], ['Index finger up', 'Idle'],
    ],
    note: 'A Python computer-vision control system, not a web application.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'NumPy'],
    links: [
      { label: 'View Source Code', href: 'https://github.com/PratikAxis/Gesture-Play', primary: true },
      { label: 'Watch Demo', action: 'demo' },
    ],
    media: {
      video: '/assets/gestureplay/gestureplay-demo.mp4', poster: '/assets/gestureplay/gestureplay-poster.jpg', ratio: '2878 / 1556',
      frames: [
        { src: '/assets/gestureplay/gestureplay-frame-roll.jpg', caption: 'Roll detected from a fist' },
        { src: '/assets/gestureplay/gestureplay-frame-right.jpg', caption: 'Move right' },
        { src: '/assets/gestureplay/gestureplay-frame-left.jpg', caption: 'Move left' },
      ],
    },
  },
]

export const disciplines = [
  { n: '01', title: 'Understand the problem', tagline: 'Start with the real need.', text: 'I start by understanding the actual problem, the available data and the needs of the people who will use the solution.', keys: ['Problem framing', 'Data exploration', 'Users'] },
  { n: '02', title: 'Design the system', tagline: 'Think beyond the model.', text: 'I think beyond individual models. I consider data processing, architecture, APIs, retrieval, integrations and the components required to make a solution work.', keys: ['Architecture', 'APIs', 'Retrieval', 'Integrations'] },
  { n: '03', title: 'Build and ship', tagline: 'Make it usable.', text: 'I focus on implementation, testing, debugging and deployment. The goal is not just to build a prototype, but to make something usable.', keys: ['Implementation', 'Testing', 'Debugging', 'Deployment'] },
]

// Only statements supported by what is actually built. No invented metrics.
export const milestones = [
  { big: '3', title: 'Independently built AI/ML projects', text: 'RepoMind, SpendSmart and GesturePlay, each taken from idea to working software.' },
  { big: '1', title: 'Live RAG application', text: 'RepoMind runs as a deployed application on Render.' },
  { big: 'ML', title: 'Applied to expense prediction', text: 'SpendSmart forecasts next-month spending from a user’s own history.' },
  { big: 'CV', title: 'Real-time interaction', text: 'GesturePlay turns webcam hand tracking into live game controls.' },
]
export const breadth = 'Experience across AI automation, GenAI and Python development.'

export const experience = [
  { role: 'AI Automation Developer', org: 'Kailash Vahan Private Limited', period: 'September 2026 – December 2026', points: ['Developing automation solutions for business and manufacturing workflows.', 'Building web applications and dashboards for process monitoring and reporting.', 'Integrating AI, browser automation and data-driven tools to reduce manual work.'] },
  { role: 'GenAI Intern', org: 'MIT SDE', period: 'June 2026 – November 2026', points: ['Prompt design and optimization.', 'AI-generated educational video content.', 'Avatar creation and management.', 'Working with prompt-based AI tools.'] },
  { role: 'Python Intern', org: 'Zoblik International Pvt. Ltd.', period: 'December 2025 – March 2026', points: ['Python development for AI and web applications.', 'Backend API integration.', 'Debugging and software testing.', 'Documentation and maintenance.'] },
]

export const skills = [
  ['Programming', ['Python', 'SQL']],
  ['AI & Machine Learning', ['Machine Learning', 'Deep Learning', 'Scikit-learn', 'TensorFlow', 'PyTorch']],
  ['Generative AI', ['RAG', 'LLM Applications', 'Prompt Engineering', 'LangChain', 'ChromaDB']],
  ['Computer Vision', ['OpenCV', 'YOLO', 'MediaPipe']],
  ['Data', ['NumPy', 'Pandas', 'Data Preprocessing', 'Feature Engineering']],
  ['Backend & APIs', ['FastAPI', 'REST APIs', 'Streamlit']],
  ['Tools & Deployment', ['Docker', 'Git', 'GitHub', 'Render', 'Linux']],
]

export const education = [
  { period: '2024 – 2027', title: 'B.Sc. Artificial Intelligence and Machine Learning', place: 'MIT Arts, Commerce & Science College, Pune', extra: 'CGPA 9.16' },
  { period: 'HSC', title: 'PCM', place: 'Gayatri International School and Junior College' },
  { period: 'SSC', title: 'Secondary school', place: 'Ramchandra Gayakwad School and Junior College' },
]
