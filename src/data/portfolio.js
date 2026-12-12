const gh = 'https://github.com/Sudarshan-47';

export const profile = {
  name: 'Sudarshan Pesingi',
  role: 'AI & Machine Learning Developer',
  email: 'sudarshanpesingi99@gmail.com',
  portrait: 'assets/portrait.jpg', // file lives in public/assets/
  portraitPosition: '50% 50%', // which part stays in view if the photo isn't square
  resume: 'https://drive.google.com/file/d/1BeEc8hWHWBipAVgnHGz7jst23g7OsM5k/view?usp=sharing',
  cgpa: null,     // e.g. '8.5' — set after checking your marks memo
};

export const links = [
  { label: 'GitHub', href: gh },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sudarshan-pesingi-294a83320' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/sudarshan47/' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/sudarshanpesing1' },
];

export const nav = ['Home', 'About', 'Work', 'Skills', 'Experience', 'Certifications', 'Contact'];

export const about = [
  "I'm Sudarshan Pesingi, a final-year B.Tech student specializing in Artificial Intelligence and Machine Learning at BVCITS.",
  "I'm interested in understanding how intelligent systems work and turning ideas into practical applications. Over time I've explored Python, machine learning, deep learning, NLP, computer vision and web technologies through coursework, internships and my own experiments.",
  "I enjoy solving problems and building things that have a practical purpose. Right now I'm focused on sharpening my technical skills and preparing for roles in AI, machine learning and software engineering.",
];

export const facts = [
  ['Name', 'Sudarshan Pesingi'],
  ['Education', 'B.Tech, AI & ML'],
  ['Institution', 'BVCITS'],
  ['Location', 'Andhra Pradesh, India'],
  ['Status', 'Final year student'],
];

export const categories = [
  { id: 'ai', title: 'AI & Machine Learning' },
  { id: 'cv', title: 'Computer Vision' },
  { id: 'dev', title: 'Software & Developer Tools' },
];

export const projects = [
  {
    id: 'sarathi', no: '01', category: 'ai', layout: 'lead',
    title: 'SARATHI AI', subtitle: 'Emergency Healthcare Assistant',
    summary: 'Describe symptoms by typing or speaking in English, Hindi or Telugu. It rates urgency, lists first-aid steps and puts a 108 call and a guardian alert one tap away.',
    details: [
      'Four urgency levels (low to critical) from rule-based keyword scoring in three languages',
      'Voice input and spoken replies using the browser speech APIs, with follow-up questions',
      'First-aid steps and an emergency 108 call link',
      'Pre-filled WhatsApp alert to a parent or guardian',
      'Hospital list with call and directions links (currently a fixed Hyderabad list)',
    ],
    note: 'A prototype for learning and demonstration. It is not a medical device.',
    stack: ['TypeScript', 'React', 'Express', 'Web Speech API'],
    github: `${gh}/SARATHI-AI-Emergency-Healthcare-Assistant`,
    live: 'https://emergency-response-ai--sudarshanpesing.replit.app/',
    image: 'assets/projects/sarathi.webp',
    alt: 'SARATHI AI language selection screen offering English, Hindi and Telugu',
    caption: 'Real screenshot from the repository (earlier interface), shown on an illustrated desk',
  },
  {
    id: 'interview', no: '02', category: 'ai', layout: 'wide',
    title: 'AI Interview Simulator', subtitle: 'Mock interviews with feedback',
    summary: 'HR, technical and coding rounds with questions read aloud, spoken or typed answers against a timer, and AI scoring of each response.',
    details: [
      'Questions and evaluation from GPT-4o-mini through OpenRouter, with local fallback questions',
      'Difficulty adjusts to the previous score',
      'Counts filler words such as “um” and “like”',
      'Checks webcam frames with MediaPipe: face count, and a confidence estimate from how centred your face is',
      'Stores results in SQLite and gives a final selected or rejected result',
    ],
    note: 'Runs locally and needs your own OpenRouter API key.',
    stack: ['React', 'Flask', 'MediaPipe', 'OpenCV', 'SQLite'],
    github: `${gh}/AI-Interview-Simulator`,
    image: 'assets/projects/interview.webp',
    alt: 'Interview simulator showing an HR round question, countdown timer and confidence bar',
    caption: 'Real screenshot of the frontend run locally, on an illustrated desk',
  },
  {
    id: 'gesture', no: '03', category: 'cv', layout: 'lead flip',
    title: 'Gesture AI Monster Game', subtitle: 'Played with your hand, through a webcam',
    summary: 'An open palm starts and steers, a fist pauses and a raised index finger restarts. Collect coins, dodge monsters.',
    details: [
      'MediaPipe hand landmarks, classified into gestures by finger position',
      'Palm position smoothed to steady the player’s movement',
      'Second, faster level after 30 points',
      'Collision detection, scoring, music and sound effects',
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Pygame', 'Pillow'],
    github: `${gh}/gesture-ai-monster-game`,
    image: 'assets/projects/gesture.webp',
    alt: 'Game screen with score, level, gesture instructions, a monster and a coin',
    caption: 'Frame rendered from the game code, on an illustrated desk',
  },
  {
    id: 'dsa', no: '04', category: 'dev', layout: 'wide',
    title: 'DSA Visualizer', subtitle: 'Data structures you can poke at',
    summary: 'Interactive views of seven data structures: array, stack, queue, linked list, binary tree, graph and heap.',
    details: [
      'Array append, insert, delete, search, update and traverse',
      'Stack push, pop and peek; queue enqueue and dequeue',
      'Linked list insert, delete and search',
      'Binary tree with inorder, preorder and postorder traversal',
      'Graph vertices and edges; min-heap insertion',
    ],
    stack: ['React', 'Vite', 'Framer Motion'],
    github: `${gh}/dsa-visualizer`,
    live: 'https://dsa-visualizer-kohl-zeta.vercel.app/',
    image: 'assets/projects/dsa.webp',
    alt: 'DSA Visualizer graph view with vertices and edges added',
    caption: 'Real screenshot run locally with sample input, on an illustrated desk',
  },
  {
    id: 'compiler', no: '05', category: 'dev', layout: 'narrow',
    title: 'Python Compiler', subtitle: 'A data structures practice lab',
    summary: 'Pick a list, tuple, set or string operation, read what it does, then edit and run the example in the browser.',
    details: [
      'Definitions and key points for four built-in types',
      'Ready-made examples for each operation',
      'Runs code on a Flask server and reports syntax and runtime errors',
    ],
    stack: ['Python', 'Flask', 'HTML & CSS'],
    github: `${gh}/python-compiler`,
    image: 'assets/projects/compiler.webp',
    alt: 'Python lab showing list operations, a practice editor and the sorted output',
    caption: 'Real screenshot run locally with sample input, on an illustrated desk',
  },
  {
    id: 'erp', no: '06', category: 'dev', layout: 'wide',
    title: 'Smart College ERP', subtitle: 'With an AI assistant · team project',
    summary: 'College management covering students, faculty, attendance, marks, fees and timetables, with an AI-powered assistant.',
    details: ['Student, faculty, attendance, marks, fees and timetable modules', 'AI-powered assistant', 'Built as a team academic project'],
    note: 'Source code is not linked yet.',
    stack: [],
    image: 'assets/projects/erp.webp',
    alt: 'Illustrated college administration dashboard on a monitor',
    caption: 'Illustrative cover, not a screenshot',
  },
  {
    id: 'studenthub', no: '07', category: 'dev', layout: 'narrow',
    title: 'StudentHub', subtitle: 'Student management REST API',
    summary: 'Student management with create, read, update and delete operations, built on FastAPI and SQLite.',
    details: ['REST API built with FastAPI', 'SQLite database', 'Create, read, update and delete student records'],
    note: 'Source code is not linked yet.',
    stack: ['FastAPI', 'SQLite', 'REST'],
    image: 'assets/projects/studenthub.webp',
    alt: 'Illustrated student records dashboard on a laptop',
    caption: 'Illustrative cover, not a screenshot',
  },
  {
    id: 'password', no: '08', category: 'dev', layout: 'wide',
    title: 'Password Strength Checker', subtitle: 'Cyber security internship project',
    summary: 'A project from my cyber security and digital forensics internship.',
    details: ['Developed during the Supraja Cyber Security & Digital Forensics internship'],
    note: 'Source code is not linked yet.',
    stack: [],
    image: 'assets/projects/password.webp',
    alt: 'Illustrated password strength meter on a laptop',
    caption: 'Illustrative cover, not a screenshot',
  },
  {
    id: 'chatbot', no: '09', category: 'ai', layout: 'narrow',
    title: 'Chatbot Using Deep Learning', subtitle: 'ExcelR internship project',
    summary: 'Built during my Deep Learning, NLP and AI internship at ExcelR.',
    details: ['Developed during the ExcelR Deep Learning, NLP and AI internship'],
    note: 'Source code is not linked yet.',
    stack: ['Deep Learning', 'NLP'],
    image: 'assets/projects/chatbot.webp',
    alt: 'Illustrated chatbot conversation on a monitor',
    caption: 'Illustrative cover, not a screenshot',
  },
];

// [name, icon key]. Icons are resolved in Skills.jsx; concepts without an official logo get a plain line icon.
export const skills = [
  ['Programming', [['Python', 'python'], ['C (basics)', 'c'], ['SQL', 'sql']]],
  ['Artificial Intelligence', [['Machine Learning', 'brain'], ['Deep Learning', 'circuit'], ['Natural Language Processing', 'lang'], ['Generative AI', 'sparkles'], ['Large Language Models', 'chat'], ['Computer Vision', 'eye']]],
  ['Libraries & Frameworks', [['NumPy', 'numpy'], ['Pandas', 'pandas'], ['Scikit-learn', 'sklearn'], ['OpenCV', 'opencv'], ['MediaPipe', 'mediapipe'], ['FastAPI', 'fastapi'], ['Flask', 'flask'], ['React', 'react']]],
  ['Web', [['HTML', 'html'], ['CSS', 'css']]],
  ['Databases', [['MySQL', 'mysql'], ['SQLite', 'sqlite']]],
  ['Tools', [['Git', 'git'], ['GitHub', 'github'], ['VS Code', 'vscode'], ['Jupyter Notebook', 'jupyter']]],
];

export const experience = [
  { when: '11 May – 15 July 2026', org: 'ExcelR EdTech Pvt. Ltd.', title: 'Internship in Deep Learning, NLP and AI', meta: 'Online', text: 'Project: Chatbot Using Deep Learning.' },
  { when: 'Internship', org: 'Supraja Cyber Security & Digital Forensics', title: 'Cyber security internship', meta: 'Selected intern', text: 'Project: Password Strength Checker.' },
];

export const education = [
  { when: 'Graduating 2027', title: 'B.Tech, Artificial Intelligence and Machine Learning', org: 'Bonam Venkata Chalamayya Institute of Technology and Science (BVCITS), Amalapuram, Andhra Pradesh' },
  { when: '2021 – 2023', title: 'Intermediate', org: 'AVS Junior College' },
];

export const achievements = [
  ['Konaseema Hackathon', 'Winner'],
  ['LeetCode', '100+ problems solved'],
  ['Volleyball', 'First prize'],
  ['Supraja Cyber Security', 'Internship selection'],
];

export const certifications = [
  ['AI Associate', 'Salesforce'],
  ['Python', 'HackerRank'],
  ['SQL (Basic)', 'HackerRank'],
  ['Problem Solving', 'HackerRank'],
  ['Cloud Computing, score 64', 'NPTEL'],
  ['Facial Recognition badge', 'Microsoft'],
];

// Original certificate files included in public/assets/certificates/.
export const certificates = [
  { title: 'Deep Learning / NLP / Artificial Intelligence Internship', issuer: 'ExcelR Edtech Pvt. Ltd. · APSCHE', date: '11 May – 11 July 2026 · Presented 15 July 2026', image: '/assets/certificates/excelr-dl-nlp-ai.webp', pdf: '/assets/certificates/excelr-dl-nlp-ai.pdf' },
  { title: 'ServiceNow Certified Application Developer (CAD)', issuer: 'ServiceNow', date: '3 June 2026', image: '/assets/certificates/servicenow-cad.webp', pdf: '/assets/certificates/servicenow-cad.pdf' },
  { title: 'ServiceNow Virtual Internship Program', issuer: 'ServiceNow · SmartBridge · AICTE', date: '19 May 2026', image: '/assets/certificates/servicenow-virtual-internship.webp', pdf: '/assets/certificates/servicenow-virtual-internship.pdf' },
  { title: 'Data Analytics', issuer: 'Talent Shine India Pvt. Ltd. · APSCHE', date: '14 April 2026', image: '/assets/certificates/talentshine-data-analytics.webp', pdf: '/assets/certificates/talentshine-data-analytics.pdf' },
  { title: 'HackMelaa 2026 – Centralised Hackathon', issuer: 'FEBE', date: '2026', image: '/assets/certificates/hackmelaa-2026.webp', pdf: '/assets/certificates/hackmelaa-2026.pdf' },
  { title: 'Agentforce Specialist', issuer: 'Salesforce', date: '29 December 2025', image: '/assets/certificates/salesforce-agentforce-specialist.webp', pdf: '/assets/certificates/salesforce-agentforce-specialist.pdf' },
  { title: 'Cloud Computing (12-week course)', issuer: 'NPTEL · IIT Kharagpur', date: 'July – October 2025 · Score: 64', image: '/assets/certificates/nptel-cloud-computing.webp', pdf: '/assets/certificates/nptel-cloud-computing.pdf' },
  { title: 'Machine Learning with Python', issuer: 'Talent Shine India Pvt. Ltd.', date: '1 July 2025', image: '/assets/certificates/talentshine-ml-python.webp', pdf: '/assets/certificates/talentshine-ml-python.pdf' },
  { title: 'Cyber Security Internship Completion', issuer: 'Supraja Technologies', date: '1 May – 1 July 2025', image: '/assets/certificates/supraja-cyber-security-internship.webp', pdf: '/assets/certificates/supraja-cyber-security-internship.pdf' },
];
