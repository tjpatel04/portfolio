// Single source of truth for the copy.
// Facts come from TJ's resumes and each project's own notes. Where resumes disagree, the newest wins.
// Do not add claims or numbers that are in none of them.

export type Link = [label: string, href: string];

export interface Section {
  heading: string;
  when?: string;
  points: string[];
  links?: Link[];
}

export interface Layer {
  id: string;
  title: string;
  kind: string;
  when: string;
  /** The one sentence a recruiter should leave with. Shown under the deck and at the top of the sheet. */
  line: string;
  points?: string[];
  /** Something to open, right under the lead. */
  action?: Link;
  media?: { type: 'video' | 'image'; src: string; poster?: string; label: string; credit: string; href?: string };
  facts?: [value: string, label: string][];
  highlights?: { title: string; kind: string; points: string[]; link?: Link }[];
  sections?: Section[];
  stack?: string[];
  links?: Link[];
}

export const person = {
  name: 'TJ Patel',
  role: 'Software engineer',
  linkedin: 'https://www.linkedin.com/in/tejas-patel-3aa7b0254/',
  resume: '/tj-patel-resume.pdf',
};

export const layers: Layer[] = [
  {
    id: 'about', title: 'TJ Patel', kind: 'Software engineer', when: '2026',
    line: 'I build AI products with the people who use them.',
    points: [
      'Software engineer at Ajaia, building for healthcare, transportation and professional-services clients.',
      'I find where the work hurts, build the thing, and help get it into people’s hands.',
      'Carnegie Mellon ’26, Statistics and Machine Learning.',
    ],
    sections: [{
      heading: 'What I build with',
      points: [
        'Languages: Python, JavaScript, C, C#, SQL, R, HTML and CSS.',
        'Frameworks: React, Flask, FastAPI, Pydantic, NumPy, Pandas, Matplotlib and Playwright.',
        'Tools: Docker, Git, GitLab, Azure DevOps, Azure Data Studio, Postman, AWS, Grafana, Jupyter, Excel, Codex and Claude Code.',
      ],
    }],
  },
  {
    id: 'ajaia', title: 'Ajaia', kind: 'Forward deployed engineer', when: 'May 2026 to now',
    line: 'Taking client AI products from discovery to rollout.',
    points: [
      'Lead client discovery and turn pain points into AI roadmaps.',
      'Build the apps, from healthcare automation and physician matching to video analytics.',
      'Run demos and rollouts, and use adoption data to decide what’s next.',
    ],
    highlights: [
      {
        title: 'Nao Medical', kind: 'Patient portal',
        points: [
          'Deployed across 16 clinics, serving 2,000+ patients a week.',
          '$100K+ in patient payments collected through digital check-in.',
        ],
        link: ['See the patient portal', '#nao'],
      },
      {
        title: 'MTA', kind: 'TransitVision prototype',
        points: [
          'Flagged track intrusions, crowd risks and assaults in sampled footage for operator review.',
          'Gave operators controls to escalate, dismiss, log decisions and tune sensitivity.',
        ],
      },
      {
        title: 'HR agent', kind: 'Consulting firm',
        points: [
          'Built in Copilot Studio to address 200 of 700 monthly requests, with cited answers and escalation.',
          'Raised answer accuracy from 49% to 85% on the original baseline test.',
        ],
      },
      {
        title: 'Research agent', kind: 'Consulting firm',
        points: [
          'Deployed inside the firm’s research workflow, returning cited results.',
          'Hands off to the research team through built-in escalation.',
        ],
      },
    ],
    stack: ['React', 'JavaScript', 'Python', 'Copilot Studio', 'Cloud services', 'LLM APIs'],
  },
  {
    id: 'nao', title: 'Nao Medical', kind: 'Patient portal at Ajaia', when: 'Jun 2026',
    line: 'A check-in portal used by 2,000+ patients a week.',
    facts: [['16', 'clinic sites'], ['2,000+', 'patients a week'], ['$100K+', 'payments collected']],
    points: [
      'Built and deployed digital check-in and copay collection.',
      'Gave front-desk staff a workspace for routine work outside the medical record system.',
      'Automated patient outreach and cut schedule refreshes from every 30 minutes to every 15.',
      'Monitored adoption and fixed issues clinic by clinic.',
    ],
    stack: ['React', 'JavaScript'],
  },
  {
    id: 'seamtell', title: 'Seamtell', kind: 'Video intelligence project', when: 'Dec 2026',
    line: 'Video intelligence that explains every alert.',
    action: ['Watch the 27-second demo', '/media/seamtell-demo.mp4'],
    media: {
      type: 'video', src: '/media/seamtell-demo.mp4', poster: '/media/seamtell-demo.jpg',
      label: 'Seamtell walkthrough: reviewing an alert, confirming it, searching footage and checking the audit log',
      credit: 'Sample footage: MEVA dataset, Kitware / IARPA, CC BY 4.0, staged with actors.',
    },
    points: [
      'Turns video files and camera streams into events for a person to review.',
      'Shows why each alert fired, then lets the reviewer confirm, escalate or dismiss it.',
      'Runs detection, tracking and rules locally, with no face recognition.',
      'Starts from six templates: security, perimeter, transit, retail, warehouse and traffic.',
      'A working prototype, not yet in production.',
    ],
    stack: ['React', 'Python', 'FastAPI', 'YOLOX', 'ONNX Runtime', 'SQLite', 'FFmpeg'],
  },
  {
    id: 'telemetrix', title: 'Telemetrix', kind: 'Software engineer', when: '2025 to 2026',
    line: 'Live glucose dashboards and clinical reporting.',
    sections: [
      {
        heading: 'Software engineer co-op', when: 'Oct 2025 to Jan 2026',
        points: [
          'Built a full-stack platform for real-time Dexcom glucose data.',
          'Created the React dashboard, with time ranges, trends and health statistics.',
          'Wrote the REST APIs, patient authentication and credential storage.',
        ],
      },
      {
        heading: 'Software engineer intern', when: 'Jun to Aug 2025',
        points: [
          'Worked with clinical teams to define reporting thresholds.',
          'Visualized glucose, blood pressure and weight for clinical review.',
          'Deployed reporting as a FastAPI service with automated CI/CD.',
          'Tracked API and database health in Grafana.',
        ],
      },
    ],
    stack: ['React', 'Flask', 'FastAPI', 'Python', 'SQL', 'Pydantic', 'Matplotlib', 'Chart.js', 'Tailwind CSS', 'Azure DevOps', 'Grafana'],
  },
  {
    id: 'mok', title: 'Mok Sports', kind: 'Software engineer', when: '2025',
    line: 'The backend for a fantasy football app.',
    points: [
      'Built the backend from concept through deployment, alongside the app’s other developers.',
      'Created REST endpoints serving live data from SQL on AWS RDS.',
      'Documented the database and API so the app could be maintained and scaled.',
    ],
    stack: ['C#', 'REST API', 'SQL', 'AWS RDS', 'Azure Data Studio'],
  },
  {
    id: 'viatris', title: 'Viatris', kind: 'Corporate affairs intern', when: 'Summer 2024',
    line: 'Sustainability research and benchmarking.',
    points: [
      'Analyzed hundreds of peer sustainability reports and websites.',
      'Organized the data in Excel and visualized it in R.',
      'Helped create a peer benchmark report and present it to executive leaders.',
    ],
    stack: ['R', 'Excel'],
  },
  {
    id: 'cmu', title: 'Carnegie Mellon', kind: 'Education', when: '2022 to 2026',
    line: 'BS in Statistics and Machine Learning.',
    points: [
      'Machine learning, NLP and modern regression.',
      'Algorithms, software engineering and database design.',
      'Data analytics, statistical computing and designing human software.',
      'Sigma Phi Epsilon, Asian Students Association and Buggy.',
    ],
    sections: [{
      heading: 'Software engineering project: NodeBB', when: 'Spring 2025',
      points: [
        'Refactored complex JavaScript and resolved SonarCloud warnings, improving reliability by 25%.',
        'Added unit tests to CI, increasing coverage by 15%.',
      ],
    }],
  },
  {
    id: 'landed', title: 'Landed', kind: 'Personal project', when: 'Dec 2026',
    line: 'A free drop calculator for competitive Fortnite.',
    action: ['Open Landed', 'https://landed.dropcalc.workers.dev/'],
    media: {
      type: 'image', src: '/media/landed.jpg', href: 'https://landed.dropcalc.workers.dev/maps/fortnite-infinite',
      label: 'The Landed calculator showing a drop plan for a team of three',
      credit: 'Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic. This material is not official and is not endorsed by Epic.',
    },
    points: [
      'Click the bus route and your spot to learn when to jump.',
      'Plans drops for solos through squads, shared with one link.',
      'Reads the bus route from a screenshot without uploading it.',
      'Timings are checked against real pro drops.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Cloudflare Workers'],
  },
  {
    id: 'bee', title: 'Flying Bees', kind: 'My first coding project', when: 'Spring 2023',
    line: 'The first thing I ever coded. You can play it.',
    points: [
      'A Python game inspired by Google’s Earth Day bee.',
      'Collect pollen, then find a flower of the same color to grow it.',
      'Two helper bees hunt for the nearest useful flower by themselves.',
      'Ported to the browser with the original speeds and slightly wobbly flower math.',
    ],
    stack: ['Python', 'CMU Graphics', 'Object-oriented programming'],
    links: [['Original source', 'https://github.com/tjpatel04/Flying-Bees']],
  },
  {
    id: 'beyond', title: 'Sigma Phi Epsilon', kind: 'Leadership', when: 'Carnegie Mellon',
    line: 'Led 100+ members and a second-place Buggy team.',
    facts: [['100+', 'members led'], ['2nd', 'place at Sweepstakes']],
    sections: [
      {
        heading: 'Head Buggy Chair',
        points: [
          'Led 100+ members in CMU’s student-built buggy racing program.',
          'Ran budgets, weekly meetings, early-morning rolls and near-daily spring practices.',
          'Planned competition prep for a second-place Sweepstakes finish.',
        ],
        links: [['What is Buggy?', 'https://cmubuggy.org/']],
      },
      {
        heading: 'Rush Chair',
        points: [
          'Led recruitment events and planned rush themes and designs.',
          'Helped decide membership for the chapter.',
          'Also Social Chair, and took part in the Homeless Kids Education Fund.',
        ],
      },
      {
        heading: 'Off the clock',
        points: ['Baseball, basketball, golf and running.', 'Curating playlists and following the Warriors.'],
      },
    ],
  },
  {
    id: 'contact', title: 'Say hi', kind: 'Contact', when: 'Any time',
    line: 'The best way to reach me is email.',
    links: [['tpatel@alumni.cmu.edu', 'mailto:tpatel@alumni.cmu.edu'], ['LinkedIn', 'https://www.linkedin.com/in/tejas-patel-3aa7b0254/'], ['GitHub', 'https://github.com/tjpatel04'], ['Resume', '/tj-patel-resume.pdf']],
  },
];
