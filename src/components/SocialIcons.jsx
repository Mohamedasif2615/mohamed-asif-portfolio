import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { profile } from '../data/portfolio';

export default function SocialIcons({ className = '', size = 18 }) {
  const items = [
    { href: profile.linkedin, label: 'LinkedIn profile (opens in a new tab)', Icon: FaLinkedinIn },
    { href: profile.github, label: 'GitHub profile (opens in a new tab)', Icon: FaGithub },
  ];
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-11 w-11 place-items-center rounded-xl border border-line-strong bg-white/[0.03] text-muted transition-all hover:-translate-y-0.5 hover:border-electric/60 hover:text-white"
          >
            <Icon size={size} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
