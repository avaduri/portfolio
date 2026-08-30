import SectionHeader from '../components/SectionHeader';

// ✏️ EDIT: Replace all content marked with ✏️ with your own text.

export default function About() {
  return (
    <main className="page-container fade-in">
      <SectionHeader
        label="Background"
        title="About"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-3xl">
        {/* Main text */}
        <div className="md:col-span-2 space-y-5 text-sm text-slate-600 leading-relaxed">
          {/* ✏️ EDIT: Write your own bio here */}
          <p>
            I'm a biomedical engineer with experience spanning medical device design, computational imaging, 
            and research instrumentation. My work has ranged from developing image-processing workflows for 
            ultra-high-speed microscopy systems to designing CAD models and custom hardware for experimental research.

            Through academic research, industry experience, and engineering design projects, I've developed an 
            appreciation for the way physical systems, software, and scientific measurement come together to solve 
            practical problems. Whether I'm designing a component in Fusion 360, filtering image data in Python, 
            or troubleshooting a complex workflow, I'm most interested in understanding how systems work as a whole.
          </p>
          <p>
           I'm particularly interested in technologies that help us visualize, measure, and understand complex 
           biological systems. This includes medical imaging, microscopy, research instrumentation, and medical 
           devices that bridge the gap between engineering and healthcare.

           Many of the projects on this site sit somewhere between physical design and technical analysis, requiring 
           both hardware development and computational tools. I enjoy working in that space where engineering decisions 
           have a direct impact on the quality of scientific or clinical information that can be collected.
          </p>
          <p>
            Outside of formal projects, I enjoy designing and building things simply to understand how they work. Much 
            of that curiosity ends up expressed through CAD design and 3D printing, where ideas can move quickly from 
            concept to prototype. The project log on this site serves as a record of those experiments, successes, and 
            occasional setbacks.
          </p>

          {/* Research / design interests */}
          <div>
            <h2 className="font-display font-semibold text-slate-900 mb-3 text-base">
              Engineering Interests
            </h2>
            {/* ✏️ EDIT: List your actual interests */}
            <ul className="space-y-1.5">
              {[
                'Medical device mechanical design',
                'Medical device development and product design',
                'Computational imaging and microscopy systems',
                'Research instrumentation and experimental measurement',
                'CAD, prototyping, and design for manufacturing',
                'Image processing and scientific visualization',
                'Biomedical and healthcare technologies',
              ].map((interest) => (
                <li key={interest} className="flex gap-3">
                  <span className="text-accent font-mono shrink-0">—</span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
          {/*
            <h2 className="font-display font-semibold text-slate-900 mb-3 text-base">
              Design Philosophy
            </h2>
             ✏️ EDIT: Write your own design philosophy 
            <p>
              I try to understand why a design constraint exists before working around it.
              Engineering decisions that can't be explained are usually the ones that
              cause problems later. I prefer simple, traceable designs over clever ones —
              especially in prototype contexts where the next person who opens the CAD
              file might be troubleshooting a failure at 11pm.
            </p> */}
          
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 text-sm">
          <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="font-display font-semibold text-slate-800 mb-3">Education</h3>
            {/* ✏️ EDIT: Your degree, school, year */}
            <p className="text-slate-600 leading-relaxed">
              M.S. Biomedical Engineering<br />
              <span className="text-slate-400">Duke University, 2026</span>
            </p>
            <p className="text-slate-600 leading-relaxed">
              B.S. Biomedical Engineering<br />
              <span className="text-slate-400">NC State University, 2023</span>
            </p>
          </div>

          <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="font-display font-semibold text-slate-800 mb-3">Location</h3>
            {/* ✏️ EDIT: Your city or "Open to relocation" */}
            <p className="text-slate-600">Charlotte, NC</p>
            <p className="text-slate-400 text-xs mt-1">Open to relocation</p>
          </div>

          <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="font-display font-semibold text-slate-800 mb-3">Status</h3>
            {/* ✏️ EDIT: Update this based on your current situation */}
            <p className="text-slate-600">Open to full-time opportunities in medical device or research engineering.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
