import { Twitter, Github } from "lucide-react";
import { Logo } from "@/components/dca/logo";

// A simple Discord icon component
const Discord = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878a.75.75 0 0 0 .906-.655V18.5h-1.5a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h1.5v-2.5a5.5 5.5 0 0 1 5.5-5.5h2.5v2.5H18a.5.5 0 0 0-.5.5v2.5h2.5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H18v2.723a.75.75 0 0 0 .906.655C20.343 21.128 24 16.991 24 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878Z" />
  </svg>
);

export const Footer = () => {
  const socialLinks = [
    { icon: Twitter, href: "#" },
    { icon: Discord, href: "#" },
    { icon: Github, href: "#" },
  ];

  const footerLinks = {
    Product: ["Features", "How It Works", "Pricing", "Roadmap", "Documentation"],
    Resources: ["Blog", "Help Center", "API Docs", "Smart Contracts", "Audit Reports"],
    Legal: ["Terms of Service", "Privacy Policy", "Cookie Policy"],
  };

  return (
    <footer className="bg-black/50 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2">
              <Logo className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-white">DCA Strategy</span>
            </a>
            <p className="text-sm text-slate-400">
              Automate your crypto investments with our non-custodial DCA protocol.
            </p>
            <div className="flex gap-4 mt-2">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-slate-400 hover:text-white transition-colors">
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-4 md:px-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} DCA Strategy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};