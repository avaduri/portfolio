import { Link } from 'react-router-dom';
import { getFeaturedProjects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';

// ✏️ EDIT: All text marked with ✏️ should be customized to match your background.

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <main className="fade-in">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-20 md:pt-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">
            Engineering Portfolio
          </p>

          {/* ✏️ EDIT: Your name */}
          <h1 className="font-display font-bold text-4xl md:text-5xl text-slate-900 leading-tight mb-5">
            Abhinav Vaduri
          </h1>

          {/* ✏️ EDIT: Your title / one-liner */}
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            Biomedical engineer focused on imaging systems, medical device development, and research instrumentation.
          </p>

          {/* ✏️ EDIT: A second sentence about what you're looking for or working on */}
          <p className="text-sm text-slate-500 leading-relaxed mb-8 max-w-lg">
            Through research, product design projects, and industry experience, I have worked on computational microscopy systems, medical device concepts, image-processing workflows, and custom hardware for experimental research. I am interested in opportunities where engineering can improve how we visualize, measure, and interact with complex biological systems.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/projects" className="btn-primary">
              View Projects
            </Link>
            <Link to="/resume" className="btn-secondary">
              Resume
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="section-divider max-w-5xl mx-auto px-6" />

      {/* ── Featured Projects ─────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <SectionHeader
          label="Featured Work"
          title="Selected Projects"
          subtitle="A sample of recent engineering, design, and research work."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-8">
          <Link to="/projects" className="btn-secondary">
            View All Projects →
          </Link>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="section-divider max-w-5xl mx-auto px-6" />

      {/* ── Skills Overview ───────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <SectionHeader label="Capabilities" title="Skills & Tools" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* ✏️ EDIT: Customize these skill groups */}
          {[
            {
              category: 'Imaging & Optical Systems',
              skills: [
                'Computational Microscopy',
                'Biomedical Imaging',
                'Image Processing',
                'Computer Vision',
                'Optical System Prototyping'
              ],
            },
            {
              category: 'Programming & Analysis',
              skills: [
                'Python',
                'MATLAB',
                'OpenCV',
                'PyTorch',
                'Machine Learning',
                'SQL',
                'Simulink',
                'Field II Simulation'
              ],
            },
            {
              category: 'CAD & Design',
              skills: ['Fusion 360', 'SolidWorks', 'Solidworks Simulation'],
            },
            {
              category: 'Prototyping & Fabrication',
              skills: ['FDM 3D Printing', 'Injection Molding', 'Basic Machining'],
            },
          ].map(({ category, skills }) => (
            <div key={category}>
              <h3 className="font-display font-semibold text-sm text-slate-800 mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
