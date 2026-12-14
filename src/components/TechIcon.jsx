import {
  SiJavascript, SiPython, SiHtml5, SiCss, SiReact, SiVite, SiNodedotjs, SiExpress,
  SiPostgresql, SiNeon, SiJsonwebtokens, SiGit, SiGithub, SiPostman, SiVercel,
  SiRender, SiCloudflare, SiStreamlit, SiGooglegemini, SiTypescript,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import {
  Smartphone, PenTool, Globe, Webhook, ListChecks, UserCog, ChartColumn,
  ChartPie, Network, LayoutDashboard, Accessibility, RefreshCw, Search, BookOpenText,
} from 'lucide-react';

/* Brand marks use their official colours where they read well on navy;
   dark brand marks (Express, Vercel, GitHub, Render) are shown in white. */
const registry = {
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  python: { Icon: SiPython, color: '#4B8BBE' },
  java: { Icon: FaJava, color: '#F89820' },
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#2965F1' },
  react: { Icon: SiReact, color: '#61DAFB' },
  vite: { Icon: SiVite, color: '#A78BFA' },
  node: { Icon: SiNodedotjs, color: '#5FA04E' },
  express: { Icon: SiExpress, color: '#FFFFFF' },
  postgres: { Icon: SiPostgresql, color: '#6A9BD8' },
  neon: { Icon: SiNeon, color: '#00E599' },
  jwt: { Icon: SiJsonwebtokens, color: '#FB5FB0' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: '#FFFFFF' },
  vscode: { Icon: VscVscode, color: '#23A8F2' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
  vercel: { Icon: SiVercel, color: '#FFFFFF' },
  render: { Icon: SiRender, color: '#FFFFFF' },
  cloudflare: { Icon: SiCloudflare, color: '#F38020' },
  streamlit: { Icon: SiStreamlit, color: '#FF4B4B' },
  gemini: { Icon: SiGooglegemini, color: '#8E75F0' },
  vectordb: { Icon: Network, color: '#6AA8FF' },
  typescript: { Icon: SiTypescript, color: '#4A90E2' },
  accessibility: { Icon: Accessibility, color: '#6FAEF2' },
  cicd: { Icon: RefreshCw, color: '#6FAEF2' },
  search: { Icon: Search, color: '#6FAEF2' },
  rag: { Icon: BookOpenText, color: '#6FAEF2' },
  // Concepts (no official logo) — rendered with neutral line icons
  responsive: { Icon: Smartphone, color: '#6AA8FF' },
  uiux: { Icon: PenTool, color: '#6AA8FF' },
  browser: { Icon: Globe, color: '#6AA8FF' },
  api: { Icon: Webhook, color: '#6AA8FF' },
  crud: { Icon: ListChecks, color: '#6AA8FF' },
  rbac: { Icon: UserCog, color: '#6AA8FF' },
  powerbi: { Icon: ChartColumn, color: '#F2C811' },
  tableau: { Icon: ChartPie, color: '#5B9BD5' },
  datamodel: { Icon: Network, color: '#6AA8FF' },
  dashboard: { Icon: LayoutDashboard, color: '#6AA8FF' },
};

export default function TechIcon({ name, size = 20, className = '', mono = false }) {
  const entry = registry[name];
  if (!entry) return null;
  const { Icon, color } = entry;
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      size={size}
      className={className}
      style={mono ? undefined : { color }}
    />
  );
}
