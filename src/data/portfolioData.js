/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA FILE — VIBHANSHU JAIN
 * ============================================================================
 * Edit this file to update any section, add new projects, or link your resume.
 * - Drop your final resume PDF at `public/resume.pdf`.
 * - Your profile photo is loaded from `public/profile.jpeg`.
 * ============================================================================
 */

export const portfolioData = {
  // 1. Personal Identity & Hero Section
  personal: {
    name: 'Vibhanshu',
    fullName: 'Vibhanshu Jain',
    initials: 'VJ',
    brandName: 'Vibhanshu',
    brandSuffix: 'Portfolio',
    brandTag: 'Vibhanshu | Portfolio',
    location: 'Punjab, India',
    availability: 'B.Tech CSE (2029) • Open to Internships',
    roles: [
      'Software Developer',
      'Java Developer',
      'Full Stack Developer',
      'DSA Problem Solver',
    ],
    tagline:
      'B.Tech Computer Science Engineering student (9.58 CGPA) passionate about Java, Data Structures & Algorithms, and building clean, responsive web applications.',
    coreStack: ['Java', 'DSA', 'React', 'MySQL'],
    heroMetrics: [
      { label: 'Academic Record', value: '9.58 CGPA' },
      { label: 'Core Focus', value: 'Java & Web Dev' },
    ],
    resumeUrl: './resume.pdf',
    resumeFileName: 'Vibhanshu_Jain_Resume.pdf',
    avatarUrl: './profile.jpeg',
  },

  // 2. Navigation Links (must match section IDs)
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'coding-profiles', label: 'Profiles' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  // 3. About Me Section & Quick Stats
  about: {
    heading: 'Building strong CS fundamentals & clean software.',
    paragraphs: [
      "I'm Vibhanshu Jain, a 2nd-year (3rd Semester) B.Tech Computer Science Engineering student at Chitkara University, Rajpura, maintaining a 9.58 CGPA with zero backlogs.",
      'With intermediate proficiency in Java and hands-on practice in Data Structures and Algorithms, I am actively building projects and sharpening my frontend skills in HTML, CSS, JavaScript, React, and Bootstrap to prepare for software engineering opportunities at top tech companies.',
    ],
    highlights: [
      '9.58 CGPA in B.Tech CSE at Chitkara University (Zero Backlogs)',
      'Core DSA: Arrays, Strings, Linked Lists, Stacks, Queues, Recursion & Trees',
      'Frontend stack: HTML, CSS, JavaScript, React & Bootstrap',
    ],
    stats: [
      { value: '9.58', label: 'B.Tech CGPA' },
      { value: '94.4%', label: 'Class X Score' },
      { value: '85.8%', label: 'Class XII Score' },
      { value: '2029', label: 'Graduation Year' },
    ],
  },

  // 4. Skills Grouped by Category
  skills: [
    {
      category: 'Java & DSA',
      description: 'Core programming logic, problem-solving, and algorithmic foundations.',
      items: [
        { name: 'Java (Intermediate)', level: 82 },
        { name: 'Arrays & Strings', level: 85 },
        { name: 'Linked Lists, Stacks & Queues', level: 80 },
        { name: 'Recursion & Trees', level: 76 },
      ],
    },
    {
      category: 'Frontend',
      description: 'Crafting clean, responsive user interfaces and interactive web apps.',
      items: [
        { name: 'HTML5', level: 88 },
        { name: 'CSS3', level: 85 },
        { name: 'JavaScript', level: 78 },
        { name: 'React.js', level: 74 },
        { name: 'Bootstrap', level: 82 },
      ],
    },
    {
      category: 'Tools & Database',
      description: 'Development environment and relational database fundamentals.',
      items: [
        { name: 'VS Code', level: 90 },
        { name: 'MySQL', level: 75 },
      ],
    },
  ],

  // 4b. Coding Profiles (LeetCode & GeeksforGeeks)
  codingProfiles: [
    {
      id: 'leetcode',
      platform: 'LeetCode',
      username: 'vibhanshu003',
      url: 'https://leetcode.com/u/vibhanshu003/',
      buttonLabel: 'View LeetCode Profile',
      tagline: 'Algorithmic problem solving & Data Structures practice in Java.',
      statsEndpoint: 'https://leetcode-api-faisalshohag.vercel.app/vibhanshu003',
    },
    {
      id: 'geeksforgeeks',
      platform: 'GeeksforGeeks',
      username: 'jvibhannz5i',
      url: 'https://www.geeksforgeeks.org/profile/jvibhannz5i',
      buttonLabel: 'View GFG Profile',
      tagline: 'Topic-wise DSA practice, CS fundamentals, and coding challenges.',
      statsEndpoint: '',
    },
  ],

  // 4c. GitHub Repositories & LinkedIn Activity Showcase
  developerActivity: {
    github: {
      username: 'jvibhanshu207-design',
      profileUrl: 'https://github.com/jvibhanshu207-design',
      reposUrl: 'https://github.com/jvibhanshu207-design?tab=repositories',
      userApi: 'https://api.github.com/users/jvibhanshu207-design',
      reposApi:
        'https://api.github.com/users/jvibhanshu207-design/repos?sort=updated&per_page=4',
      tagline: 'Open-source practice, academic builds, and frontend experiments.',
    },
    linkedin: {
      handle: 'vibhanshu-jain1980',
      profileUrl: 'https://www.linkedin.com/in/vibhanshu-jain1980',
      postsUrl: 'https://www.linkedin.com/in/vibhanshu-jain1980/recent-activity/all/',
      headline: "B.Tech CSE '29 @ Chitkara University (9.58 CGPA) • Java & DSA",
      topics: ['#Java', '#DSA', '#WebDevelopment', '#ChitkaraUniversity'],
      // Add real LinkedIn post items here anytime: { title, date, url }
      featuredPosts: [],
    },
  },

  // 5. Projects Section (Add new projects to this array anytime)
  projects: [
    {
      id: 'library-management-system',
      title: 'Library Management System',
      category: 'Java',
      featured: true,
      description:
        'Java-based library management system designed to manage books, users, issue/return tracking, and core library operations efficiently.',
      image: './projects/project-1.svg',
      tech: ['Java', 'OOP', 'Data Structures'],
      liveUrl: '',
      githubUrl: '',
      statusNote: 'Code uploading soon to GitHub',
    },
  ],

  // 6. Education & Experience Timeline
  timeline: {
    experience: [
      {
        role: 'Aspiring Software Engineer (Seeking First Internship)',
        organization: 'Open to Summer / Remote Internships',
        location: 'Punjab, India',
        period: '2025 – Present',
        type: 'Actively Preparing',
        bullets: [
          'Practicing Data Structures & Algorithms in Java across Arrays, Strings, Linked Lists, Stacks, Queues, Recursion, and Trees.',
          'Building web development skills with HTML, CSS, JavaScript, React, Bootstrap, and MySQL.',
          'Consistent academic performer with a 9.58 CGPA and zero backlogs at Chitkara University.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.Tech – Computer Science Engineering',
        institution: 'Chitkara University, Rajpura',
        location: 'Punjab, India',
        period: '2025 – 2029 (2nd Year, 3rd Sem)',
        score: 'CGPA: 9.58',
        bullets: [
          'Zero backlogs with consistent academic performance across Computer Science core subjects.',
          'Focused on Java programming, Data Structures & Algorithms, and full-stack web fundamentals.',
        ],
      },
      {
        degree: 'Senior Secondary (Class XII)',
        institution: 'Higher Secondary Education',
        location: 'Punjab, India',
        period: 'Class XII',
        score: '85.8%',
        bullets: [
          'Completed senior secondary schooling with 85.8% aggregate.',
        ],
      },
      {
        degree: 'Secondary School (Class X)',
        institution: 'Secondary Education',
        location: 'Punjab, India',
        period: 'Class X',
        score: '94.4%',
        bullets: [
          'Achieved academic distinction with 94.4% aggregate.',
        ],
      },
    ],
  },

  // 7. Contact & Social Links
  contact: {
    email: 'jvibhanshu207@gmail.com',
    phone: '+91 9817195063',
    location: 'Punjab, India',
    responseNote: 'Open to internships, coding collaborations, and tech opportunities.',
    emailJs: {
      serviceId: '',
      templateId: '',
      publicKey: '',
    },
    socials: [
      {
        name: 'GitHub',
        url: 'https://github.com/jvibhanshu207-design',
        handle: '@jvibhanshu207-design',
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/vibhanshu-jain1980',
        handle: 'in/vibhanshu-jain1980',
      },
      {
        name: 'WhatsApp',
        url: 'https://wa.me/919817195063',
        handle: '+91 9817195063',
        tooltip: 'Chat with me on WhatsApp',
      },
    ],
  },

  // 8. Footer
  footer: {
    note: 'Built with React, Tailwind CSS, and Framer Motion.',
  },
};
