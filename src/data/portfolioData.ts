export type PageId = 'about' | 'resume' | 'portfolio' | 'credentials' | 'contact';

export type ProjectCategory =
  | 'all'
  | 'ai & ml'
  | 'data & nlp'
  | 'web development';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconAlt: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  dateTime: string;
  text: string;
}

export interface TimelineEntry {
  id: string;
  title: string;
  subtitle?: string;
  period: string;
  bullets: string[];
}

export interface SkillEntry {
  id: string;
  name: string;
  percentage: number;
}

export interface TechnicalSkillGroup {
  id: string;
  label: string;
  items: string;
}

export type ProjectVisualKey =
  | 'ragfoundry'
  | 'quant-terminal'
  | 'churn-prediction'
  | 'fake-news'
  | 'railwaygo';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  visualKey: ProjectVisualKey;
  repoUrl: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export type CredentialVisualKey =
  | 'ey-microsoft'
  | 'coursera'
  | 'cisco'
  | 'sololearn'
  | 'nptel'
  | 'leetcode'
  | 'asme-sric';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  kind: 'Certification' | 'Achievement';
  visualKey: CredentialVisualKey;
  summary: string;
  details: string[];
}

export const PROFILE = {
  name: 'Balla Gayathri',
  role: 'AI & Web Developer',
  avatar: '/assets/aistudio/image_ebd2a2eb.png',
  email: 'gayathriballa108@gmail.com',
  phoneDisplay: '+91-8919651949',
  phoneHref: 'tel:+918919651949',
  whatsappUrl: 'https://wa.me/918919651949',
  githubUrl: 'https://github.com/successqwerty',
  linkedinUrl: 'https://www.linkedin.com/in/gayathri-balla-1397a3324/',
  instagramUrl: 'https://www.instagram.com/success_qwerty/',
  degreeDisplay: 'B.Tech CSE · CGPA 9.24/10',
  degreePeriod: '2023 — 2027',
  location: 'Visakhapatnam, India',
  resumePdfUrl: '/assets/aistudio/resume_236a9313.pdf',
};

export const ABOUT_PARAGRAPHS: string[] = [
  "Computer Science and Engineering undergraduate at Vignan's Institute of Information Technology (VIIT) with a CGPA of 9.24/10 and hands-on experience in Artificial Intelligence, Machine Learning, and Web Development. Proficient in Python, Java, C, HTML, CSS, and JavaScript, with practical exposure to React.js, REST APIs, and database technologies.",
  'Experienced in building machine learning models, AI-powered applications using Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG), and interactive web applications. Backed by a strong foundation in Data Structures and Algorithms, core CS fundamentals, and 350+ problems solved on LeetCode.',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description:
      'Supervised learning, deep learning (PyTorch, TensorFlow/Keras), NLP pipelines, and explainable predictive modeling.',
    icon: '/assets/images/icon-app.svg',
    iconAlt: 'AI and machine learning icon',
  },
  {
    id: 'llm-rag',
    title: 'LLMs & RAG Systems',
    description:
      'Source-grounded document intelligence using FastAPI, FAISS vector search, Sentence Transformers, Ollama, and Gemini API.',
    icon: '/assets/images/icon-design.svg',
    iconAlt: 'LLM and RAG systems icon',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Responsive, interactive web applications and REST API integrations built with React.js, HTML, CSS, JavaScript, and Chart.js.',
    icon: '/assets/images/icon-dev.svg',
    iconAlt: 'Web development icon',
  },
  {
    id: 'dsa-cs',
    title: 'DSA & Core CS',
    description:
      'Strong algorithmic problem-solving (350+ LeetCode solved) across DSA, OOP, DBMS, Operating Systems, and Computer Networks.',
    icon: '/assets/images/icon-photo.svg',
    iconAlt: 'Problem solving and CS icon',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'leetcode-350',
    title: '350+ LeetCode Problems',
    subtitle: 'Data Structures & Algorithms',
    dateTime: '2026',
    text: 'Solved 350+ algorithmic programming problems on LeetCode across arrays, trees, graphs, dynamic programming, and core computer science fundamentals.',
  },
  {
    id: 'asme-sric',
    title: 'ASME-SRIC Top 10 Project',
    subtitle: 'Project Model Expo',
    dateTime: '2025',
    text: 'Selected among the Top 10 projects at the ASME-SRIC Project Model Expo for Piezoelectric Footpath Electricity Generation.',
  },
  {
    id: 'viit-cgpa',
    title: '9.24 / 10 CGPA at VIIT',
    subtitle: 'B.Tech Computer Science (2023–2027)',
    dateTime: '2023-2027',
    text: "Maintaining a 9.24/10 CGPA in Computer Science and Engineering at Vignan's Institute of Information Technology alongside hands-on AI/ML and web internships.",
  },
  {
    id: 'ey-microsoft',
    title: 'EY & Microsoft AI Passport',
    subtitle: 'Verified Industry Certification',
    dateTime: '2026',
    text: 'Completed the EY and Microsoft AI Skills Passport alongside Coursera AI Essentials V2, NPTEL Deep Learning, and Cisco Networking Academy programming tracks.',
  },
];

export const CORE_TECH_STACK: { id: string; name: string; focus: string }[] = [
  { id: 'stack-py', name: 'Python & FastAPI', focus: 'AI & Backend' },
  { id: 'stack-rag', name: 'LLMs · RAG · FAISS', focus: 'Gemini & Ollama' },
  { id: 'stack-dl', name: 'PyTorch & TensorFlow', focus: 'Deep Learning' },
  { id: 'stack-react', name: 'React.js & JavaScript', focus: 'Frontend UI' },
  { id: 'stack-db', name: 'PostgreSQL & MongoDB', focus: 'Databases' },
  { id: 'stack-docker', name: 'Docker & Chart.js', focus: 'Tooling & Viz' },
];

export const EDUCATION: TimelineEntry[] = [
  {
    id: 'viit-btech',
    title: "Vignan's Institute of Information Technology (VIIT)",
    subtitle: 'Bachelor of Technology in Computer Science and Engineering',
    period: '2023 — 2027',
    bullets: [
      'CGPA: 9.24 / 10',
      'Core CS Coursework: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), DBMS, Operating Systems (OS), Computer Networks (CN).',
    ],
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    id: 'csc-india-intern',
    title: 'AI–Machine Learning Intern — Council for Skills and Competencies (CSC India)',
    period: 'May 2026 — Jun 2026',
    bullets: [
      'Applied Python programming and machine learning techniques to solve data-driven problems.',
      'Performed data preprocessing, exploratory data analysis, and feature preparation for machine learning workflows.',
      'Developed and evaluated supervised machine learning models using relevant performance evaluation techniques.',
      'Gained practical experience in predictive modeling and the end-to-end machine learning development lifecycle.',
    ],
  },
  {
    id: 'apexplanet-intern',
    title: 'Web Development Intern — ApexPlanet',
    period: 'Jun 2026 — Jul 2026',
    bullets: [
      'Developed five web development projects, including a Landing Page, To-Do List, Recipe Website, News Application, and Event Manager.',
      'Built responsive and interactive user interfaces using HTML, CSS, and JavaScript.',
      'Integrated REST APIs, including News API, to retrieve and display dynamic real-time information.',
      'Implemented frontend functionality and user interactions to improve application usability.',
    ],
  },
];

export const SKILLS: SkillEntry[] = [
  { id: 'skill-lang', name: 'Programming & DSA (Python, Java, C, JavaScript)', percentage: 92 },
  { id: 'skill-ai', name: 'AI, Machine Learning, Deep Learning, LLMs & RAG', percentage: 90 },
  { id: 'skill-ds', name: 'Data Science & Analytics (Pandas, NumPy, EDA, SHAP)', percentage: 88 },
  { id: 'skill-web', name: 'Web Development (HTML, CSS, JS, React.js, FastAPI, REST APIs)', percentage: 85 },
  { id: 'skill-db', name: 'Databases & Core CS (PostgreSQL, MongoDB, DBMS, OS, CN)', percentage: 84 },
];

export const TECHNICAL_SKILL_GROUPS: TechnicalSkillGroup[] = [
  {
    id: 'prog-lang',
    label: 'Programming Languages',
    items: 'Python, Java, C, JavaScript',
  },
  {
    id: 'ai-ml-group',
    label: 'AI & Machine Learning',
    items:
      'Machine Learning, Deep Learning, Natural Language Processing (NLP), LLMs, RAG, Transformers, Scikit-learn, TensorFlow/Keras, PyTorch',
  },
  {
    id: 'data-science',
    label: 'Data Science',
    items:
      'Pandas, NumPy, Data Preprocessing, Exploratory Data Analysis (EDA), Feature Engineering, Data Visualization',
  },
  {
    id: 'web-dev',
    label: 'Web Development',
    items: 'HTML, CSS, JavaScript, React.js, REST APIs, Chart.js',
  },
  {
    id: 'databases',
    label: 'Databases',
    items: 'MongoDB, PostgreSQL',
  },
  {
    id: 'core-cs',
    label: 'Core CS Fundamentals',
    items:
      'Data Structures and Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems (OS), Computer Networks (CN)',
  },
  {
    id: 'tools',
    label: 'Tools',
    items: 'Git, GitHub, VS Code, Jupyter Notebook, Google Colab',
  },
];

export const FILTER_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai & ml', label: 'AI & ML' },
  { id: 'data & nlp', label: 'Data & NLP' },
  { id: 'web development', label: 'Web Development' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ragfoundry',
    title: 'RAGFoundry',
    subtitle: 'AI-Powered Document Intelligence and RAG System',
    category: 'ai & ml',
    categoryLabel: 'AI & ML',
    visualKey: 'ragfoundry',
    repoUrl: 'https://github.com/successqwerty/RAGFoundry',
    summary:
      'AI-powered multi-document question-answering platform supporting PDF, DOCX, TXT, and JSON formats using semantic vector retrieval and local/cloud LLM synthesis.',
    highlights: [
      'Implemented document ingestion, text chunking, embedding generation, and semantic retrieval for multi-document QA.',
      'Used FastAPI and FAISS to power backend orchestration and vector similarity search.',
      'Integrated HuggingFace Sentence Transformers for embeddings and Ollama for local LLM inference.',
      'Integrated Gemini API for cloud-based response generation with source-grounded answers and multi-turn conversation history.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'FAISS',
      'HuggingFace',
      'Sentence Transformers',
      'Ollama',
      'Gemini API',
      'SQLite',
      'Pydantic',
      'HTML',
      'CSS',
      'JavaScript',
    ],
  },
  {
    id: 'quant-terminal',
    title: 'Stock Market Price Prediction',
    subtitle: 'AI-Powered Stock Market Intelligence System',
    category: 'ai & ml',
    categoryLabel: 'AI & ML',
    visualKey: 'quant-terminal',
    repoUrl: 'https://github.com/successqwerty/ai-stock-market-platform',
    summary:
      'Stock market intelligence terminal forecasting five-day price direction using ensemble Machine Learning and Deep Learning architectures paired with explainable analytics.',
    highlights: [
      'Implemented Random Forest, XGBoost, LSTM, GRU, and Transformer-based prediction approaches.',
      'Built automated market data ingestion and computation of 30+ technical indicators.',
      'Integrated SHAP-based model explainability, portfolio optimization, and financial news sentiment analysis.',
      'Developed interactive data visualization features using Chart.js and containerized deployment with Docker.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'PyTorch',
      'XGBoost',
      'SHAP',
      'Chart.js',
      'Docker',
      'HTML',
      'CSS',
      'JavaScript',
    ],
  },
  {
    id: 'credit-churn',
    title: 'Credit Card Churn Prediction',
    subtitle: 'Customer Retention ML Classification System',
    category: 'data & nlp',
    categoryLabel: 'Data & NLP',
    visualKey: 'churn-prediction',
    repoUrl: 'https://github.com/successqwerty/credit_card_churn_prediction',
    summary:
      'Machine learning classification system engineered to identify banking customers at risk of churn from demographic and behavioral account signals.',
    highlights: [
      'Performed data preprocessing, exploratory data analysis, and feature engineering to prepare training datasets.',
      'Trained and evaluated classification models across Scikit-learn and TensorFlow/Keras to flag churn risk.',
      'Integrated the end-to-end prediction workflow into a web application using Flask.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TensorFlow/Keras',
      'Flask',
    ],
  },
  {
    id: 'fake-news-nlp',
    title: 'Fake News Detection',
    subtitle: 'NLP-Based Authenticity Classification System',
    category: 'data & nlp',
    categoryLabel: 'Data & NLP',
    visualKey: 'fake-news',
    repoUrl: 'https://github.com/successqwerty/fake-news-detection-ml',
    summary:
      'Natural Language Processing pipeline built to classify news articles as authentic or fabricated through structured text normalization and statistical vectorization.',
    highlights: [
      'Implemented text preprocessing and TF-IDF vectorization to transform unstructured article text into numerical features.',
      'Trained and evaluated a Logistic Regression classification model for news authenticity prediction.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'NLP',
      'TF-IDF',
      'Logistic Regression',
    ],
  },
  {
    id: 'railwaygo',
    title: 'RailwayGo',
    subtitle: 'Railway Exit Navigation System',
    category: 'web development',
    categoryLabel: 'Web Development',
    visualKey: 'railwaygo',
    repoUrl: 'https://github.com/successqwerty/RailwayGo',
    summary:
      'Accessible web application designed to help railway passengers quickly locate nearby station exits through interactive station maps and clear directional guidance.',
    highlights: [
      'Implemented responsive frontend components and interactive station navigation functionality.',
      'Focused on simplifying complex railway station layouts and improving passenger accessibility.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'cert-ey-ms',
    title: 'AI Skills Passport',
    issuer: 'EY and Microsoft',
    kind: 'Certification',
    visualKey: 'ey-microsoft',
    summary:
      'Industry credential covering applied artificial intelligence concepts, generative AI workflows, and responsible AI fundamentals.',
    details: [
      'Issued jointly by EY and Microsoft.',
      'Focused on practical AI literacy, problem framing, and modern AI tooling.',
    ],
  },
  {
    id: 'cert-coursera',
    title: 'Artificial Intelligence Essentials V2',
    issuer: 'Coursera',
    kind: 'Certification',
    visualKey: 'coursera',
    summary:
      'Comprehensive foundation in machine learning concepts, AI capabilities, prompt engineering, and real-world deployment patterns.',
    details: [
      'Completed Coursera Artificial Intelligence Essentials V2.',
      'Strengthened applied workflows for evaluating and integrating AI capabilities.',
    ],
  },
  {
    id: 'cert-nptel',
    title: 'Deep Learning & Social Network Analysis',
    issuer: 'NPTEL',
    kind: 'Certification',
    visualKey: 'nptel',
    summary:
      'Rigorous academic coursework covering neural network architectures, backpropagation, sequence models, and graph/network analytics.',
    details: [
      'Deep Learning certification through NPTEL.',
      'Social Network Analysis certification covering graph metrics and community structures.',
    ],
  },
  {
    id: 'cert-cisco',
    title: 'Programming & Web Essentials',
    issuer: 'Cisco Networking Academy',
    kind: 'Certification',
    visualKey: 'cisco',
    summary:
      'Multi-track technical certifications spanning HTML Essentials, CSS Essentials, JavaScript Essentials 2, and Python Essentials.',
    details: [
      'HTML Essentials & CSS Essentials.',
      'JavaScript Essentials 2 & Python Essentials.',
    ],
  },
  {
    id: 'cert-sololearn',
    title: 'Python Fundamentals & Web Development',
    issuer: 'SoloLearn',
    kind: 'Certification',
    visualKey: 'sololearn',
    summary:
      'Hands-on coding certifications validating core Python syntax, data structures, and frontend web development foundations.',
    details: [
      'Python Fundamentals certification.',
      'Web Development certification.',
    ],
  },
  {
    id: 'ach-leetcode-asme',
    title: '350+ LeetCode & ASME-SRIC Top 10',
    issuer: 'Competitive Coding & Expo',
    kind: 'Achievement',
    visualKey: 'leetcode',
    summary:
      'Solved 350+ programming problems on LeetCode and earned Top 10 recognition at the ASME-SRIC Project Model Expo.',
    details: [
      'Solved 350+ algorithmic programming problems on LeetCode.',
      'ASME-SRIC Project Model Expo — Top 10 Project (Piezoelectric Footpath Electricity Generation).',
    ],
  },
];
