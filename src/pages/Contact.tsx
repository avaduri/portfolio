import SectionHeader from '../components/SectionHeader';

// ✏️ EDIT: Replace all placeholder contact info with your own.

export default function Contact() {
  return (
    <main className="page-container fade-in">
      <SectionHeader
        label="Get in Touch"
        title="Contact"
        subtitle="I'm open to full-time roles and projects."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl">
        {/* Left: links */}
        <div className="space-y-5">
          <ContactItem
            label="Email"
            // ✏️ EDIT: your email address
            href="mailto:abhinavavaduri@gmail.com"
            display="abhinavavaduri@gmail.com"
            description="Best way to reach me."
          />
          <ContactItem
            label="LinkedIn"
            // ✏️ EDIT: your LinkedIn URL
            href="https://www.linkedin.com/in/abhinav-vaduri-0598ab201/"
            display="linkedin.com/in/abhinav-vaduri"
            description="Professional Connections"
          />
          <ContactItem
            label="GitHub"
            // ✏️ EDIT: your GitHub URL
            href="https://github.com/avaduri"
            display="github.com/avaduri"
            description="Code projects and this site's source."
          />
        </div>

        {/* Right: mailto form note */}
        <div className="p-5 border border-slate-200 rounded-xl bg-slate-50 text-sm text-slate-600 leading-relaxed self-start">
          <h3 className="font-display font-semibold text-slate-800 mb-2">A note on contact forms</h3>
          <p>
            This is a static site hosted on GitHub Pages, so there is no backend to
            process form submissions. Email is the most direct route.
          </p>

          <a
            // ✏️ EDIT: your email
            href="mailto:abhinavavaduri@gmail.com"
            className="btn-primary mt-5 inline-flex"
          >
            Send Email
          </a>
        </div>
      </div>
    </main>
  );
}

function ContactItem({
  label,
  href,
  display,
  description,
}: {
  label: string;
  href: string;
  display: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-16 shrink-0">
        <span className="font-mono text-xs text-slate-400 uppercase tracking-wide">{label}</span>
      </div>
      <div>
        <a
          href={href}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="text-sm font-medium text-accent hover:underline block"
        >
          {display}
        </a>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>
    </div>
  );
}
