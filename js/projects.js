// Project data (from the existing case studies, resume and source code)
// and the small illustrative previews shown in the Projects "simulator".

export const PROJECTS = [
  {
    id: 'timetable', short: 'Timetable Generator', page: 'timetable-generator.html',
    name: 'Advanced Timetable Generator & Conflict Resolver',
    kicker: 'Scheduling · Constraint satisfaction', timeline: 'Jan – Apr 2026',
    summary: 'Generates college timetables, flags scheduling conflicts, and supports local repairs when classes need to move.',
    problem: 'College schedules must fit classes into rooms and time slots without double-booking teachers, rooms or student groups.',
    features: [
      'C++ constraint solver using backtracking and greedy heuristics',
      'Conflict detection, review and manual edits',
      'Minimal-change rescheduling that keeps unaffected assignments',
      'Views by section, faculty or room, workload analytics and PDF export',
    ],
    stack: ['Python', 'C++', 'Streamlit', 'Backtracking', 'Greedy heuristics'],
    repo: 'https://github.com/kharolapiyush/Time_Table_Generator_and_Conflict_Resolver',
  },
  {
    id: 'quiz', short: 'TopicWise Quiz', page: 'topicwise-quiz.html',
    name: 'TopicWise Quiz Generator',
    kicker: 'Web app · Topic-based quizzes', timeline: '',
    summary: 'Students take topic-based quizzes and track scores; an admin interface generates quiz links and shows the leaderboard.',
    problem: 'Running a topic-specific quiz means choosing questions, distributing access and collecting scores.',
    features: [
      'Topic-based quizzes drawn from a question bank',
      'Sign-in and score submission through a Spring Boot REST API',
      'Admin quiz-link generation',
      'Student leaderboard for admins',
    ],
    stack: ['Java 17', 'Spring Boot', 'REST APIs', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/kharolapiyush/Quiz_Generator',
  },
  {
    id: 'nfc', short: 'NFC Attendance Pro', page: 'nfc-attendance.html',
    name: 'NFC Attendance Pro',
    kicker: 'Attendance · NFC & computer vision', timeline: 'Jul – Dec 2025',
    summary: 'Checks students in with an NFC card reader, verifies them with a webcam photo, and pushes live attendance updates.',
    problem: 'Classroom attendance needs a quick check-in flow and records that are easy to review later.',
    features: [
      'NFC check-in with OpenCV webcam capture saved at scan time',
      'Live present/absent lists and statistics over WebSockets',
      'Session management, duplicate-scan prevention and manual entry',
      'Excel-based student records and PDF report generation',
    ],
    stack: ['Python', 'Flask', 'Flask-SocketIO', 'NFC', 'OpenCV', 'Pandas', 'ReportLab'],
    repo: '',
  },
  {
    id: 'cli', short: 'CLI E-Commerce', page: 'cli-ecommerce.html',
    name: 'Command-Line E-Commerce System',
    kicker: 'C · Menu-driven shopping workflow', timeline: 'Jul – Dec 2025',
    summary: 'A console shopping system in C: sign up, log in, browse products, and manage a cart stored in text files.',
    problem: 'A shopping system has to keep catalog data, each shopper’s selections and order state organised.',
    features: [
      'Sign-up and login against a text-file customer store',
      'Product catalog loaded from items.txt',
      'View and edit a cart tied to the customer ID',
      'Organised into product, cart and order modules',
    ],
    stack: ['C', 'File I/O', 'Modular design'],
    repo: '',
  },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const grid = [
  ['DSA', 'OS', '', 'DBMS', 'Lab'],
  ['Math', 'DSA', 'OOP', '', 'OS'],
  ['DBMS', '', 'DSA', 'OOP', 'Math'],
  ['OS', 'OOP', 'Math', 'DSA', ''],
  ['Lab', 'DBMS', '', 'Math', 'OOP'],
];

export function renderPreview(id) {
  switch (id) {
    case 'timetable':
      return `<div class="pv pv-tt">
        <div class="pv-tt-head"><b>Section A · Week view</b><span class="pv-pill warn">1 conflict</span></div>
        <div class="pv-tt-grid">
          <span></span>${days.map((d) => `<span class="pv-day">${d}</span>`).join('')}
          ${grid.map((row, r) => `<span class="pv-slot">${9 + r}:00</span>` + row.map((c, d) =>
            `<span class="pv-cell ${c ? 'c-' + c.toLowerCase() : ''} ${r === 2 && d === 2 ? 'conflict' : ''}">${c}</span>`).join('')).join('')}
        </div>
        <div class="pv-tt-foot"><span>Room 204 double-booked · Wed 11:00</span><button type="button" tabindex="-1">Repair locally</button></div>
      </div>`;
    case 'quiz':
      return `<div class="pv pv-quiz">
        <div class="pv-q-top"><b>Data Structures</b><span>Question 3 / 10</span></div>
        <div class="pv-q-bar"><span style="width:30%"></span></div>
        <p class="pv-q-text">Which structure gives O(1) average lookup by key?</p>
        <ul class="pv-q-opts"><li>Linked list</li><li class="sel">Hash table</li><li>Binary heap</li><li>Stack</li></ul>
        <div class="pv-q-board"><b>Leaderboard</b><ol><li><span>Student A</span><span>9/10</span></li><li><span>Student B</span><span>8/10</span></li><li><span>Student C</span><span>7/10</span></li></ol></div>
      </div>`;
    case 'nfc':
      return `<div class="pv pv-nfc">
        <div class="pv-nfc-scan"><span class="pv-wave"></span><div><b>Card scanned</b><small>UID verified · photo saved</small></div></div>
        <div class="pv-nfc-stats"><div><b>24</b><small>Present</small></div><div><b>6</b><small>Absent</small></div><div><b>80%</b><small>Attendance</small></div></div>
        <ul class="pv-nfc-list">
          <li><span>Student 01</span><em class="ok">Present</em></li>
          <li><span>Student 02</span><em class="ok">Present</em></li>
          <li><span>Student 03</span><em>Absent</em></li>
          <li><span>Student 04</span><em class="ok">Present</em></li>
        </ul>
        <div class="pv-nfc-foot"><span class="live-dot"></span>Live via WebSocket · Export PDF</div>
      </div>`;
    case 'cli':
      return `<div class="pv pv-term"><pre>$ ./eomers2

===== ViewKart Main Menu =====
1. Login
2. Signup
3. Exit
Enter your choice: 1
Enter username: <i>●●●●</i>
Login successful! Your ID is 3

===== Customer Menu =====
1. View Cart
2. View Items
3. Edit Cart
4. Logout
5. Exit
Enter your choice: <span class="cursor">▌</span></pre></div>`;
    default: return '';
  }
}
