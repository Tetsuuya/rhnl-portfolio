import { SITE } from '../config/site';

const links = [
  { label: 'GitHub', href: SITE.github },
  { label: 'LinkedIn', href: SITE.linkedin },
  { label: 'Instagram', href: SITE.instagram },
  { label: 'Source code', href: 'https://github.com/Tetsuuya/rhnl-portfolio' },
];

const Footer = () => (
  <footer className="border-t border-line text-muted">
    {/* Extra bottom space keeps the chat button off the links, until the screen is wide enough for both */}
    <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-2 pt-5 pb-24 min-[94rem]:pb-5">
      <p>© {new Date().getFullYear()} {SITE.name}</p>
      <ul className="flex flex-wrap gap-x-7">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link block py-2 text-paper"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
