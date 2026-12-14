// Shared content for the 3D laptop screen and the workspace.
// Every fact here comes from Piyush's resume or existing portfolio.

export const PROFILE = {
  name: 'Piyush Kharola',
  role: 'Software Engineer & iOS Developer',
  email: 'kharolapiyush708@gmail.com',
  github: 'https://github.com/kharolapiyush',
  linkedin: 'https://www.linkedin.com/in/piyush-kharola-635530341',
  resume: 'assets/Piyush_Kharola_Resume.pdf',
  avatar: 'assets/img/piyush-avatar.jpg',
};

// The seven "files" of the portfolio. `id` matches a section id in index.html.
export const FILES = [
  {
    id: 'about', file: 'PiyushKharola.swift', label: 'About', icon: 'swift',
    code: [
      'import SwiftUI',
      '',
      '// Software Engineer · iOS Developer · Dehradun',
      'struct PiyushKharola: View {',
      '  let role = "Software Engineer & iOS Developer"',
      '  let degree = "B.Tech CSE, Graphic Era Hill University"',
      '  let graduating = 2028',
      '  let stack = ["Swift", "SwiftUI", "C++", "Python", "Java"]',
      '',
      '  var body: some View {',
      '    VStack(alignment: .leading, spacing: 12) {',
      '      Text("Piyush Kharola")',
      '        .font(.largeTitle.bold())',
      '      Label(role, systemImage: "swift")',
      '    }',
      '  }',
      '}',
    ],
  },
  {
    id: 'projects', file: 'Projects.xcodeproj', label: 'Projects', icon: 'proj',
    code: [
      '// Four projects, each with a case study',
      'enum Project: CaseIterable {',
      '  case timetableGenerator  // Python · C++ · Streamlit',
      '  case topicWiseQuiz       // Java 17 · Spring Boot',
      '  case nfcAttendancePro    // Flask · OpenCV · NFC',
      '  case cliECommerce        // C · file storage',
      '}',
      '',
      'for project in Project.allCases {',
      '  open(project.caseStudy)',
      '}',
    ],
  },
  {
    id: 'experience', file: 'History.git', label: 'Experience', icon: 'git',
    code: [
      '// git log --author="Piyush"',
      'let experience = [',
      '  Role(',
      '    title: "iOS Trainee Developer",',
      '    program: "iOS Student Developer Program",',
      '    with: "Apple × Infosys",',
      '    period: "Jul 2026 – Present",',
      '    stack: [.swift, .swiftUI, .xcode]',
      '  )',
      ']',
    ],
  },
  {
    id: 'education', file: 'Education.plist', label: 'Education', icon: 'plist',
    code: [
      'struct Education {',
      '  let school = "Graphic Era Hill University, Dehradun"',
      '  let degree = "B.Tech, Computer Science & Engineering"',
      '  let years = 2024...2028',
      '  let gpa = 8.4 // out of 10',
      '}',
    ],
  },
  {
    id: 'skills', file: 'Package.swift', label: 'Skills', icon: 'package',
    code: [
      '// swift-tools-version: 6.0',
      'import PackageDescription',
      '',
      'let package = Package(',
      '  name: "PiyushKharola",',
      '  dependencies: [',
      '    .languages("C", "C++", "Python", "Java", "Swift"),',
      '    .iOS("SwiftUI", "Xcode"),',
      '    .web("HTML", "CSS", "JavaScript", "Flask", "Spring Boot"),',
      '    .core("DSA", "OOP", "DBMS", "Machine Learning")',
      '  ]',
      ')',
    ],
  },
  {
    id: 'achievements', file: 'Achievements.json', label: 'Certifications', icon: 'json',
    code: [
      'let achievements: [Achievement] = [',
      '  .bootcamp("Infosys iOS Student Developer Program", 2026),',
      '  .course("NPTEL · Data Science for Engineers"),',
      '  .course("Infosys Springboard · Design Thinking"),',
      '  .hackathon("Hack-O-Holic 3.0", result: .runnerUp)',
      ']',
    ],
  },
  {
    id: 'contact', file: 'Contact.swift', label: 'Contact', icon: 'swift',
    code: [
      'struct Contact {',
      '  let email = "kharolapiyush708@gmail.com"',
      '  let github = "github.com/kharolapiyush"',
      '  let linkedin = "linkedin.com/in/piyush-kharola-635530341"',
      '  let location = "Dehradun, Uttarakhand, India"',
      '}',
    ],
  },
];

// ---------------------------------------------------------------------------
// Tiny Swift-ish syntax highlighter shared by the canvas screen and the DOM.
const KEYWORDS = new Set(('import struct let var some enum case func return for in true false class ' +
  'extension self static private public init if else guard while').split(' '));

export function tokenize(line) {
  const out = [];
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(@\w+)|(\b\d+(?:\.\d+)?\b)|(\.\w+)|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_\d"]+)/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[1]) out.push({ t: m[1], k: 'comment' });
    else if (m[2]) out.push({ t: m[2], k: 'string' });
    else if (m[3]) out.push({ t: m[3], k: 'keyword' });
    else if (m[4]) out.push({ t: m[4], k: 'number' });
    else if (m[5]) out.push({ t: m[5], k: 'member' });
    else if (m[6]) out.push({ t: m[6], k: KEYWORDS.has(m[6]) ? 'keyword' : /^[A-Z]/.test(m[6]) ? 'type' : 'plain' });
    else out.push({ t: m[0], k: 'plain' });
  }
  return out;
}

export function highlightHTML(line) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return tokenize(line).map(({ t, k }) => (k === 'plain' ? esc(t) : `<span class="tk-${k}">${esc(t)}</span>`)).join('');
}

export const SYNTAX = {
  light: { plain: '#1f2328', keyword: '#ad3da4', string: '#c41a16', comment: '#5d6c79', number: '#1c00cf', type: '#3900a0', member: '#326d74' },
  dark:  { plain: '#e6e7ea', keyword: '#fc5fa3', string: '#fc6a5d', comment: '#7f8c98', number: '#d0bf69', type: '#5dd8ff', member: '#67b7a4' },
};
