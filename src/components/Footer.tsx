import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-white mt-20">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left: name + tagline */}
          <div>
            {/* ✏️ EDIT: Replace with your name and tagline */}
            <p className="font-display font-semibold text-slate-900 text-sm">Abhinav Vaduri</p>
            <p className="text-xs text-slate-500 mt-1 max-w-xs">
              Bridging physical systems and computational tools
            </p>
          </div>

          {/* Right: links */}
          <div className="flex flex-col sm:flex-row gap-8 text-sm">
            <div>
              <p className="font-medium text-slate-800 mb-2 font-display">Site</p>
              <ul className="space-y-1.5">
                {[
                  { to: '/projects', label: 'Projects' },
                  { to: '/resume', label: 'Resume' },
                  { to: '/about', label: 'About' },
                  { to: '/contact', label: 'Contact' },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-slate-500 hover:text-slate-800 transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-medium text-slate-800 mb-2 font-display">Connect</p>
              <ul className="space-y-1.5">
                {/* ✏️ EDIT: Replace href values with your actual links */}
                <li>
                  <a
                    href="mailto:abhinavavaduri@gmail.com"
                    className="text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/abhinav-vaduri-0598ab201/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/avaduri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="section-divider mt-8 pt-6">
          <p className="text-xs text-slate-400 font-mono">
            © {year} Abhinav Vaduri. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
