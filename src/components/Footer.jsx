import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const { personal, navigation, contact, footer } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand & Tag */}
          <div className="text-center sm:text-left">
            <a
              href="#home"
              className="font-heading text-base font-bold text-slate-900 dark:text-zinc-100"
            >
              {personal.fullName}
            </a>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
              {footer.note}
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-slate-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2">
            {contact.socials.map((social) => {
              const isWhatsApp = social.name.toLowerCase().includes('whatsapp');
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.tooltip || social.name}
                  aria-label={social.tooltip || social.name}
                  className={`group relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition duration-200 hover:-translate-y-0.5 dark:border-zinc-800 dark:text-zinc-400 ${
                    isWhatsApp
                      ? 'hover:border-emerald-400 hover:text-emerald-600 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400'
                      : 'hover:border-indigo-300 hover:text-indigo-600 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400'
                  }`}
                >
                  <SocialIcon name={social.name} className="h-4 w-4" />
                  {social.tooltip && (
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:-top-10 group-hover:opacity-100 dark:bg-zinc-800"
                    >
                      {social.tooltip}
                    </span>
                  )}
                </a>
              );
            })}

            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white transition hover:bg-indigo-600 dark:bg-zinc-800 dark:hover:bg-indigo-600"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500 dark:border-zinc-900 dark:text-zinc-500">
          &copy; {currentYear} {personal.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
