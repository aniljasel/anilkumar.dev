// Everything the site says about Anil himself. Projects live in projects.js.
// Every fact comes from his resume, his certificates or the projects' own source code.
// Plain data (no JSX) so the AI chat (api/chat.js) can import it.

export const PROFILE = {
  name: 'Anil Kumar',
  role: 'Automation Specialist',
  headline: 'I build automation and AI tools for SEO teams.',
  intro:
    'Desktop apps, web platforms and Chrome extensions that turn repetitive SEO and outreach work into one-click workflows.',
  location: 'Jaipur, Rajasthan, India',
  email: 'anilkumar.dev7834@gmail.com',
  phone: '+91 63783 46576',
  phoneHref: 'tel:+916378346576',
  whatsapp: 'https://wa.me/916378346576',
  resume: '/Anil-Kumar.pdf',
  site: 'https://anilkumar-dev.vercel.app',
  links: {
    github: 'https://github.com/aniljasel',
    linkedin: 'https://www.linkedin.com/in/-anil-kumar',
    medium: 'https://medium.com/@aniljasel',
    codepen: 'https://codepen.io/aniljasel',
  },
  formspree: 'https://formspree.io/f/mqalozon',
}

export const COMPANY = {
  name: 'Apex Web Cube',
  city: 'Jaipur',
  vefogix: 'Vefogix.com',
  vefogixUrl: 'https://www.vefogix.com/',
  vefogixAbout: "Apex Web Cube's US-registered guest-post and link-building marketplace",
}

// Verified counts (from the code, not estimates).
export const PROOF = [
  { value: 25, label: 'tools in the Vefogix Studio desktop app' },
  { value: 17, label: 'tools on the Vefogix Studio web platform' },
  { value: 6, label: 'Chrome extensions shipped (Manifest V3)' },
  { value: 34, label: 'tools wired into the Vex AI assistant' },
]

export const EXPERIENCE = [
  {
    role: 'Automation Specialist',
    org: 'Apex Web Cube',
    place: 'Jaipur',
    period: 'May 2026 - Present',
    points: [
      'Build and manage custom automation tools based on the needs of different employees and teams.',
      'Automate On-Page and Off-Page SEO tasks, helping the team save time, improve accuracy and increase production.',
      'Built Vefogix Studio (a 25-tool Windows desktop suite with the Vex AI assistant), Vefogix Studio Web (17 web tools) and 6 Chrome extensions for the Vefogix SEO and link-building team.',
    ],
    built: ['vefogix-studio', 'vex-ai', 'vefogix-studio-web', 'contact-details-finder', 'reply-drafter-ai', 'index-checker'],
  },
  {
    role: 'Digital Marketing Executive',
    org: 'Apex Web Cube',
    place: 'Jaipur',
    period: 'Jan 2026 - Apr 2026',
    points: [
      'Handled On-Page SEO, Off-Page SEO (link building) and SEO content for client websites.',
      'Promoted to Automation Specialist within four months.',
    ],
  },
  {
    role: 'Full Stack Web Development Trainee',
    org: 'AU Ignite Future Skill Academy',
    place: 'Jaipur',
    period: 'May 2025 - Aug 2025',
    points: [
      'Completed 12-week MERN training and built 4+ full-stack apps (Schedule Manager, Paying Guest, Portfolio, To-Do App).',
      'Team leader: led a team of 7 developers to build Schedule Manager.',
    ],
    built: ['schedule-manager', 'paying-guest'],
  },
]

export const SKILLS = [
  { group: 'Automation & AI', items: ['Custom tool development', 'Workflow automation', 'Python scripting', 'Browser automation (Patchright, Puppeteer)', 'Chrome extensions (Manifest V3)', 'Claude, OpenAI and Gemini APIs', 'AI tool calling and agents'] },
  { group: 'Front-end', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'React Router', 'Tailwind CSS', 'UI/UX (Figma, Canva)'] },
  { group: 'Back-end', items: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'Electron', 'Redis + Bull queues', 'PHP', 'Java', 'C'] },
  { group: 'Databases', items: ['MongoDB', 'MySQL', 'Supabase (Postgres, RLS)', 'Firebase'] },
  { group: 'Cloud', items: ['Google Cloud (Compute Engine, Cloud Functions, Pub/Sub, IAM)', 'Terraform', 'Vercel', 'GitHub Releases auto-update'] },
  { group: 'SEO', items: ['On-Page SEO', 'Off-Page SEO and link building', 'Search Console and Indexing APIs', 'Local SEO (Google Business Profile)', 'Technical audits'] },
  { group: 'Practice', items: ['Git & GitHub', 'Debugging & performance optimization', 'Cross-browser testing', 'Responsive design', 'Automated testing'] },
]

// Logos for the stack strip (resolved in components/BrandIcon.jsx).
export const STACK_LOGOS = [
  'Python', 'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Electron', 'Supabase',
  'Redis', 'MongoDB', 'Express', 'Tailwind CSS', 'Google Chrome', 'Claude', 'Google Gemini',
  'Google Cloud', 'Terraform', 'Puppeteer', 'Git', 'Figma',
]

export const EDUCATION = [
  { title: 'Bachelor of Computer Applications', org: 'Poornima University, Jaipur', period: '2023 - 2026' },
  { title: 'Class XII', org: 'Board of Secondary Education, Rajasthan', period: '2021 - 2022' },
  { title: 'Class X', org: 'Board of Secondary Education, Rajasthan', period: '2019 - 2020' },
]

// Certificates with an image live in src/assets/certificates/<image>.webp.
export const CERTIFICATES = [
  {
    id: 'gc-launchpad', title: 'Google Cloud Career Launchpad: Cloud Engineer track', issuer: 'Google Cloud', date: 'Mar 2026', image: 'google-cloud-launchpad', group: 'cloud',
    note: 'Completed all courses and labs in the track. Certificate ID 8vfbe9Q4.',
    courses: [
      'Google Cloud Fundamentals: Core Infrastructure',
      'Essential Google Cloud Infrastructure: Foundation',
      'Essential Google Cloud Infrastructure: Core Services',
      'Elastic Google Cloud Infrastructure: Scaling and Automation',
      'Getting Started with Google Kubernetes Engine',
      'Develop Your Google Cloud Network',
      'Build Infrastructure with Terraform on Google Cloud',
      'Implementing Cloud Load Balancing for Compute Engine',
      'Set Up an App Dev Environment on Google Cloud',
      'Preparing for Your Associate Cloud Engineer Journey',
    ],
  },
  { id: 'gc-terraform', title: 'Skill badge: Build Infrastructure with Terraform on Google Cloud', issuer: 'Google Cloud', date: '2026', image: 'terraform-skill-badge', group: 'cloud', note: 'Intermediate skill badge, Infrastructure Modernization.' },
  { id: 'au-ignite', title: 'Full Stack Developer, vocational training', issuer: 'AU Ignite, AU Foundation', date: 'Jun - Aug 2025', image: 'au-ignite', group: 'development' },
  { id: 'nptel', title: 'Introduction to Intellectual Property to Engineers and Technologists', issuer: 'NPTEL, IIT Kharagpur', date: 'Jan - Mar 2025', image: 'nptel', group: 'academic' },
  { id: 'cisco', title: 'Networking Basics', issuer: 'Cisco Networking Academy', date: 'Mar 2024', image: 'cisco-networking', group: 'development' },
  { id: 'hr-ps', title: 'Problem Solving (Intermediate)', issuer: 'HackerRank', date: 'Apr 2024', image: 'hackerrank-problem-solving', group: 'development' },
  { id: 'hr-py', title: 'Python (Basic)', issuer: 'HackerRank', date: 'Apr 2024', image: 'hackerrank-python', group: 'development' },
  { id: 'gl-py', title: 'Python Programming', issuer: 'Great Learning Academy', date: 'Apr 2024', image: 'great-learning-python', group: 'development' },
  { id: 'gw', title: 'Google Workspace for Education: Higher Ed Program', issuer: 'Learning Links Foundation, Google for Education partner', date: 'Jul - Aug 2024', image: 'google-workspace', group: 'academic' },
  { id: 'desire', title: '12th Desire Power of Conserve Quiz, participation', issuer: 'Desire Foundation', date: 'Dec 2024', image: 'desire-quiz', group: 'academic' },
]

export const CERTIFICATES_TEXT = [
  { title: 'Google Cloud skill badges (4), incl. Terraform and Load Balancing', issuer: 'Google Cloud Skills Boost', date: '2026', group: 'cloud' },
  { title: 'Digital Marketing', issuer: 'HubSpot Academy', date: '2026', group: 'marketing' },
]

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/live-tools', label: 'Live tools' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/contact', label: 'Contact' },
]
