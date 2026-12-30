export const navigation = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const profile = {
  name: 'Daanish Ahmad Mufti',
  shortName: 'Daanish Mufti',
  headline: ['Software engineer', 'and developer.'],
  deck:
    'I build web platforms, desktop software, Android apps and computer-vision tools, from React and Node back ends to AI that runs on the phone. Computer Science at GIKI, internships at 99 Technologies and Synergy-IT, four apps on Google Play.',
  about:
    'I like taking an idea all the way to something people can install. At Synergy-IT I moved between React, Node, Python and .NET in six weeks. At 99 Technologies I built a real-time screen detection and OCR system, then worked full time on Clear, the company’s disk-wiping software. In my own time I ship Android apps that run their AI on the device, so nothing leaves the phone.',
  photo: '/media/profile.jpg',
  resume: '/media/daanish-resume.pdf',
  resumeUpdated: 'November 2026',
  location: 'Pakistan',
}

export const contactLinks = [
  { label: 'Email', value: 'daanishmufti@gmail.com', href: 'mailto:daanishmufti@gmail.com' },
  {
    label: 'LinkedIn',
    value: 'in/daanish-mufti',
    href: 'https://www.linkedin.com/in/daanish-mufti-1451a0290/',
  },
  { label: 'GitHub', value: 'daanishmufti', href: 'https://github.com/daanishmufti' },
]

export const experiences = [
  {
    id: '99tech',
    company: '99 Technologies',
    role: 'Software Engineer Intern',
    period: 'Feb 2026 – Sep 2026',
    short: 'Feb – Sep 2026',
    roles: [
      {
        title: 'Software Engineer Intern',
        type: 'Full time',
        period: 'Jun 2026 – Sep 2026',
        summary: 'Clear, the company’s disk-wiping software (C++, gRPC, Electron): front-end features, Bash and GitHub Actions automation, the update pipeline and Sentry.',
        highlights: [
          'Contributed to the development and automation of Clear, the company’s disk-wiping software built with C++, gRPC and Electron, including front-end work implementing and refining its features and workflows.',
          'Built automation with Bash scripts and GitHub Actions, batch configuration automation for large-scale device wiping, and parts of the automated update pipeline for forced and optional updates.',
          'Configured Sentry for application error monitoring and tracking, and worked extensively on diagnostics, debugging and bug fixes across the product.',
        ],
      },
      {
        title: 'Python Developer',
        type: 'Part time',
        period: 'Feb 2026 – May 2026',
        summary: 'A real-time computer-vision system that finds a laptop screen in a live camera feed and reads it with OCR.',
        highlights: [
          'Worked in a development team on a computer-vision system that finds a laptop screen in a live camera feed and reads it with OCR.',
          'Built partial-lock tracking that keeps the last good screen edges through glare or a reboot, so recognition stays stable in real time.',
          'Used Sobel and Canny edge detection to find the screen boundary, then aligned and enhanced the view into an OCR-ready image.',
        ],
        project: 'screen-tracker',
      },
    ],
  },
  {
    id: 'synergy',
    company: 'Synergy-IT Pakistan',
    role: 'Software Engineer Intern',
    period: 'Jul 2025 – Aug 2025',
    short: 'Jul – Aug 2025',
    roles: [
      {
        title: 'Software Engineer Intern',
        type: 'Full time, 6 weeks',
        period: 'Jul 2025 – Aug 2025',
        summary: 'Full-stack work across React, Node, Python and .NET: a .NET 8 migration, a Stripe payment module and an OCR PDF comparison tool.',
        highlights: [
          'Started on React front-end work and moved to full-stack development across MERN, Python, .NET and Umbraco.',
          'Migrated the Synergy website from .NET 4 to .NET 8 on Umbraco CMS.',
          'Built React components for the Markeet marketing platform and a custom Stripe payment module across front end and back end.',
          'Built a PDF comparison tool with Python and OCR, a React and Node task manager, and a digital book reader with highlighting and text-to-speech.',
          'Gave a technical talk on Micro Frontends and GraphQL.',
        ],
      },
    ],
  },
  {
    id: 'giki',
    company: 'GIKI',
    role: 'BS Computer Science',
    period: '2023 – 2027',
    short: '2023 – 2027',
    roles: [
      {
        title: 'BS Computer Science',
        type: 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology',
        period: '2023 – 2027',
        highlights: [],
      },
    ],
  },
]

/*
 * status.tone: live = on a public store, repo = public source, dev = in development, private = private build
 */
export const featuredProjects = [
  {
    id: 'roomscan',
    cycle: true,
    tags: ['Android', 'Computer vision'],
    title: 'Room Scan',
    tagline: 'Scan a whole home with an Android phone. The 3D model is built on the phone.',
    description:
      'Walk slowly through each room and Room Scan tracks where you are, shows what you have already covered and photographs the rooms as you go. When you finish, the phone turns those photos into a textured 3D model you can view as a dollhouse, a floor plan or a first-person walk-through. No cloud, no uploads, no LiDAR.',
    category: 'Android app',
    stack: ['Kotlin', 'Jetpack Compose', 'ARCore', 'On-device 3D reconstruction'],
    status: { label: 'On Google Play', tone: 'live' },
    icon: '/media/apps/roomscan/icon.webp',
    feature: '/media/apps/roomscan/feature.webp',
    accent: '#14b8a6',
    gallery: [
      '/media/apps/roomscan/gallery-1.webp',
      '/media/apps/roomscan/gallery-2.webp',
    ],
    screens: [
      '/media/apps/roomscan/screen-1.webp',
      '/media/apps/roomscan/screen-2.webp',
      '/media/apps/roomscan/screen-3.webp',
      '/media/apps/roomscan/screen-4.webp',
    ],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.roomscan.app',
        kind: 'store',
      },
      { label: 'App website', href: '/roomscan/', kind: 'site' },
    ],
  },
  {
    id: 'arscale',
    tags: ['Android', 'Computer vision'],
    title: 'ARScale',
    tagline: 'Measure anything with your camera, live in 3D.',
    description:
      'An AR tape measure. Place points to measure length, height, area and volume; tap an object and an on-device MobileSAM model outlines it; or build a live 3D surface of the room from ARCore depth.',
    category: 'Android app',
    stack: ['React Native', 'Kotlin', 'ARCore Raw Depth', 'MobileSAM (ONNX)', 'TSDF reconstruction'],
    status: { label: 'On Google Play', tone: 'live' },
    icon: '/media/apps/arscale/icon.webp',
    feature: '/media/apps/arscale/feature.webp',
    accent: '#d7f20c',
    gallery: [
      '/media/apps/arscale/gallery-1.webp',
      '/media/apps/arscale/gallery-2.webp',
      '/media/apps/arscale/gallery-3.webp',
    ],
    screens: ['/media/apps/arscale/screen-1.webp'],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.arscale.app',
        kind: 'store',
      },
      { label: 'App website', href: '/arscale/', kind: 'site' },
      { label: 'Privacy policy', href: 'https://daanishmufti.github.io/arscale-privacy/', kind: 'doc' },
    ],
  },
  {
    id: 'scanhisaab',
    tags: ['Android'],
    title: 'ScanHisaab',
    tagline: 'On-device receipt scanner and budget tracker.',
    description:
      'Point the phone at a paper receipt and ScanHisaab reads the merchant, date and total, keeps a running tally and warns you before you go over a monthly or yearly budget. No backend, no account, no telemetry: nothing leaves the phone.',
    category: 'Android app',
    stack: ['React Native', 'Expo', 'Google ML Kit text recognition'],
    status: { label: 'On Google Play', tone: 'live' },
    icon: '/media/apps/scanhisaab/icon.webp',
    feature: '/media/apps/scanhisaab/feature.webp',
    accent: '#7c3aed',
    gallery: [],
    screens: [
      '/media/apps/scanhisaab/screen-1.webp',
      '/media/apps/scanhisaab/screen-2.webp',
      '/media/apps/scanhisaab/screen-3.webp',
      '/media/apps/scanhisaab/screen-4.webp',
    ],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.daanishmufti.receiptiq',
        kind: 'store',
      },
      { label: 'GitHub', href: 'https://github.com/daanishmufti/ScanHisaab', kind: 'code' },
    ],
  },
  {
    id: 'mirrorcut',
    tags: ['Android', 'Computer vision'],
    title: 'Mirror Cut',
    tagline: 'Try a haircut or beard on your own face before the barber does.',
    description:
      'Take a selfie and try beard styles, hair colours and haircuts copied from a reference photo. A quantised HairFastGAN runs on a mid-range Android phone in about 34 seconds per cut, so photos never leave the device: no account, no subscription.',
    category: 'Android app',
    stack: ['Kotlin', 'Jetpack Compose', 'MediaPipe', 'ONNX Runtime', 'HairFastGAN'],
    status: { label: 'On Google Play', tone: 'live' },
    icon: '/media/apps/mirrorcut/icon.webp',
    feature: '/media/apps/mirrorcut/feature.webp',
    accent: '#e11d48',
    gallery: [
      '/media/apps/mirrorcut/gallery-1.webp',
      '/media/apps/mirrorcut/gallery-2.webp',
      '/media/apps/mirrorcut/gallery-3.webp',
      '/media/apps/mirrorcut/gallery-4.webp',
      '/media/apps/mirrorcut/gallery-5.webp',
    ],
    screens: [],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.mirrorcut.app',
        kind: 'store',
      },
      { label: 'Privacy policy', href: 'https://daanishmufti.github.io/mirrorcut-privacy/', kind: 'doc' },
    ],
  },
  {
    id: 'screen-tracker',
    tags: ['Computer vision'],
    title: 'Laptop Screen Tracker + OCR',
    tagline: 'Finds a laptop screen in a live camera feed and reads it.',
    description:
      'Sobel and Canny edge detection find and track the screen boundary in real time. A partial lock keeps the last good edges through glare or a reboot, so tracking stays stable, and the view is aligned and enhanced into a clean, OCR-ready image. Built during the 99 Technologies internship.',
    category: 'Computer vision',
    stack: ['Python', 'OpenCV', 'Sobel / Canny edges', 'Perspective warp', 'OCR'],
    status: { label: 'Public repo', tone: 'repo' },
    icon: null,
    feature: '/media/apps/screen-tracker/demo-card.webp',
    video: {
      src: '/media/apps/screen-tracker/demo.mp4',
      poster: '/media/apps/screen-tracker/demo-card.webp',
    },
    accent: '#6b5ce7',
    gallery: [
      '/media/apps/screen-tracker/demo-card.webp',
      '/media/apps/screen-tracker/demo-2.webp',
      '/media/apps/screen-tracker/demo-3.webp',
      '/media/apps/screen-tracker/gui.webp',
      '/media/apps/screen-tracker/gui-2.webp',
    ],
    screens: [],
    links: [{ label: 'GitHub', href: 'https://github.com/daanishmufti/CamScreen', kind: 'code' }],
  },
  {
    id: 'airdrop',
    tags: ['Android'],
    title: 'AirDrop for Android',
    tagline: 'AirDrop-style file sharing between Android phones, with no cloud.',
    description:
      'Phones find each other on the local network over mDNS and send files directly over a TCP socket in 16 KB chunks, so nothing leaves the LAN. The interface follows the feel of the original: a radar of nearby people, spring physics and frosted glass.',
    category: 'Android app',
    stack: ['Kotlin', 'Jetpack Compose', 'NSD / mDNS', 'TCP sockets'],
    status: { label: 'In development', tone: 'dev' },
    icon: '/media/apps/airdrop/icon.webp',
    feature: '/media/apps/airdrop/feature.webp',
    accent: '#3b82f6',
    gallery: [
      '/media/apps/airdrop/gallery-1.webp',
      '/media/apps/airdrop/gallery-2.webp',
      '/media/apps/airdrop/gallery-3.webp',
    ],
    screens: [
      '/media/apps/airdrop/screen-1.webp',
      '/media/apps/airdrop/screen-2.webp',
      '/media/apps/airdrop/screen-3.webp',
    ],
    links: [
      { label: 'Privacy policy', href: 'https://daanishmufti.github.io/airdrop-privacy/', kind: 'doc' },
    ],
  },
  {
    id: 'payproof',
    tags: ['Android'],
    title: 'PayProof',
    tagline: 'Every payment, proven.',
    description:
      'Turns a shop’s Android phone into a payment soundbox for Easypaisa, JazzCash, Raast, SadaPay, NayaPay and Pakistani banks. Each verified credit is announced aloud in English or Urdu, and a customer’s “I already paid” screenshot is checked against the money that actually arrived. Everything runs on the phone, with no internet permission.',
    category: 'Android app',
    stack: ['Kotlin', 'Jetpack Compose', 'Notification parsing', 'Text-to-speech'],
    status: { label: 'In development', tone: 'dev' },
    icon: '/media/apps/payproof/icon.webp',
    feature: '/media/apps/payproof/feature.webp',
    accent: '#16a34a',
    gallery: ['/media/apps/payproof/gallery-1.webp'],
    screens: [],
    links: [],
  },
]

/* Projects carried over from the previous site. */
export const moreProjects = [
  {
    id: 'borrowbee',
    category: 'Web',
    tags: ['Web'],
    title: 'BorrowBee',
    stack: 'Full-Stack Web',
    description: 'Book lending and borrowing platform for communities.',
    href: 'https://github.com/daanishmufti/BorrowBee',
    image: '/media/project-borrowbee.png',
  },
  {
    id: 'giki-olx',
    category: 'Web',
    tags: ['Web'],
    title: 'GIKI-OLX Marketplace',
    stack: 'React + Express',
    description:
      'Marketplace platform for the GIKI community, built as a structured alternative to WhatsApp-based buying and selling.',
    href: 'https://giki-olx-frontend.onrender.com',
    note: 'The source is private.',
    image: '/media/apps/giki-olx/screen-home.webp',
    gallery: [
      '/media/apps/giki-olx/screen-home.webp',
      '/media/apps/giki-olx/screen-listings.webp',
      '/media/apps/giki-olx/screen-post.webp',
    ],
  },
  {
    id: 'tutormate',
    category: 'Web',
    tags: ['Web'],
    title: 'TutorMate',
    stack: 'React + FastAPI + LangChain',
    description:
      'Learning companion with assistant flows, notes, quizzes and progress tracking for student-focused study.',
    href: null,
    note: 'The source is private.',
    image: '/media/apps/tutormate/quiz.webp',
    gallery: [
      '/media/apps/tutormate/quiz.webp',
      '/media/apps/tutormate/notes.webp',
      '/media/apps/tutormate/question.webp',
      '/media/apps/tutormate/result.webp',
      '/media/apps/tutormate/progress.webp',
    ],
  },
  {
    id: 'sorting',
    category: 'C++ and games',
    tags: ['C++ and games'],
    title: 'Sorting Visualiser',
    stack: 'C++ / SFML',
    description: 'Interactive sorting visualiser with speed and dataset controls.',
    href: 'https://github.com/daanishmufti/Sorting-Visualiser',
    image: '/media/project-sorting.jpg',
  },
  {
    id: 'snakenopolis',
    category: 'C++ and games',
    tags: ['C++ and games'],
    title: 'SnakeNopolis',
    stack: 'C++ / SFML',
    description: 'Retro-style 2D snake game with multiple difficulty levels.',
    href: 'https://github.com/daanishmufti/SnakeNopolis',
    image: '/media/project-snakenopolis.jpg',
  },
  {
    id: 'cluster',
    category: 'C++ and games',
    tags: ['C++ and games'],
    title: 'Cluster Analysis Tool',
    stack: 'C++',
    description: 'C++ clustering workflow and correlation analysis tool.',
    href: 'https://github.com/daanishmufti/OOP/tree/main/Cluster%20Analysis%20Tool',
    image: '/media/project-cluster.jpg',
  },
  {
    id: 'gomoku',
    category: 'C++ and games',
    tags: ['C++ and games'],
    title: 'GOMUKU AI',
    stack: 'C++',
    description: 'Command-line strategy game with PvP and AI modes.',
    href: 'https://github.com/daanishmufti/OOP/tree/main/Advannced%20%20pvp%2C%20pvp%20Ai%20tic%20cross%20game',
    image: '/media/project-gomoku.jpg',
  },
]

export const skillGroups = [
  {
    name: 'Languages',
    items: ['JavaScript (ES6)', 'TypeScript', 'Python', 'Kotlin', 'C / C++', 'SQL', 'Bash', 'HTML', 'CSS'],
  },
  {
    name: 'Web, desktop and back end',
    items: ['React', 'Node.js', 'Express', 'Electron', 'gRPC', 'FastAPI', 'Flask', 'GraphQL', '.NET / Umbraco', 'LangChain'],
  },
  {
    name: 'Mobile',
    items: ['Jetpack Compose', 'React Native', 'Expo', 'ARCore'],
  },
  {
    name: 'Data and services',
    items: ['MongoDB', 'PostgreSQL', 'Stripe', 'Twilio', 'OAuth2'],
  },
  {
    name: 'Vision and AI',
    items: ['OpenCV', 'YOLO', 'ONNX Runtime', 'MediaPipe', 'ML Kit'],
  },
  {
    name: 'Tools',
    items: ['Git', 'GitHub Actions', 'Docker', 'Sentry', 'Visual Studio', 'GitHub Copilot', 'Cursor', 'Claude Code'],
  },
]

export const certifications = [
  {
    id: 'c1',
    title: 'The Complete SQL Bootcamp: Go from Zero to Hero',
    meta: 'Udemy · Jan 2025 · 9 hours',
    href: 'https://www.udemy.com/certificate/UC-59f4484b-502a-4835-b88d-56b6d739a1cc/',
    image: '/media/cert-1.jpg',
  },
  {
    id: 'c2',
    title: 'Mastering Data Structures & Algorithms using C and C++',
    meta: 'Udemy · Aug 2024 · 58.5 hours',
    href: 'https://www.udemy.com/certificate/UC-99c3c959-51f6-41c3-8fb2-aae56dffcd06/',
    image: '/media/cert-2.jpg',
  },
  {
    id: 'c3',
    title: 'VB .NET Mastering: Beginner to Advance with Projects',
    meta: 'Udemy · Sep 2024 · 14.5 hours',
    href: 'https://www.udemy.com/certificate/UC-8404e7fe-061d-4540-8cde-5713e93be548/',
    image: '/media/cert-3.jpg',
  },
  {
    id: 'c4',
    title: 'Advanced C++ Programming Training Course',
    meta: 'Udemy · Jan 2024 · 6.5 hours',
    href: 'https://www.udemy.com/certificate/UC-0ad63a60-0e70-4ed4-8dd6-6a8b6dd64c3c/',
    image: '/media/cert-4.jpg',
  },
  {
    id: 'c5',
    title: 'Learn to Program with C++',
    meta: 'Udemy · Sep 2023 · 10 hours',
    href: 'https://www.udemy.com/certificate/UC-2b376eea-4aaf-403c-ac5b-2f9bb9f7ec97/',
    image: '/media/cert-5.jpg',
  },
]

export const writing = [
  {
    id: 'w1',
    title: 'Building a Hardware Tic Tac Toe System',
    date: '2026-01-17',
    summary:
      'A digital logic design project using breadboard circuits, logic ICs, LEDs and push buttons, with reset and turn-control logic.',
    href: 'https://www.linkedin.com/posts/daanish-mufti-1451a0290_tic-tac-toe-dld-project-activity-7285941952821235713-k4KQ',
  },
  {
    id: 'w2',
    title: 'What I Learned During My Synergy-IT Internship',
    date: '2025-08-25',
    summary:
      'Takeaways from .NET migration, Stripe modules, OCR-based document comparison and full-stack delivery.',
    href: null, // no post URL known, it pointed at the profile
  },
  {
    id: 'w3',
    title: 'Mess Management Status App with Flask + Twilio',
    date: '2025-08-12',
    summary:
      'A small utility that keeps mess status visible in real time and shows practical back-end integration for campus operations.',
    href: null, // LinkedIn post returns 404 (checked 2026-11-30)
  },
]

/* Screens the hero phone cycles through, with the app each belongs to. */
export const heroScreens = [
  { src: '/media/apps/roomscan/screen-1.webp', app: 'Room Scan', projectId: 'roomscan' },
  { src: '/media/apps/scanhisaab/screen-1.webp', app: 'ScanHisaab', projectId: 'scanhisaab' },
  { src: '/media/apps/airdrop/screen-1.webp', app: 'AirDrop for Android', projectId: 'airdrop' },
  { src: '/media/apps/arscale/screen-1.webp', app: 'ARScale', projectId: 'arscale' },
]
