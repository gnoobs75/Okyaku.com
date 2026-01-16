import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'AI Suite', href: '#ai' },
    { label: 'Compare', href: '#comparison' },
  ],
  resources: [
    { label: 'Documentation', href: 'https://github.com/gnoobs75/Okyaku#readme' },
    { label: 'API Reference', href: 'https://github.com/gnoobs75/Okyaku' },
    { label: 'GitHub', href: 'https://github.com/gnoobs75/Okyaku' },
  ],
  company: [
    { label: 'About', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ],
};

const socialLinks = [
  { icon: Github, href: 'https://github.com/gnoobs75/Okyaku', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-okyaku-dark-deep border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 60 60" className="w-10 h-10">
                <circle cx="30" cy="30" r="25" fill="none" stroke="#ffffff" strokeWidth="5"/>
                <path d="M30 5 L40 30 L30 25 L20 30 Z" fill="url(#footerGradient)"/>
                <circle cx="30" cy="30" r="6" fill="#ffffff"/>
                <defs>
                  <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF4D4D"/>
                    <stop offset="100%" stopColor="#E63232"/>
                  </linearGradient>
                </defs>
              </svg>
              <div>
                <span className="text-2xl font-bold text-white">kyaku</span>
                <span className="block text-sm text-gray-500">おぐめ 宿</span>
              </div>
            </a>
            <p className="text-gray-400 mb-6 max-w-sm">
              The AI-Enabled CRM & Marketing Hub you actually own.
              One purchase. Every feature. No subscriptions. Ever.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Okyaku. Own your customer relationships.
          </p>
          <p className="text-gray-500 text-sm">
            Pay Once. Own Forever. No Subscriptions.
          </p>
        </div>
      </div>
    </footer>
  );
}
