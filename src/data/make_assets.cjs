const fs = require('fs');
const path = require('path');

const projDir = 'c:/Users/yonah/Downloads/yonah-selcy-portfolio/portfolio/public/images/projects';
if (!fs.existsSync(projDir)) fs.mkdirSync(projDir, { recursive: true });

const createSvg = (title, category, color1, color2) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}" />
      <stop offset="100%" stop-color="${color2}" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.4" />
    </radialGradient>
  </defs>

  <rect width="1200" height="750" fill="url(#grad)" />
  <rect width="1200" height="750" fill="url(#glow)" />
  
  <!-- Subtle Grid -->
  <path d="M0 150 h1200 M0 300 h1200 M0 450 h1200 M0 600 h1200" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1" />
  <path d="M300 0 v750 M600 0 v750 M900 0 v750" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1" />

  <!-- Window Container -->
  <rect x="80" y="80" width="1040" height="590" rx="24" fill="#0f172a" fill-opacity="0.75" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2" />
  <rect x="80" y="80" width="1040" height="50" rx="24" fill="#1e293b" fill-opacity="0.9" />
  <circle cx="120" cy="105" r="7" fill="#ef4444" />
  <circle cx="145" cy="105" r="7" fill="#f59e0b" />
  <circle cx="170" cy="105" r="7" fill="#10b981" />
  <rect x="210" y="93" width="500" height="24" rx="6" fill="#0f172a" fill-opacity="0.6" />
  <text x="225" y="109" fill="#94a3b8" font-family="sans-serif" font-size="12">https://yonahselcy.dev/projects/${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}</text>

  <!-- Tag -->
  <rect x="130" y="165" width="180" height="36" rx="18" fill="${color2}" fill-opacity="0.4" stroke="${color2}" stroke-width="1.5" />
  <text x="220" y="188" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle">${category.toUpperCase()}</text>

  <!-- Title & Subtitle -->
  <text x="130" y="260" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="800">${title}</text>
  <text x="130" y="300" fill="#cbd5e1" font-family="sans-serif" font-size="18">Enterprise Full-Stack &amp; Intelligence Solution</text>

  <!-- Mock Dashboard Left -->
  <rect x="130" y="340" width="460" height="270" rx="16" fill="#1e293b" stroke="#334155" stroke-width="1" />
  <rect x="160" y="375" width="400" height="18" rx="4" fill="#38bdf8" fill-opacity="0.8" />
  <rect x="160" y="410" width="300" height="12" rx="3" fill="#64748b" />
  <rect x="160" y="435" width="340" height="12" rx="3" fill="#64748b" />
  <rect x="160" y="460" width="240" height="12" rx="3" fill="#64748b" />
  <rect x="160" y="505" width="140" height="40" rx="10" fill="${color2}" />
  <text x="230" y="530" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="600" text-anchor="middle">Explore System</text>

  <!-- Mock Dashboard Right -->
  <rect x="620" y="340" width="450" height="270" rx="16" fill="#1e293b" stroke="#334155" stroke-width="1" />
  <path d="M660 550 L720 480 L780 520 L840 420 L900 460 L960 380 L1020 440" stroke="${color2}" stroke-width="4" fill="none" />
  <circle cx="1020" cy="440" r="6" fill="#ffffff" />
</svg>
`;

const projects = [
  { name: 'laccis.jpg', title: 'Legal Contract Automation (LACCIS)', cat: 'AI / ML', c1: '#0f172a', c2: '#6366f1' },
  { name: 'laccis-2.jpg', title: 'LACCIS Clause Engine', cat: 'AI / ML', c1: '#0f172a', c2: '#8b5cf6' },
  { name: 'kpn-sales.jpg', title: 'KPN Sales Performance Analysis', cat: 'Data Analytics', c1: '#0284c7', c2: '#0369a1' },
  { name: 'review-analyzer.jpg', title: 'AI Product Review Analyzer', cat: 'AI / ML', c1: '#0d9488', c2: '#059669' },
  { name: 'mood-songs.jpg', title: 'Mood Based Recommendation', cat: 'AI / ML', c1: '#d97706', c2: '#b45309' },
  { name: 'hr-analytics.jpg', title: 'HR Analytics & Attrition', cat: 'Data Analytics', c1: '#4f46e5', c2: '#4338ca' },
  { name: 'attendance.jpg', title: 'Attendance Analytics System', cat: 'Full Stack', c1: '#2563eb', c2: '#1d4ed8' }
];

projects.forEach(p => {
  const svg = createSvg(p.title, p.cat, p.c1, p.c2);
  const jpgPath = path.join(projDir, p.name);
  const pngPath = path.join(projDir, p.name.replace('.jpg', '.png'));
  const svgPath = path.join(projDir, p.name.replace('.jpg', '.svg'));
  fs.writeFileSync(jpgPath, svg);
  fs.writeFileSync(pngPath, svg);
  fs.writeFileSync(svgPath, svg);
  console.log('Created project asset:', p.name);
});
