// ============================================================
// PROJECTS DATA
// Edit this file to add, remove, or modify your projects.
// ============================================================

export type ProjectCategory =
  | 'CAD & Mechanical Design'
  | 'Research Prototypes'
  | 'Medical Device / Biomedical Design'
  | '3D Printing'
  | 'Software & Data Analysis'
  | 'Class Projects';

/*export interface Project {
  slug: string;               // URL-safe identifier, e.g. "knee-brace-prototype"
  title: string;
  category: ProjectCategory;
  summary: string;            // 1-2 sentence description shown on cards
  tools: string[];            // e.g. ["Fusion 360", "Python", "MATLAB"]
  featured: boolean;          // show on homepage hero section
  thumbnail: string;          // path under /src/assets/ or a URL
  heroImage?: string;         // large banner image on project detail page
  // --- Project detail page content ---
  overview: string;
  problem: string;
  goals: string[];
  role: string;
  process: string[];
  results: string;
  lessons: string[];
  gallery: string[];          // image pathstype 
}*/

export type SectionImage = {
  src: string;
  caption?: string;
  size?: 'small' | 'medium' | 'large';
  align?: 'left' | 'center' | 'right';
};

export interface ProjectSection {
  heading: string;
  body?: string;
  bullets?: string[];
  images?: SectionImage[];

  download?: {
    label: string;
    src: string;
  };
}

export type GalleryItem =
  | {
      type: 'image';
      src: string;
      caption?: string;
    }
  | {
      type: 'video';
      src: string;
      caption?: string;
    }
  | {
      type: 'youtube';
      src: string;
      caption?: string;
    }
  | {
      type: 'pdf';
      src: string;
      caption?: string;
    };


export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  tools: string[];
  featured: boolean;
  thumbnail: string;
  heroImage?: string;
  sections: ProjectSection[];
  gallery?: GalleryItem[];
}

// ============================================================
// Project Sections
// ============================================================

export const projects: Project[] = [
  {
    slug: 'cystoscope-redesign',
    title: 'Cystoscope Redesign',
    category: 'Medical Device / Biomedical Design',
    summary:
      'An industrial design and DFM-focused redesign of a cystoscope for improved ergonomics and a less intimidating patient-facing form.',
    tools: ['Fusion 360','Fusion Rendering and Animation','DFMA','Injection Molding','Product Design'],
    featured: true,
    thumbnail: '/portfolio/images/Cytoscope/closecaddesign.jpg',
    heroImage: '/portfolio/images/Cytoscope/closecaddesign.jpg',
    sections: [
      {
        heading: 'Project Context',
        body:
          'Current Cystoscope designs in the market are not ergonomic and have an intimidating appearance for the patient. The goal of this project was to redesign the cystoscope with this need in mind utilizing the principles of DFM.',
      },
      {
        heading: 'Mood Board',
        body:
          'A mood board was first created to distill the emotions the device should convey to the physician and patient.',
        images: [
          {
            src: '/portfolio/images/Cytoscope/moodboard.png',
            caption: 'Initial design inspiration and visual direction.',
            size: 'medium',
            align: 'center',
          }
        ],
      },
      {
        heading: 'Design Sketches',
        body:
          'Preliminary sketching for an more ergonomic design to fit the hand of the physician. Design is reminiscent of a handheld shaving razor.',
        images: [
          {
            src: '/portfolio/images/Cytoscope/sketch.jpeg',
            caption: 'Rough sketch concept with various perspectives.',
            size: 'medium',
            align: 'center',
          }
        ],
      },
      {
        heading: 'CAD Development',
        body:
          'The shell was modeled in Fusion 360 with attention to injection molding considerations such as draft angles, parting lines, uniform wall thickness, in accordance with the principles of DFM.',
        images: [
          {
            src: '/portfolio/images/Cytoscope/overlaysketch.png',
            caption: 'Shell overlaid on sketch',
            size: 'medium',
            align: 'center',
          }
        ],
      },
      {
        heading: 'CAD Assembly',
        body:
          'Additional components, fixtures, switches and sheath were added to complete the design.',
        images: [
          {
            src: '/portfolio/images/Cytoscope/opencaddesign.jpg',
            caption: 'Rendered shell with components',
            size: 'medium',
            align: 'center',
          }
        ],
      },
    ],
    gallery: [
      {
        type: 'image',
        src: '/portfolio/images/Cytoscope/closecaddesign.jpg',
        caption: 'Final Fusion 360 render',
      },
      {
        type: 'video',
        src: '/portfolio/images/Cytoscope/cytoscope_anim.mp4',
        caption: 'Explosion animation',
      },
//      {
//        type: 'pdf',
//        src: '/documents/cystoscope-poster.pdf',
//        caption: 'Final project poster',
//     },
    ],
  },
  // {
  //   slug: 'ultra-high-speed-flfm-masters-project',
  //   title: 'Ultra-High-Speed FLFM Adaptation for Jumping Gel Deformation',
  //   category: 'Research Prototypes',
  //   summary:
  //     'Master’s research project adapting an ultra-high-speed Fourier Light Field Microscopy platform to measure rapid 3D deformation in PEG jumping gels.',
  //   tools: ['Python', 'PyTorch', 'OpenCV', 'MATLAB', 'Fourier Light Field Microscopy', 'High-Speed Imaging'],
  //   featured: true,
  //   thumbnail: '',
  //   heroImage: '',
  //   sections: [
  //     {
  //       heading: 'Project Context',
  //       body:
  //         'This master’s research project focused on adapting a custom ultra-high-speed Fourier Light Field Microscopy system, originally developed for trap-jaw ant biomechanics, to characterize rapid deformation in physically distinct PEG jumping gel specimens.',
  //     },
  //     {
  //       heading: 'Research Goal',
  //       body:
  //         'The goal was to test whether an imaging and reconstruction workflow developed for small biological specimens could be modified for larger centimeter-scale soft material samples undergoing millisecond-scale motion.',
  //     },
  //     {
  //       heading: 'System Adaptation',
  //       bullets: [
  //         'Reconfigured optical hardware to support larger gel specimens.',
  //         'Modified image-processing workflows originally designed for trap-jaw ant deformation analysis.',
  //         'Worked with multi-view high-speed image data to support 3D displacement reconstruction.',
  //       ],
  //     },
  //     {
  //       heading: 'Calibration and Validation',
  //       body:
  //         'A major part of the project involved establishing calibration procedures that mapped image-plane motion to reconstructed 3D displacement. Controlled motion tests were used to evaluate whether measured displacement trends matched known stage movements.',
  //     },
  //     {
  //       heading: 'Software Workflow',
  //       bullets: [
  //         'Updated Python-based analysis tools for specimen-specific workflows.',
  //         'Worked with calibration maps, multi-view image alignment, and displacement visualization.',
  //         'Generated visual outputs to interpret reconstructed motion and debug analysis behavior.',
  //       ],
  //     },
  //     {
  //       heading: 'Outcome',
  //       body:
  //         'This work demonstrated the potential scalability of the US-FLFM framework beyond its original biological specimen use case, supporting future applications in biomechanics, soft materials, and rapid-motion characterization.',
  //     },
  //   ],
  //   gallery: [
  //     {
  //       type: 'image',
  //       src: '/images/cystoscope/render.png',
  //       caption: 'Final Fusion 360 render',
  //     },
  //     {
  //       type: 'video',
  //       src: '/videos/flfm-animation.mp4',
  //       caption: '3D displacement animation',
  //     },
  //     {
  //       type: 'pdf',
  //       src: '/documents/cystoscope-poster.pdf',
  //       caption: 'Final project poster',
  //     },
  //   ],
  // },
  {
  slug: 'ultrasound-tumor-classification-augmentation',

  title: 'Effect of Image Augmentation on Ultrasound Tumor Classification',

  category: 'Software & Data Analysis',

  summary:
    'Machine learning imaging project evaluating how augmentation strategies affect breast ultrasound tumor classification using CNN and ResNet-18 models.',

  tools: [
    'Python',
    'PyTorch',
    'ResNet-18',
    'CNNs',
    'Image Augmentation',
    'Medical Imaging',
  ],

  featured: true,

  thumbnail: '/portfolio/images/mlproj/augGrid.PNG',

  heroImage: '/portfolio/images/mlproj/augGrid.PNG',

  sections: [
    {
      heading: 'Problem Statement',

      body:
        'Breast ultrasound provides a safe, affordable, and real-time method for detecting and characterizing tumors. However, developing reliable machine-learning classifiers from ultrasound images is challenging because publicly available datasets are relatively small, image quality varies with the operator and acquisition conditions, and speckle artifacts can obscure relevant features.',

      bullets: [
        'Limited medical imaging datasets make it difficult to train models that generalize to new data.',
        'Differences in image acquisition introduce variation in tumor appearance, orientation, and positioning.',
        'Speckle and other ultrasound artifacts can interfere with the features used for classification.',
        'This project investigated whether image augmentation could improve model performance and robustness in breast ultrasound tumor classification.',
      ],
    },

    {
      heading: 'Approach Overview',

      body:
        'I conducted a comparative study examining how both model architecture and augmentation strategy affected classification performance. Three model configurations were evaluated using three different training approaches.',

      bullets: [
        'A custom three-layer convolutional neural network trained from scratch.',
        'A pretrained ResNet-18 with its feature-extraction layers frozen.',
        'A pretrained ResNet-18 with the full network fine-tuned.',
        'No augmentation, serving as the baseline.',
        'Geometric image augmentations designed to simulate operator-dependent variation.',
        'MixUp augmentation, which combines image and label pairs during training.',
      ],
    },

    {
      heading: 'Model Architectures',

      body:
        'The custom CNN provided a relatively simple baseline that learned features directly from the ultrasound images. It consisted of three convolutional blocks with progressively increasing feature channels, followed by a fully connected layer and dropout for regularization. ResNet-18 provided a deeper architecture pretrained on ImageNet, using residual connections to preserve information and support more effective training. ResNet-18 was evaluated with both a frozen backbone and full fine-tuning.',

      images: [
        {
          // Replace with the exported Models slide image
          src: '/portfolio/images/mlproj/Slide4.PNG',
          size: 'medium',
          align: 'center',
        },
      ],
    },

    {
      heading: 'Realistic Ultrasound Speckling',

      body:
        'In addition to standard image augmentation, I developed a method for reintroducing realistic speckle into denoised ultrasound images. Rather than applying arbitrary noise, the method modeled speckle based on its physical origin: the coherent accumulation of waves scattered by many small structures within the tissue.',

      bullets: [
        'Generated a complex Gaussian field representing random ultrasound scatterings.',
        'Applied low-pass filtering to introduce spatial correlation and produce a grain-like texture.',
        'Converted the complex field to magnitude, producing a Rayleigh-distributed speckle pattern.',
        'Applied the resulting pattern as multiplicative noise to the original ultrasound image.',
      ],

      images: [
        {
          // Replace with the exported Realistic Ultrasound Speckling slide
          src: '/portfolio/images/mlproj/Slide5.PNG',
          size: 'medium',
          align: 'center',
        },
      ],
    },

    {
      heading: 'Augmentation Strategies',

      body:
        'Two primary augmentation strategies were compared with the unaugmented baseline. Geometric transformations were used to approximate variation introduced during ultrasound acquisition, while MixUp generated blended training examples that encouraged the models to learn less rigid decision boundaries.',

      bullets: [
        'Applied slight rotations, affine transformations, and horizontal flipping to simulate operator-dependent variation.',
        'Used MixUp to combine pairs of training images using a randomly selected weighting coefficient.',
        'Mixed the corresponding class labels using the same coefficient to create soft classification targets.',
        'Controlled MixUp pairings to combine benign images with either benign or malignant examples.',
      ],

      images: [
        {
          // Replace with the exported Augmentation Strategies slide
          src: '/portfolio/images/mlproj/Slide6.PNG',
          size: 'medium',
          align: 'center',
        },
      ],
    },

    {
      heading: 'Dataset and Evaluation Strategy',

      body:
        'The models were evaluated using the publicly available Breast Ultrasound Images Dataset (BUSI). The study included 650 images classified as either benign or malignant. Because the dataset contained approximately twice as many benign images as malignant images, stratified splitting was used to preserve the class distribution between the training and test sets.',

      bullets: [
        'Evaluated each model and augmentation combination across five iterations.',
        'Used stratified train and test splits to preserve the original class distribution.',
        'Used F1 score to evaluate final benign-versus-malignant classifications while balancing precision and recall.',
        'Used AUROC to measure how effectively each model separated the two classes across different classification thresholds.',
        'Compared both metrics to distinguish classification quality from overall class separation.',
      ],
    },

    {
      heading: 'Results',

      body:
        'The results showed that augmentation did not affect every model in the same way. The fine-tuned ResNet-18 produced the strongest overall performance, while the custom CNN and frozen ResNet-18 responded differently depending on the augmentation strategy and evaluation metric.',

      images: [
        {
          // Replace with the exported Results slide image
          src: '/portfolio/images/mlproj/Slide8.PNG',
          size: 'medium',
          align: 'center',
        },
      ],
    },

    {
      heading: 'Conclusions and Future Work',

      body:
        'The fine-tuned ResNet-18 achieved the strongest overall classification performance, but the effects of augmentation depended on both the model architecture and the evaluation metric. These results demonstrate that augmentation strategies should be selected and tuned for a particular model rather than assumed to improve performance universally.',

      bullets: [
        'Augmentation generally improved F1 scores for the ResNet-18 models.',
        'MixUp was beneficial in some configurations but did not consistently improve every model.',
        'For the custom CNN, augmentation improved AUROC while reducing F1, indicating better class separation but poorer final classifications at the selected threshold.',
        'Future work could tune augmentation strength and application probability for each model architecture.',
        'Classification-threshold tuning could help better align F1 and AUROC performance.',
        'Additional noise models could be tested to represent lower-quality or portable ultrasound systems.',
        'Deeper or more domain-specific pretrained networks could provide a stronger alternative to ImageNet-pretrained ResNet-18.',
      ],
    },

    {
      heading: 'Project Report',

      body:
        'A complete description of the methodology, model development, experimental results, and analysis is available in the full project report.',

      download: {
        label: '↓ Download Full Project Report',
        src: '/portfolio/images/mlproj/FinalProjectPaper.pdf',
      },
    },
  ],

  gallery: [],

},
  {
  slug: 'pill-popper-blister-pack-medication',
  title: 'Pill-Popper for Blister Pack Medication',
  category: 'CAD & Mechanical Design',
  summary:
    'An accessible medication-opening device designed to reduce the grip strength and fine motor control required to remove pills from blister packaging.',
  tools: [
    'Fusion 360',
    'CAD',
    'DFMA',
    'Injection Molding',
    'Product Design',
    'Design Animation',
  ],
  featured: true,
  thumbnail: '/portfolio/images/ADFMFinal/1_comp.png',
  heroImage: '/portfolio/images/ADFMFinal/1_long.png',

  sections: [
    {
      heading: 'Need for Design',
      body:
        'Blister packaging can be difficult to open for individuals with arthritis, Parkinson’s disease, or other conditions affecting dexterity and grip strength. This project aimed to make medication retrieval easier and more independent by reducing the strength and fine motor control required to remove tablets.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/2.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
    {
      heading: 'Design Ideation',
      body:
        'The design prioritized simplicity, affordability, and a minimal number of components. Pill splitters, hole punches, and staplers inspired a compact lever mechanism that could be operated in one hand or supported on a tabletop. Ergonomic features were also considered to reduce the grip strength and dexterity required.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/3.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
    {
      heading: 'Design Exploration',
      body:
        'Initial concepts combined a stapler-like form with a punch that presses medication through the blister packaging. The designs also incorporated a collection well, allowing the released pill to be tipped easily into the user’s hand. Multiple configurations were explored to accommodate pills approximately 3–8 mm in diameter.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/4.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
    {
      heading: 'Final Concept',
      body:
        'The selected concept uses two hinged halves connected by a fastener. A flexible feature in the lower body acts as an integrated spring, returning the upper handle to its resting position after each press and preparing the device for repeated use.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/5.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
    {
      heading: 'CAD Development and Draft Analysis',
      body:
        'The two halves were modeled in Fusion 360 using design-for-manufacturing-and-assembly principles, including a two-degree draft angle for injection molding. The pill-ejection boss was angled to contact the blister evenly and given a concave face to keep the pill centered as it is pressed through the packaging.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/6.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
    {
      heading: 'Manufacturing Cost Estimate',
      body:
        'Using a burdened labor rate of $50 per hour and estimated injection-molded component costs, the device was projected to cost $1.79 to manufacture and assemble. Including packaging increased the estimated total cost to $2.81 per unit.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/9.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
    {
      heading: 'Comparable Product Analysis',
      body:
        'A comparable pill splitter was estimated to cost approximately $0.75–$1.00 to manufacture. Although the Pill-Popper’s projected cost was higher, it remained within a similar low-cost consumer-device range while providing additional accessibility-focused functionality.',
      images: [
        {
          src: '/portfolio/images/ADFMFinal/10.png',
          size: 'large',
          align: 'center',
        },
      ],
    },
  ],

  gallery: [
  {
    type: 'video',
    src: '/portfolio/images/ADFMFinal/AssemblyAnimation.mp4',
    caption:
      'Assembly: The upper and lower housings are joined by a plastic snap-lock pin that secures the components while acting as a hinge, allowing the handle to rotate freely.',
  },
  {
    type: 'video',
    src: '/portfolio/images/ADFMFinal/DemonstrationActual.mp4',
    caption:
      'Device Operation: Pressing the handle pushes the aligned pill through the blister foil and into the collection well, where it can be safely tipped into the user’s hand.',
  },
  ],
},
  
  {
    slug: 'ant-flfm-cad-visualization-research-support',
    title: 'CAD Figures and Animated Visualizations for Ant FLFM Research',
    category: 'Research Prototypes',
    summary:
      'Research assistantship work creating CAD figures, optical rig visualizations, and animated explanations for lab presentations and papers related to high-speed ant FLFM imaging.',
    tools: ['Fusion 360', 'CAD Rendering', 'Animation', 'Scientific Visualization', 'Fourier Light Field Microscopy'],
    featured: true,
    thumbnail: '/portfolio/images/antmodel/OpticalRigAssembly.png',
    heroImage: '/portfolio/images/antmodel/OpticalRigAssembly.png',
    sections: [
      {
        heading: 'Project Context',
        body:
          'As part of my research assistantship in the Patek Lab, I supported ongoing work on ultra-high-speed Fourier Light Field Microscopy for studying rapid motion and deformation in trap-jaw ants.',
      },
      {
        heading: 'Visualization Need',
        body:
          'The imaging system and experimental workflow were technically complex, involving optical hardware, high-speed imaging, reconstructed motion, and biological specimens. Clear visual communication was important for lab presentations, figures, and explanations of the system.',
      },
      {
        heading: 'CAD and Figure Development',
        bullets: [
          'Created CAD-based visualizations of optical rig components and experimental setups.',
          'Designed custom components such as lens holders using Fusion 360.',
          'Developed visual assets to help communicate the geometry and function of the imaging system.',
        ],
        
      },
      {
        heading: 'Animated Explanations',
        body:
          'I created animated explanations of the imaging system to make the relationship between the physical rig, camera views, and reconstructed motion easier to understand for technical and non-technical audiences.',
      },
      {
        heading: 'Research Support Role',
        body:
          'This work supported lab members preparing presentations, papers, and internal explanations of the FLFM system. It also strengthened my ability to translate complex experimental hardware into clear visual communication.',
      },
      {
        heading: 'Skills Developed',
        bullets: [
          'Scientific visualization for research communication.',
          'CAD modeling for experimental hardware and explanatory figures.',
          'Understanding how optical systems, biological experiments, and computational analysis connect.',
        ],
        images: [
        {
          src: '/portfolio/images/antmodel/OpticalRigAssembly.png',
          size: 'large',
          align: 'center',
        },
      ],
      },
      {
      heading: 'Research Poster',
      body:
        'This work was presented at SICB 2026 as part of our research on ultra-high-speed Fourier Light Field Microscopy for measuring microscale deformation in trap-jaw ants.',
      download: {
        label: '↓ Download SICB 2026 Poster',
        src: '/portfolio/images/antmodel/SICB_2026_Poster.pdf',
      },
      },
    ],
    
    gallery: [
      {
        type: 'video',
        src: '/portfolio/images/antmodel/Optical Rig Assembly v42.mp4',
        caption: 'Render Animation',
      },
      {
        type: 'video',
        src: '/portfolio/images/antmodel/OpticalRig_LensAnimation_v2.mp4',
        caption: 'Microlens Animation',
      },
      {
        type: 'video',
        src: '/portfolio/images/antmodel/RevExp_OpticalRig.mp4',
        caption: 'Assembly Animation',
      },
    ],
    
  },
];

// ============================================================
// Helper: get a project by slug
// ============================================================
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

// ============================================================
// Helper: get featured projects
// ============================================================
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

// ============================================================
// Helper: unique categories in use
// ============================================================
export function getCategories(): ProjectCategory[] {
  return [...new Set(projects.map((p) => p.category))] as ProjectCategory[];
}
