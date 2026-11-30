// Every project on the site. Facts come from each project's own source code, manifests and READMEs.
// Plain data (no JSX) so the AI chat (api/chat.js) can import it too.

export const CONTEXT = 'Built at Apex Web Cube for the Vefogix SEO and link-building team'

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'web', label: 'Web tools' },
  { id: 'extension', label: 'Chrome extensions' },
  { id: 'ai', label: 'AI' },
  { id: 'earlier', label: 'Earlier web apps' },
]

/* ------------------------------------------------------------------ */
/* Vefogix Studio: the Windows desktop suite                           */
/* ------------------------------------------------------------------ */

const STUDIO = {
  slug: 'vefogix-studio',
  name: 'Vefogix Studio',
  kind: 'Windows desktop app',
  tags: ['flagship', 'ai'],
  tagline: 'An all-in-one SEO automation suite for Windows',
  summary:
    "A desktop app with 25 tools for the SEO team's daily work: Search Console reports, crawl and index checks, rank tracking, backlink building, email outreach, content audits and Vex AI, an assistant that can run the tools itself.",
  stats: [
    { value: '25', label: 'tools in one app' },
    { value: '33', label: 'Python automation scripts' },
    { value: '100', label: 'API routes' },
    { value: '167', label: 'automated tests (AI module)' },
  ],
  stack: ['Electron', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Python', 'Patchright', 'Redis + Bull', 'Supabase', 'Puppeteer', 'Claude API', 'OpenAI API'],
  architecture: {
    shell: 'Electron main process',
    local: ['Next.js server', 'Redis + Bull queue', 'Report worker', 'Python bundle'],
    cloud: ['Supabase Auth + RLS', 'Edge Function', 'GitHub Releases'],
  },
  sections: [
    {
      title: 'On-page tools',
      items: [
        { name: 'Generate Reports', body: 'Client reports from Google Search Console data: GSC Audit (PowerPoint with GSC data and screenshots), Health Audit (Word or slide deck), Website Audit (Excel issue workbook) and On-Page SEO Phase 2 (meta, alt and canonical sheets), in several deck designs.' },
        { name: 'Bulk Reports', body: 'Queue reports for many domains at once. A Redis and Bull worker builds them in the background while the team keeps working.' },
        { name: 'Crawl & Index Checker', body: "Last Google crawl date and real index status from Search Console's URL Inspection, for up to 100 URLs, with indexing requests from the same screen." },
        { name: 'Rank Checker', body: 'City-level Google rankings, organic results only, by country and language, with trend arrows against the previous run.' },
        { name: 'Broken Link Checker', body: "Checks the status of a URL list or a site's sitemap, follows redirect chains, and suggests the closest live page as the redirect for every broken one." },
        { name: 'Bulk Site Index Checker', body: 'Runs a Google site: query for each domain or URL and reports whether it is indexed and roughly how many pages are.' },
      ],
    },
    {
      title: 'Off-page tools',
      items: [
        { name: 'Domain Insights', body: 'Domain Authority, Page Authority and Moz Spam Score in bulk, plus traffic data, for vetting link sources.' },
        { name: 'Submission Site Finder & Auditor', body: 'Finds submission sites for a backlink category, then audits each one in a real browser and marks it Useful, Partial, Manual check or Unusable.' },
        { name: 'Backlink Builder', body: "A content kit with AI-written description variants, form auto-fill on each site in a visible browser, a tracker from Submitted to Live to Indexed with live, index and DA checks, and the client's Excel report with proof screenshots." },
        { name: 'Email Outreach', body: 'Draft an email, add a list, and it sends by itself from the teammate\'s Gmail or Workspace account: a daily limit spread over a sending window, follow-ups, and open and click tracking, sent from the cloud so the PC can be off.' },
      ],
    },
    {
      title: 'AI and analytics',
      items: [
        { name: 'Vex AI', body: 'A tool-calling assistant with 34 tools: it runs audits and rank checks, searches the web, analyses data and writes documents, charts and exports.', link: '/projects/vex-ai' },
        { name: 'AI Visibility (GEO)', body: 'For each keyword: does Google show an AI Overview, is the client cited in it, and which domains are cited instead, with a SERP screenshot as proof.' },
        { name: 'Content Decay Detector', body: 'Pages losing clicks over the last 90 days against the 90 before, from Search Console data, with a likely reason and a refresh priority.' },
      ],
    },
    {
      title: 'Content Suite',
      items: [
        { name: 'Duplicate Scan', body: 'Whole-site or single-page duplicate content.' },
        { name: 'Blog Optimization', body: 'SEO score, readability and fixes for a blog post.' },
        { name: 'Bulk Meta', body: 'Titles checked by pixel width, with a CTR score.' },
        { name: 'Schema Audit', body: 'Structured data checked for rich-result validity.' },
        { name: 'Keyword to Page', body: 'The best page for each keyword, and cannibalization.' },
        { name: 'Internal Linking', body: 'Link opportunities and orphan pages.' },
        { name: 'Content Brief', body: 'Outline, entities and People Also Ask questions.' },
        { name: 'Dummy Content', body: 'Placeholder text and tokens for page builds.' },
      ],
    },
    {
      title: 'Lead generation and CRM',
      items: [
        { name: 'Email Checker', body: 'Compare lists, find unused emails and detect duplicates.' },
        { name: 'Number Generator', body: 'Country-formatted phone numbers for 60 countries.' },
        { name: 'Domain Distiller', body: 'Extract, de-duplicate and export domains from raw text.' },
        { name: 'AI Content Checker', body: 'AI or human written: a local stylometric model in Python, with a browser fallback for JavaScript-rendered pages. No paid API.' },
      ],
    },
    {
      title: 'Management',
      items: [
        { name: 'Search Console accounts', body: 'Connect Google accounts with OAuth, and map each client domain to the right account.' },
        { name: 'Sitemaps and imports', body: 'Submit sitemaps to Search Console and import target lists from CSV, Excel or Google Sheets.' },
        { name: 'Reports history', body: 'Every generated report, with download and cancel.' },
      ],
    },
    {
      title: 'Admin console',
      items: [
        { name: 'Users and access', body: 'Owner, admin and teammate roles, with access granted per tool or per category.' },
        { name: 'Activity and analytics', body: 'Activity log, usage analytics and performance per tool across the team.' },
        { name: 'Health and diagnostics', body: 'System health, Search Console coverage and diagnostics for every PC running the app.' },
        { name: 'Proxy pool', body: 'Country-matched proxies for Rank Checker and AI Visibility runs.' },
        { name: 'Extensions and feedback', body: 'Usage of the Chrome extensions and feedback from the team, in one place.' },
        { name: 'Maintenance switch', body: 'Takes the app offline for every user remotely, for updates or incidents.' },
      ],
    },
    {
      title: 'Platform',
      items: [
        { name: 'Runs locally', body: 'Electron starts its own Redis, Next.js server and report worker on the PC, and restarts any service that crashes.' },
        { name: 'Silent updates', body: 'Installs new versions from GitHub Releases in the background.' },
        { name: 'Python inside', body: '33 Python scripts (browser automation, crawling, report generation) bundled with PyInstaller, so nothing needs installing.' },
        { name: 'Secure sign-in', body: 'Supabase Auth with row-level security, and an Edge Function for account administration.' },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Vex AI: the assistant inside Vefogix Studio                          */
/* ------------------------------------------------------------------ */

const VEX = {
  slug: 'vex-ai',
  name: 'Vex AI',
  kind: 'AI agent inside Vefogix Studio',
  tags: ['flagship', 'ai'],
  tagline: 'A tool-calling SEO assistant',
  summary:
    'An AI assistant that does the work instead of describing it: it plans, calls the Studio tools, reads the results, and returns tables, charts, documents and files.',
  stats: [
    { value: '34', label: 'registered tools' },
    { value: '2', label: 'model providers (Claude, OpenAI)' },
    { value: '167', label: 'automated tests' },
  ],
  stack: ['TypeScript', 'Next.js', 'Claude API', 'OpenAI API', 'Zod', 'Node test runner'],
  sections: [
    {
      title: 'How a tool call runs',
      items: [
        { name: '1. Registry', body: 'The only path from the model to a capability is a central tool registry.' },
        { name: '2. Policy', body: 'Each tool has a permission policy (auto, ask, disabled) that the admin can change.' },
        { name: '3. Access', body: "The teammate's tool access from the admin console is checked again." },
        { name: '4. Validation', body: 'Arguments are validated against a Zod schema before anything runs.' },
        { name: '5. Confirmation', body: 'Actions that change something wait for the user to confirm.' },
        { name: '6. Sanitized result', body: 'The adapter runs the tool and a cleaned result goes back to the model.' },
      ],
    },
    {
      title: 'SEO tools it can run (21)',
      items: [
        { name: 'Audits', body: 'Broken links, schema, meta, thin content, duplicate content, AI content check, blog optimization.' },
        { name: 'Search data', body: 'Rank check, bulk index check, Search Console index inspection, indexing requests, sitemap URLs.' },
        { name: 'Strategy', body: 'Content decay, AI visibility (GEO), keyword to page mapping, internal link suggestions, content briefs.' },
        { name: 'Off-page', body: 'Domain insights, DA/PA lookup, submission site finder and auditor.' },
      ],
    },
    {
      title: 'Core and web tools (13)',
      items: [
        { name: 'Planning', body: 'Creates a step-by-step plan for multi-step requests.' },
        { name: 'Data', body: 'Inspects and analyses uploaded datasets.' },
        { name: 'Output', body: 'Renders tables, charts and metric cards, creates and updates documents, and exports DOCX, XLSX, CSV and PDF files.' },
        { name: 'Web', body: 'Searches the web and fetches pages for current information.' },
        { name: 'Memory', body: "Remembers the user's preferences across conversations." },
        { name: 'Images', body: 'Generates images on request.' },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Vefogix Studio Web: the 17-tool web platform                         */
/* ------------------------------------------------------------------ */

const WEB = {
  slug: 'vefogix-studio-web',
  name: 'Vefogix Studio Web',
  kind: 'Web platform',
  tags: ['flagship', 'web'],
  tagline: '17 SEO tools in one invite-only web app',
  summary:
    'The web side of Vefogix Studio: 17 tools for local SEO, off-page and on-page work, behind device-approved access, with an admin console, a blog CMS and email outreach.',
  stats: [
    { value: '17', label: 'tools' },
    { value: '3', label: 'categories' },
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Postgres', 'Node.js'],
  sections: [
    {
      title: 'Platform features',
      items: [
        { name: 'Device approval', body: 'Every tool sits behind device approval: the owner approves each browser from the admin console.' },
        { name: 'GMB Manager in the cloud', body: 'Connects Google Business Profiles; a Supabase cron job sends new-review alerts and monthly reports.' },
        { name: 'Email outreach', body: 'Campaigns with open, click and unsubscribe tracking links.' },
        { name: 'Blog CMS', body: 'A Markdown editor with image uploads, publishing articles that are open to search engines.' },
        { name: 'Activity tracking', body: 'Tool runs and Chrome extension usage recorded for the admin.' },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Web tools (each one a page on Vefogix Studio Web)                     */
/* ------------------------------------------------------------------ */

const webTool = (slug, name, category, tagline, summary, features) => ({
  slug, name, kind: `Web tool, ${category}`, tags: ['web'], tagline, summary, features,
  partOf: 'vefogix-studio-web',
  stack: ['Next.js', 'React', 'TypeScript'],
})

const WEB_TOOLS = [
  webTool('gmb-audit', 'GMB Audit', 'Local SEO', 'Google Business Profile score and fixes',
    'Find any business on Google Maps and get a 0-100 profile score: categories, reviews, photos, hours, attributes and description, with fix-it suggestions, a nearby competitor comparison and a client-ready PDF.',
    ['0-100 profile score', 'Competitor comparison', 'Print / PDF report']),
  webTool('gmb-content-ai', 'GMB Content AI', 'Local SEO', 'Posts, review replies, Q&A and description',
    'Generate a month of Google Business Profile posts with dates and CTAs, bulk review replies in English, Hindi or Hinglish, Q&A ideas and a policy-safe business description. CSV export.',
    ['Monthly post calendar', 'Bulk review replies', 'Q&A and description']),
  webTool('review-link-qr-kit', 'Review Link & QR Kit', 'Local SEO', 'Direct review link, QR and print designs',
    'Get a business\'s direct "write a review" link and QR code, then print a table standee, visiting card or A4 poster. Works with just a Place ID, no API key needed.',
    ['Direct review link', 'QR PNG and SVG', 'Standee, card and poster']),
  webTool('gmb-manager', 'GMB Manager', 'Local SEO', 'Reviews, posts and reports on autopilot',
    'Connect Google Business Profiles to reply to reviews with AI drafts, schedule posts, and send monthly performance reports, with new-review email alerts that run in the cloud around the clock.',
    ['AI review replies', 'Scheduled posts', 'Monthly email reports']),
  webTool('domain-listing-comparator', 'Domain Listing Comparator', 'Off-page', 'Compare Vefogix with any public competitor',
    'Upload a Vefogix CSV or Excel export and fetch listings from any public competitor table or data feed. Domains are matched automatically, price and authority metrics compared, and the result exported as a spreadsheet.',
    ['Vefogix CSV and Excel import', 'Any public table or data feed', 'Domain matching, CSV and Excel export']),
  webTool('contact-details-finder-web', 'Contact Details Finder (web)', 'Off-page', 'Bulk emails, phones and social profiles',
    "Paste a list of domains and get each site's emails, phone numbers, WhatsApp, social profiles and contact page. The same engine as the Chrome extension, running on the server with SSRF-safe fetching.",
    ['Emails, phones, WhatsApp and socials', 'Excel and CSV export', 'Same engine as the extension']),
  webTool('domain-age-checker', 'Bulk Domain Age Checker', 'Off-page', 'Registration dates and domain age in bulk',
    'Domain creation date, age, registrar and expiry from public RDAP records. Paste or import a bulk list and export the results.',
    ['Bulk RDAP lookups', 'Registration date and age', 'CSV and Excel export']),
  webTool('domain-insights', 'Domain Insights', 'Off-page', 'Authority, traffic rank and SEO checks',
    'Enter any domain to get an authority score, global traffic rank, estimated visits, domain age, DNS, and a full on-page SEO health check, sourced from open datasets.',
    ['Authority and rank', 'DNS and WHOIS', 'On-page SEO audit']),
  webTool('email-utilization-checker-web', 'Email Utilization Checker (web)', 'Off-page', 'Know exactly which emails are unused',
    'Compare a master email list against the ones already used. Finds duplicates and unused addresses with copy-ready results.',
    ['Saved master list', 'Quick-check mode', 'Duplicate detection']),
  webTool('number-generator', 'Global Number Generator', 'Off-page', 'Phone numbers for 60+ countries',
    'Generate realistic, country-formatted phone numbers worldwide. Search, filter, animate and copy in one click.',
    ['60+ countries', 'Rolling animation', 'Generate all at once']),
  webTool('domain-distiller', 'Domain Distiller', 'Off-page', 'Clean domains from raw logs',
    'Paste messy log data and extract, de-duplicate and export a clean domain list. Regex-powered, with no server calls.',
    ['Regex engine', 'De-duplication', 'Download .txt']),
  webTool('utm-link-builder', 'UTM Link Builder', 'Off-page', 'Campaign URLs, history and bulk links',
    'Build UTM-tagged campaign URLs, keep a synced history of every link, and tag a whole list of URLs in one go.',
    ['Live link preview and copy', 'Saved link history', 'Bulk URL tagging']),
  webTool('gsc-last-crawl-checker', 'GSC Last Crawl Checker', 'On-page', 'Last Google crawl date and index status',
    "Paste up to 100 URLs and pull each page's last Google Search Console crawl date and index status live, with pause and resume controls and CSV export.",
    ['Up to 100 URLs', 'Live crawl dates', 'CSV export']),
  webTool('ranking-report-filter', 'Ranking Report Filter', 'On-page', 'Excel macro that cleans rank exports',
    'A ready-to-use VBA macro that filters a keyword ranking report: keeps improved and stable positions and drops worsened and non-ranking rows. Copy it or download the .bas file.',
    ['One-click VBA macro', 'Copy or .bas download', 'Keeps only gains']),
]

/* ------------------------------------------------------------------ */
/* Chrome extensions                                                    */
/* ------------------------------------------------------------------ */

const EXTENSION_LIST = [
  {
    slug: 'contact-details-finder', name: 'Contact Details Finder', version: '3.7.6', tags: ['extension', 'flagship'],
    tagline: 'Bulk contact discovery from a list of domains',
    summary: 'Paste a list of domains and get emails, phone numbers, WhatsApp, social profiles, contact forms and addresses for each one, exported to Excel. Try the live version on the Live tools page.',
    live: '/live-tools',
    features: [
      'Fast, Smart and Deep scan modes, with up to 20 domains scanned in parallel',
      'Crawls the homepage, likely contact pages and sitemaps for each site',
      'Renders JavaScript-heavy sites in a background tab when needed',
      'Phone numbers validated with libphonenumber',
      'Optional mail-server (MX) check for every email domain',
      'Social profiles: Facebook, Instagram, LinkedIn, X, YouTube, TikTok, Telegram, Pinterest and Threads',
      'Detects bot walls and unreachable sites instead of reporting empty results',
      'Excel export',
    ],
    stack: ['JavaScript', 'Chrome Extension (MV3)', 'libphonenumber', 'SheetJS'],
  },
  {
    slug: 'reply-drafter-ai', name: 'Reply Drafter AI', version: '2.4.1', tags: ['extension', 'ai'],
    tagline: 'One-click AI replies in Gmail and WhatsApp Web',
    summary: 'Adds a Quick Reply button next to Gmail\'s Send button and above the WhatsApp Web message box. It writes a properly formatted reply with Gemini, ChatGPT or Claude, and keeps working when one provider hits a limit.',
    features: [
      'Quick Reply in one click, with Undo and Customize',
      'Reply, write a new email from one line, or improve a draft',
      'Quick intents: smart reply, accept, decline, ask details, thank, schedule, follow up',
      'Tone, length and language per email (Hindi, Hinglish and 15 others)',
      'Real Gmail formatting: greeting, paragraphs, bold key details, lists and sign-off',
      'Live streaming preview, editable before inserting; keeps the signature and quoted text',
      'Custom instructions editor (up to 10,000 characters) that syncs across Chrome profiles',
      'Keyboard shortcut Alt+Shift+R, light and dark themes, daily usage in the popup',
    ],
    stack: ['JavaScript', 'Chrome Extension (MV3)', 'Gemini API', 'OpenAI API', 'Claude API'],
  },
  {
    slug: 'index-checker', name: 'Index Checker', version: '2.2.1', tags: ['extension'],
    tagline: 'Bulk site: search and publisher site audit',
    summary: 'Two tools in one extension: bulk Google site: searches, and a full audit dashboard for lists of publisher and guest-post sites, with a verdict and suggested action for each.',
    features: [
      'Opens domains as Google site: searches in bulk and shows which are indexed',
      'Website status: HTTP status, response time, HTTPS, redirects, parked, suspended or noindex pages',
      'Domain expiry, age, registrar and registry status from RDAP',
      'Google indexed pages, last post date and sitemap page count',
      'Optional Wayback history to flag re-registered (dropped) domains',
      'Verdict per site: Healthy, Review or Critical',
      'Imports CSV or Excel and keeps your own columns',
      'Excel export with Audit (39+ columns), Summary and Issues sheets',
    ],
    stack: ['JavaScript', 'Chrome Extension (MV3)', 'RDAP'],
  },
  {
    slug: 'maps-rank-grid', name: 'Maps Rank Grid', version: '1.2.2', tags: ['extension'],
    tagline: 'Real Google Maps rank heatmap',
    summary: 'Reads real Google Maps results from every point of a 3x3 to 7x7 grid around a business and draws a ranking heatmap, with the competitors winning each point. No API key needed.',
    features: [
      'Grids from 3x3 to 7x7 around a business',
      'ARP, ATRP and share of local voice',
      'Competitors winning each grid point',
      'Business lookups from live Maps results',
      'CSV export and scan history',
    ],
    stack: ['JavaScript', 'Chrome Extension (MV3)'],
  },
  {
    slug: 'live-url-finder', name: 'Live URL Finder', version: '1.1.1', tags: ['extension'],
    tagline: 'Find live article URLs by exact title',
    summary: 'Finds public article URLs by exact title or keyword phrase from Google results, checks that each one is live, and exports the matches to Excel.',
    features: [
      'Title mode (exact match after normalisation) or keyword mode',
      'Searches 1, 3, 5 or 10 Google pages per query',
      'Optional live check of every destination URL',
      'Excel export with Live URLs, Needs review, Not live, Summary and Run info sheets',
      'Dependency-free .xlsx writer and 11 offline unit tests',
    ],
    stack: ['JavaScript', 'Chrome Extension (MV3)', 'Node test runner'],
  },
  {
    slug: 'email-utilization-checker', name: 'Email Utilization Checker', version: '1.1.1', tags: ['extension'],
    tagline: 'Which emails from your list are still unused',
    summary: 'Save a master email list from Google Sheets once, then select used emails on any page and instantly see which are still unused.',
    features: [
      'Master list saved once, from Google Sheets',
      'Check from any page with a right-click menu',
      'Duplicate detection',
    ],
    stack: ['JavaScript', 'Chrome Extension (MV3)'],
  },
].map((e) => ({ ...e, kind: 'Chrome extension' }))

/* ------------------------------------------------------------------ */
/* Earlier web apps                                                     */
/* ------------------------------------------------------------------ */

const EARLIER = [
  { slug: 'poornima-backbenchers', name: 'Poornima Backbenchers', tagline: 'Student platform with an admin dashboard', summary: 'Student platform for course materials and administration, with an admin dashboard and a Supabase backend.', stack: ['React', 'Supabase', 'Node.js'], image: 'poornima-backbenchers', demo: 'https://poornima-backbenchers.vercel.app/', code: 'https://github.com/aniljasel/poornima-backbenchers' },
  { slug: 'schedule-manager', name: 'Schedule Manager', tagline: 'Task and time management', summary: 'Task and time management app, built as team leader of a 7-developer team at AU Ignite.', stack: ['React', 'Firebase'], image: 'schedule-manager', demo: 'https://schedule-manager-psi.vercel.app', code: 'https://github.com/aniljasel/Schedule-Manager' },
  { slug: 'personal-desktop', name: 'Personal Desktop', tagline: 'A portfolio that works like an OS', summary: 'A portfolio that looks and works like a desktop operating system.', stack: ['React', 'Tailwind CSS'], image: 'personal-desktop', demo: 'https://personal-desktop.vercel.app/', code: 'https://github.com/aniljasel/Personal-Desktop' },
  { slug: 'paying-guest', name: 'Paying Guest', tagline: 'Hostel management system', summary: 'Hostel management system for room allocation and tenant records.', stack: ['React', 'Node.js', 'MongoDB'], image: 'paying-guest', demo: 'https://paying-guest-smoky.vercel.app', code: 'https://github.com/AU-Teams/paying-guest' },
  { slug: 'cyberfication-3d', name: 'Cyberfication 3D Site', tagline: '3D scroll animation site', summary: 'Interactive site built around a 3D scroll animation.', stack: ['Three.js', 'Canvas'], image: 'cyberfication', demo: 'https://aniljasel.github.io/cyberfication-3d-site/', code: 'https://github.com/aniljasel/cyberfication-3d-site' },
  { slug: 'snapzy', name: 'Snapzy', tagline: 'Video streaming web app', summary: 'Video streaming web app with search and playback controls.', stack: ['JavaScript', 'API'], image: 'snapzy', demo: 'https://aniljasel.github.io/Snapzy', code: 'https://github.com/aniljasel/Snapzy' },
  { slug: 'dp-digital-agency', name: 'DP Digital Agency', tagline: 'Agency website', summary: 'Responsive website for a digital marketing and SEO agency.', stack: ['HTML', 'CSS', 'JavaScript'], image: 'dp-digital-agency', demo: 'https://aniljasel.github.io/DPDigitalAgency', code: 'https://github.com/aniljasel/DPDigitalAgency' },
  { slug: 'music-player', name: 'Music Player', tagline: 'Web music player', summary: 'Web music player with playlists, skip and volume controls.', stack: ['JavaScript', 'API'], image: 'music-player', demo: 'https://aniljasel.github.io/Music_Player/', code: 'https://github.com/aniljasel/Music_Player' },
].map((p) => ({ ...p, kind: 'Web app', tags: ['earlier'] }))

/* ------------------------------------------------------------------ */

export const FLAGSHIP = [STUDIO, VEX, WEB]
export const EXTENSIONS = EXTENSION_LIST
export const WEB_TOOL_LIST = WEB_TOOLS
export const EARLIER_WORK = EARLIER
export const ALL_PROJECTS = [STUDIO, VEX, WEB, ...EXTENSION_LIST, ...WEB_TOOLS, ...EARLIER]

export const findProject = (slug) => ALL_PROJECTS.find((p) => p.slug === slug) || null

// Web platform tools grouped as the platform shows them (extension-backed tools included).
export const WEB_GROUPS = [
  { name: 'Local SEO', tools: ['gmb-audit', 'maps-rank-grid', 'gmb-content-ai', 'review-link-qr-kit', 'gmb-manager'] },
  { name: 'Off-page', tools: ['domain-listing-comparator', 'contact-details-finder-web', 'domain-age-checker', 'reply-drafter-ai', 'domain-insights', 'email-utilization-checker-web', 'number-generator', 'domain-distiller', 'utm-link-builder'] },
  { name: 'On-page', tools: ['index-checker', 'gsc-last-crawl-checker', 'ranking-report-filter'] },
]
