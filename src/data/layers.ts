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
  /** A tab straight after the points. It slides the deck to that chapter. */
  tab?: [label: string, chapter: 'about' | 'work' | 'projects'];
  contact?: Link[];
  /** Something to open, right under the lead. */
  action?: Link;
  media?: { type: 'video' | 'image'; src: string; poster?: string; label: string; credit: string; href?: string };
  facts?: [value: string, label: string][];
  highlights?: { title: string; kind: string; line?: string; facts?: [value: string, label: string][]; points: string[]; stack?: string[] }[];
  sections?: Section[];
  stack?: string[];
  links?: Link[];
}

export const person = {
  name: 'TJ Patel',
  role: 'Software engineer',
  email: 'tjpatel1809@gmail.com',
  github: 'https://github.com/tjpatel04',
  linkedin: 'https://www.linkedin.com/in/tejas-patel-3aa7b0254/',
  resume: '/tj-patel-resume.pdf',
};

export const layers: Layer[] = [
  {
    id: 'about', title: 'TJ Patel', kind: 'Software engineer', when: '2026',
    line: 'Hey, I’m TJ. I love building software that makes people’s lives easier.',
    points: [
      'I have a lot of experience in healthcare and startups, from Telemetrix to my current role at Ajaia.',
      'I graduated from Carnegie Mellon University in 2026 with a BS in Statistics and Machine Learning.',
      'I’ve also worked on a few fun projects.',
    ],
    tab: ['See my projects', 'projects'],
    contact: [
      [person.email, `mailto:${person.email}`],
      ['LinkedIn', person.linkedin],
      ['GitHub', person.github],
      ['Resume', person.resume],
    ],
    sections: [{
      heading: 'What I build with',
      points: [
        'Languages: Python, JavaScript, C, C#, SQL, R, HTML and CSS.',
        'Frameworks: React, Flask, FastAPI, Pydantic, NumPy, Pandas, Matplotlib and Playwright.',
        'Tools: Docker, Git, GitLab, Azure DevOps, Azure Data Studio, Postman, AWS, Grafana, Jupyter, Excel, Codex and Claude Code.',
      ],
    }, {
      heading: 'Off the clock',
      points: ['Baseball, basketball, golf and running.', 'Following the Warriors.'],
    }],
  },
  {
    id: 'ajaia', title: 'Ajaia', kind: 'Forward deployed engineer', when: 'May 2026 to now',
    line: 'Taking client AI products from discovery to rollout.',
    points: [
      'Lead client discovery and turn pain points into AI roadmaps.',
      'Architect and build tailored solutions that solve those pain points for each client.',
      'Run demos and present to clients and stakeholders.',
      'Deploy and lead rollouts, using adoption data to decide what’s next.',
    ],
    highlights: [
      {
        title: 'Nao Medical', kind: 'Patient portal, Jun 2026',
        line: 'A front-desk check-in portal for a New York City-based clinic chain.',
        facts: [['12', 'clinic sites'], ['2,000+', 'patients a week'], ['$100K+', 'payments collected']],
        points: [
          'Designed and built the portal, bringing digital check-in and copay collection into one place.',
          'Gave front-desk staff a single workspace for routine tasks outside the medical record system.',
          'Automated patient outreach to streamline front-desk operations.',
          'Led deployment and adoption across all 12 clinic sites, resolving issues clinic by clinic.',
        ],
        stack: ['React', 'JavaScript'],
      },
      {
        title: 'HR support agent', kind: 'Consulting firm',
        line: 'An AI agent that supports a consulting firm’s HR team.',
        points: [
          'Designed and built the agent in Copilot Studio to help automate 200 of the team’s 700 monthly requests.',
          'Set it up to give cited answers and route questions to HR specialists when a person is needed.',
          'Refined it through testing with HR staff, raising answer accuracy from 49% to 85% on the original baseline test.',
        ],
      },
      {
        title: 'Research agent', kind: 'Consulting firm',
        line: 'An AI agent that helps the same firm’s consultants with their research.',
        points: [
          'Built and deployed the agent, integrating it into the firm’s existing research workflow.',
          'Gave consultants research results with citations, so they can check the sources.',
          'Added escalation to the research team for when consultants need more support.',
        ],
      },
    ],
    stack: ['React', 'JavaScript', 'Python', 'Copilot Studio', 'Cloud services', 'LLM APIs'],
  },
  {
    id: 'seamtell', title: 'Seamtell', kind: 'Video intelligence project', when: 'Dec 2026',
    line: 'An AI platform that helps spot unsafe events on camera.',
    action: ['Watch the 27-second demo', '/media/seamtell-demo.mp4'],
    media: {
      type: 'video', src: '/media/seamtell-demo.mp4', poster: '/media/seamtell-demo.jpg',
      label: 'Seamtell walkthrough: reviewing an alert, confirming it, searching footage and checking the audit log',
      credit: 'Sample footage: MEVA dataset, Kitware / IARPA, CC BY 4.0, staged with actors.',
    },
    points: [
      'There’s far more security footage than people can watch, so Seamtell helps watch it for them.',
      'Uses an AI vision model to help detect unsafe events, like someone in a restricted area, a crowd forming or a vehicle too close to a person.',
      'Flags what happened and why, so a person can check the video and decide what to do next.',
      'Can be set up for different places, from train stations to warehouses and stores.',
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
    line: 'As a software engineer at Mok Sports, I helped build the backend for a fantasy football app.',
    points: [
      'Worked with other developers to design, build, and deploy the backend.',
      'Built REST API endpoints that sent live data from a SQL database on AWS RDS to the app.',
      'Documented the database and API so other developers could maintain and extend the app.',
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
    sections: [
      {
        heading: 'Coursework',
        points: [
          'Machine learning: Introduction to Machine Learning and Natural Language Processing.',
          'Statistics and data: Modern Regression, Advanced Data Analytics and Statistical Computing.',
          'Computer science: Fundamentals of Programming and Computer Science, Data Structures and Algorithms, and Algorithm Design and Analysis.',
          'Building software: Foundations of Software Engineering, Database Design and Development, and Designing Human Software.',
        ],
      },
      {
        heading: 'Activities',
        points: ['Sigma Phi Epsilon, Asian Students Association and Buggy.'],
      },
    ],
  },
  {
    id: 'landed', title: 'Landed', kind: 'Personal project', when: 'Dec 2026',
    line: 'A platform that finds the fastest drop in competitive Fortnite.',
    action: ['Open Landed', 'https://landed.dropcalc.workers.dev/'],
    media: {
      type: 'image', src: '/media/landed.jpg', href: 'https://landed.dropcalc.workers.dev/maps/fortnite-infinite',
      label: 'The Landed calculator showing a drop plan for a team of three',
      credit: 'Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic. This material is not official and is not endorsed by Epic.',
    },
    points: [
      'Every Fortnite match starts with players jumping from a flying bus, and landing first gives them a head start.',
      'Uses in-game physics and terrain data to simulate the best and fastest drop to the spot a player picks.',
      'Tested against hundreds of real player drops, including pros in tournaments.',
      'Shows players when to jump and lets them share the plan with their team.',
      'Free to use and built for the competitive Fortnite scene.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Cloudflare Workers'],
  },
  {
    id: 'bee', title: 'Flying Bees', kind: 'My first coding project', when: 'Spring 2023',
    line: 'The first thing I ever coded. You can play it.',
    points: [
      'Inspired by Google’s 2020 Earth Day bee game.',
      'Collect pollen, then find a flower of the same color to grow it.',
      'Two helper bees hunt for the nearest useful flower by themselves.',
      'Ported to the browser with the original speeds and slightly wobbly flower math.',
    ],
    stack: ['Python', 'CMU Graphics', 'Object-oriented programming'],
    links: [['View the full game code on GitHub', 'https://github.com/tjpatel04/Flying-Bees']],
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
        heading: 'Check out our races here',
        points: ['I raced all three years: hill 2 in 2024 and 2025, and hill 4 in 2026.'],
        links: [
          ['2024 race', 'https://www.youtube.com/watch?v=abkk786-YMw&t=9s'],
          ['2025 race', 'https://www.youtube.com/watch?v=m5LSYBD6B78&t=27s'],
          ['2026 race', 'https://www.youtube.com/watch?v=EXQ-UmJaRyE&t=44s'],
        ],
      },
      {
        heading: 'Rush Chair',
        points: [
          'Led recruitment events and planned rush themes and designs.',
          'Helped decide membership for the chapter.',
          'Also Social Chair, and took part in the Homeless Kids Education Fund.',
        ],
      },
    ],
  },
];
