export const projects = [
  {
    slug: 'Git-Project',
    title: 'MyGit Version Control',
    summary: 'A Java-based Git version control system built from custom data structures and AI-powered tools.',
    tags: ['Java', 'Python', 'Groq API', 'Git & GitHub'],
    year: '2026',
    overview: 'MyGit is a command-line version control system developed in Java, inspired by Git.' +
              ' It allows users to manage repositories, track file changes, create commits, work with branches, merge changes, and synchronize repositories through a simulated remote system.' +
              'The project was built from the ground up, with a focus on understanding how version control systems work internally, implementing core data structures, and exploring more advanced development concepts.',
    purpose: 'The main goal of this project was to gain a deeper understanding of version control systems by building one rather than simply using an existing tool.\n' +
        '\n' +
        'It provided practical experience with data structures, file management, hashing, algorithms, repository management, and software architecture, while also exploring how AI services can enhance developer workflows.',
    features: ['Repository & File Management',
      'Commit History & Version Control ',
    'Branching & Merging',
    'Reset, Revert & Undo',
    'Remote Repository Synchronization ',
    'Pull Request Management ',
    'AI-Powered Assistant ',
    'Voice Commit & Interactive CLI'],
    githubUrl: 'https://github.com/nikan85/Git-Project',
    demoUrl: '',
  },
  {
    slug: 'FootbalPrediction-Bot',
    title: 'Football Prediction Bot',
    summary: 'A Telegram bot for a football prediction contest',
    tags: ['Javascript', 'Telegram Bot API', 'Cloudflare'],
    year: '2026',
    overview: 'Football Prediction Bot is a serverless Telegram bot for running football score-prediction competitions. ' +
        'Players register, predict the score of upcoming matches through an inline-button interface, and earn points once the admin enters the real result. ' +
        'The bot is localized for Persian-speaking users, with Jalali (Persian) calendar dates and Iran time zone support. ' +
        'It runs entirely on Cloudflare\'s edge infrastructure, with no traditional server to manage.',
    purpose: 'The goal of the project is to make small-group prediction games easy to organize without spreadsheets or manual score counting. ' +
        'It automates the work an organizer would otherwise do by hand:' +
        ' collecting predictions before kickoff, locking them when a match starts, calculating points, and keeping the standings up to date.' +
        ' It also served as a hands-on project for building a complete, production-style bot with an admin panel, a database, scheduled jobs, and a maintainable modular codebase.',
    features: ['Live predictions', 'Smart scoring + Joker', 'Leaderboard', 'Admin panel in Telegram', 'Auto reminders'],
    githubUrl: 'https://github.com/nikan85/FootbalPrediction-Bot',
    demoUrl: '',
  },
  {
    slug: 'UNO-Project',
    title: 'UNO Game',
    summary: 'UNO card game featuring interactive gameplay and custom data structures.',
    tags: ['Java', 'JavaFX'],
    year: '2026',
    overview: 'A Java-based UNO card game developed with JavaFX, following the Model-View-Controller (MVC) architecture to separate game logic, user interface, and application control.' +
        ' The game features interactive gameplay with human and AI players, turn management, card matching, special actions, and scoring.' +
        ' It also incorporates custom data structures and algorithms to manage game elements efficiently, ensuring a modular and maintainable codebase.',
    purpose: 'The main purpose of this project was to apply data structures and algorithmic concepts to a practical, interactive application.\n' +
        '\n' +
        'It focuses on understanding how fundamental data structures can solve real-world programming problems, particularly in managing dynamic game states, player turns, card collections, and scoring systems.\n' +
        '\n' +
        'The project also aims to strengthen object-oriented programming skills, improve problem-solving abilities,' +
        ' and demonstrate how complex game mechanics can be organized into reusable and maintainable components.',
    features: ['Interactive Gameplay', 'AI Opponents', 'Multiple Game Modes', 'Custom Data Structures', 'Game Management', 'Scoring & Leaderboard'],
    githubUrl: '',
    demoUrl: '',
  },
  {
    slug: 'Twitter-Doc',
    title: 'Twitter Doc',
    summary: 'Project documentation site for advanced programming project',
    tags: ['HTML', 'CSS', 'Javascript'],
    year: '2026',
    overview: 'This project is a bilingual-feeling, Persian (RTL) documentation site for "X Simulator," a university Advanced Programming project' +
        ' that recreates the core of the X (Twitter) platform using Java, JavaFX, and MVC. ' +
        'The site turns a long PDF specification into an interactive experience. ' +
        'It covers the class hierarchy, entity fields, operations, token-billing rules, UI pages, and program flow. ' +
        'The whole interface imitates X\'s visual language: tweet-style cards, hashtags, verified badges, and a signature tweet at the end.',
    purpose: 'Turn a dense, text-heavy course specification into a clear, easy-to-navigate experience.' +
    'Sharpen my front-end, animation, and UX skills using only HTML, CSS, and vanilla JavaScript.' +
    'Create a polished, memorable deliverable that doubles as a portfolio piece.',
    features: ['Scroll-driven hero', 'Custom cursor', 'UI gallery', 'Reading-progress pill', 'Themes and responsiveness'],
    githubUrl: '',
    demoUrl: 'https://nikan85.github.io/Twitter-Doc/',
  },
  {
    slug: '2048-Doc',
    title: '2048 Doc',
    summary: 'Project documentation site for basic programing final project',
    tags: ['HTML', 'CSS', 'Javascript'],
    year: '2026',
    overview: 'This is a responsive documentation site for a university final project at the University of Isfahan:' +
        ' a console-based implementation of the 2048 puzzle game in C/C++.' +
        ' The site presents the project\'s rules, data structures, requirements, bonus features and coding conventions in a clean, minimal layout.' +
        ' Its look is inspired by the game\'s cream, yellow and brick-orange palette, with a programming flavor throughout.',
    purpose: 'The goal was to turn a plain PDF specification into an interactive, easy-to-read web document that works on both phones and laptops.' +
        ' It also served as a hands-on exercise in building a polished, dependency-free front end: custom UI components,' +
        ' scroll-based interactions, right-to-left typography, and print-ready output.',
    features: ['Custom cursor','Print to PDF', 'Themes and responsiveness', 'Reading-progress pill'],
    githubUrl: '',
    demoUrl: 'https://nikan85.github.io/2048-Doc/',
  },

];
