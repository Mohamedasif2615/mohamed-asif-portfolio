import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Copy, Check, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import ContactForm from '../components/ContactForm';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  const channels = [
    { Icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { Icon: FaLinkedinIn, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
    { Icon: FaGithub, label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div aria-hidden="true" className="absolute bottom-0 left-1/2 -z-10 h-[26rem] w-[50rem] -translate-x-1/2 rounded-full bg-electric/[0.08] blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title={<>Let's build something <span className="text-gradient">great together</span>.</>}
          intro="Hiring for a Full-Stack, Software or Frontend Developer role in Dubai or the UAE? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <Reveal className="min-w-0 space-y-3">
            {channels.map(({ Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-850/60 p-4 transition-all hover:-translate-y-0.5 hover:border-electric/40 hover:bg-electric/[0.05]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-electric/12 text-electric-bright transition-colors group-hover:bg-electric group-hover:text-white">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-subtle">{label}</span>
                  <span className="block truncate font-medium text-white">{value}</span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                {external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            ))}

            <button type="button" onClick={copyEmail} className="btn-ghost w-full !justify-center">
              {copied ? <Check size={16} aria-hidden="true" className="text-success" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? 'Email copied to clipboard' : 'Copy email address'}
            </button>
            <span role="status" aria-live="polite" className="sr-only">{copied ? 'Email address copied' : ''}</span>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl border border-line bg-ink-850/60 p-4">
                <MapPin size={17} aria-hidden="true" className="text-electric-bright" />
                <p className="mt-3 text-xs text-subtle">Current location</p>
                <p className="font-semibold text-white">{profile.location}</p>
              </div>
              <div className="rounded-2xl border border-success/25 bg-success/[0.06] p-4">
                <Clock size={17} aria-hidden="true" className="text-success" />
                <p className="mt-3 text-xs text-subtle">Availability</p>
                <p className="font-semibold text-white">{profile.availability}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 rounded-3xl border border-line bg-ink-850/70 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-white">Send a message</h3>
            <p className="mb-7 mt-1.5 text-sm text-muted">I usually respond within one business day.</p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
