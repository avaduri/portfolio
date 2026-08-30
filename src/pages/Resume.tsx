import SectionHeader from '../components/SectionHeader';
import SkillBadge from '../components/SkillBadge';

// ✏️ EDIT: Replace resume PDF path with the actual file in /public/
// e.g., place your resume at public/resume.pdf and set RESUME_PATH = '/your-repo-name/resume.pdf'
const RESUME_PATH = '/portfolio/AbhinavVaduri_Resume.pdf';

// const skillGroups = [
//   {
//     category: 'CAD & Design',
//     // ✏️ EDIT: Update with your actual skills
//     skills: ['Fusion 360', 'SolidWorks', 'FEA / SimulationXpress', 'GD&T', 'Technical Drawings', 'Assembly Design'],
//   },
//   {
//     category: 'Programming & Analysis',
//     skills: ['Python', 'MATLAB', 'NumPy', 'SciPy', 'OpenCV', 'Matplotlib', 'Jupyter'],
//   },
//   {
//     category: 'Prototyping & Fabrication',
//     skills: ['FDM 3D Printing', 'PETG / TPU / PLA', 'Klipper Firmware', 'Calipers & Metrology', 'Basic Machining'],
//   },
//   {
//     category: 'Imaging & Research Tools',
//     skills: ['Fluorescence Microscopy', 'Image Analysis', 'Lab Protocol Development', 'Technical Writing', 'Literature Review'],
//   },
// ];

const skillGroups = [
  {
    category: 'CAD & Engineering Design',
    skills: [
      'SolidWorks',
      'Fusion 360',
      'FEA',
      'Design for Manufacturing',
      'Technical Drawings',
      'Assembly Design',
    ],
  },
  {
    category: 'Programming & Data Analysis',
    skills: [
      'Python',
      'MATLAB',
      'NumPy',
      'SciPy',
      'OpenCV',
      'Pandas',
      'PyTorch',
      'Jupyter',
    ],
  },
  {
    category: 'Prototyping & Testing',
    skills: [
      'FDM 3D Printing',
      'Experimental Design',
      'Equipment Troubleshooting',
      'System Calibration',
      'Measurement Validation',
      'Mechanical Testing',
    ],
  },
  {
    category: 'Imaging & Research',
    skills: [
      'High-Speed Imaging',
      'Optical System Integration',
      'Image Processing',
      'Fourier Lightfield Microscopy',
      'Technical Documentation',
      'Literature Review',
    ],
  },
];


export default function Resume() {
  return (
    <main className="page-container fade-in">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-10">
        <SectionHeader
          label="Credentials"
          title="Resume"
          subtitle="Download the full PDF or browse a skills overview below."
          className="mb-0"
        />
        {/* ✏️ EDIT: Make sure resume.pdf is in your /public folder */}
        <a
          href={'portfolio/AbhinavVaduri_Resume.pdf'}
          download="AbhinavVaduri_Resume.pdf"
          className="btn-primary shrink-0 self-start"
          aria-label="Download resume PDF"
        >
          ↓ Download PDF
        </a>
      </div>

      {/* Embedded PDF viewer */}
      <div className="w-full rounded-xl border border-slate-200 overflow-hidden mb-14 bg-slate-50">
        <object
          data={RESUME_PATH}
          type="application/pdf"
          className="w-full"
          style={{ minHeight: '680px' }}
          aria-label="Resume PDF viewer"
        >
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <p className="text-slate-500 text-sm font-mono">
              PDF preview not available in this browser.
            </p>
            <a href={RESUME_PATH} download className="btn-primary">
              ↓ Download Resume PDF
            </a>
          </div>
        </object>
      </div>

      {/* Skills overview */}
      <div className="section-divider mb-10" />

      <SectionHeader
        label="Skills"
        title="Skills & Tool Proficiencies"
        subtitle="A structured overview of technical capabilities."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {skillGroups.map(({ category, skills }) => (
          <div key={category}>
            <h3 className="font-display font-semibold text-sm text-slate-800 mb-3">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
