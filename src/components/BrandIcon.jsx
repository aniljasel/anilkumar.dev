import {
  siPython, siTypescript, siJavascript, siReact, siNextdotjs, siNodedotjs, siElectron, siSupabase,
  siRedis, siMongodb, siExpress, siTailwindcss, siGooglechrome, siClaude, siGooglegemini,
  siGooglecloud, siTerraform, siPuppeteer, siGit, siFigma,
} from 'simple-icons'

// Brand logos from the simple-icons package (official paths), rendered in the current text colour.
const ICONS = {
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  'Next.js': siNextdotjs,
  'Node.js': siNodedotjs,
  Electron: siElectron,
  Supabase: siSupabase,
  Redis: siRedis,
  MongoDB: siMongodb,
  Express: siExpress,
  'Tailwind CSS': siTailwindcss,
  'Google Chrome': siGooglechrome,
  Claude: siClaude,
  'Google Gemini': siGooglegemini,
  'Google Cloud': siGooglecloud,
  Terraform: siTerraform,
  Puppeteer: siPuppeteer,
  Git: siGit,
  Figma: siFigma,
}

export default function BrandIcon({ name, size = 22, className }) {
  const icon = ICONS[name]
  if (!icon) return null
  return (
    <svg role="img" aria-label={name} viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className}>
      <title>{name}</title>
      <path d={icon.path} />
    </svg>
  )
}
