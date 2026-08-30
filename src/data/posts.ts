// ============================================================
// BLOG / PROJECT LOG DATA
// Edit this file to add or modify blog posts / project log entries.
// ============================================================

export interface BlogImage {
  src: string;
  alt: string;
  caption?: string;
  size?: 'small' | 'medium' | 'large';
  align?: 'left' | 'center' | 'right';
}

export interface BlogSection {
  heading?: string;
  body?: string;
  bullets?: string[];
  images?: BlogImage[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  preview: string;

  thumbnail?: string;
  heroImage?: string;

  // Keeps existing text-only posts working
  content?: string;

  // Supports more structured visual posts
  sections?: BlogSection[];
}

// ============================================================
// PLACEHOLDER POSTS — replace with your own
// ============================================================

export const posts: BlogPost[] = [

//Example Post 1
//   {
//     slug: 'tpu-print-settings',
//     title: 'Getting Reliable TPU Prints After Direct Drive Conversion',
//     date: '2024-11-10',
//     tags: ['3D Printing', 'TPU', 'Klipper', 'Tuning'],
//     preview:
//       'After converting to direct drive I still had stringing and over-extrusion issues with TPU. Here is what actually fixed it.',
//     content: `After the direct drive conversion I expected TPU to work immediately. It didn't.

// The first problem was that I copied my PETG retraction distance (1.2 mm) directly to TPU. TPU is elastic — long retractions stretch the filament rather than pulling it back, which causes grinding and inconsistent extrusion. Dropping retraction to 0.5 mm and retraction speed to 25 mm/s fixed the grinding.

// The second issue was print speed. I started at 40 mm/s because that's what several guides recommended. My specific filament (Polymaker PolyFlex) wanted 25–30 mm/s for the first layer and 35 mm/s max for subsequent layers.

// Pressure advance tuning was the most impactful single change. Running the Klipper pressure advance tower dropped stringing from obvious to nearly zero at a PA value of 0.04 (down from the 0.6 I'd dialed in for PETG).

// Key settings that worked for me:
// - Retraction: 0.5 mm at 25 mm/s
// - Print speed: 30 mm/s
// - Pressure advance: 0.04
// - Temperature: 230°C (higher than the 220°C minimum — improves layer adhesion)
// - No cooling fan for first 3 layers`,
//   },

//EXAMPLE POST with Sections  
// {
//   slug: 'custom-lab-camera-mount',
//   title: 'Designing a Custom Camera Mount for a Lab Setup',
//   date: '2026-08-29',
//   tags: ['CAD', 'Fusion 360', '3D Printing', 'Lab Equipment'],

//   preview:
//     'A compact camera mount developed to improve positioning and repeatability in an experimental imaging setup.',

//   thumbnail: '/portfolio/images/log/camera-mount/thumbnail.PNG',

//   heroImage: '/portfolio/images/log/camera-mount/final-render.PNG',

//   sections: [
//     {
//       heading: 'Design Problem',

//       body:
//         'The existing camera arrangement was difficult to reposition consistently and provided limited control over alignment. I designed a custom mount that could attach to the experimental setup while preserving access to the camera controls.',
//     },

//     {
//       heading: 'Initial Design',

//       body:
//         'The first design established the overall dimensions and attachment points. Particular attention was given to camera clearance, fastener access, and print orientation.',

//       images: [
//         {
//           src: '/portfolio/images/log/camera-mount/initial-design.PNG',
//           alt: 'Initial CAD model of the camera mount',
//           caption: 'Initial Fusion 360 design',
//           size: 'medium',
//           align: 'center',
//         },
//       ],
//     },

//     {
//       heading: 'Design Refinements',

//       bullets: [
//         'Increased material around the primary mounting holes.',
//         'Added fillets to reduce stress concentrations.',
//         'Adjusted the camera opening to improve access.',
//         'Reoriented the part to reduce support material during printing.',
//       ],

//       images: [
//         {
//           src: '/portfolio/images/log/camera-mount/design-comparison.PNG',
//           alt: 'Comparison between the initial and revised camera mounts',
//           caption: 'Initial design compared with the revised geometry',
//           size: 'large',
//           align: 'center',
//         },
//       ],
//     },

//     {
//       heading: 'Final Result',

//       body:
//         'The completed mount provided a more stable and repeatable method for positioning the camera. The project also demonstrated how small CAD modifications can improve both the performance and manufacturability of a functional part.',

//       images: [
//         {
//           src: '/portfolio/images/log/camera-mount/final-part.jpg',
//           alt: 'Completed 3D-printed camera mount',
//           caption: 'Final printed component installed in the setup',
//           size: 'medium',
//           align: 'center',
//         },
//       ],
//     },
//   ],
// },


// Post 1: new 3d printer
{
  slug: 'first-summer-projects-with-bambu-lab-a1',
  title: 'First Summer Projects with the Bambu Lab A1',
  date: '2026-07-15',
  tags: ['3D Printing', 'Fusion 360', 'CAD', 'Functional Design'],

  preview:
    'After purchasing my first personal 3D printer, I began designing simple household parts that could move from measurements and sketches to finished components within a short amount of time.',

  thumbnail: '/portfolio/images/Log/SinkHolder.png',

  heroImage: '/portfolio/images/Log/SinkHolder.png',

  sections: [
    {
      heading: 'Getting Started with a Personal 3D Printer',

      body:
        'I recently purchased a Bambu Lab A1 with the AMS lite for personal projects and prototyping I wanted to explore over the summer. After working with Prusa and other 3D printers at my university, I thought the A1 would be a good choice because of its affordability, relatively small footprint, and integration with MakerWorld, Bambu Studio, and the mobile app. It has been an absolute blast to use. I have printed gifts for friends and family, useful household items, and plenty of designs discovered through MakerWorld. With my Fusion 360 experience, I was also able to begin designing a few components of my own.',
    },

    {
      heading: 'Kitchen Sink Organizer',

      body:
        'One of my first projects was an organizer for the kitchen sink that could hold a soap dispenser and cleaning cloths. Many similar designs are available on MakerWorld, but my family wanted something without a drip tray and with as few components as possible so that it would be easy to clean. The result was a simple tray with an interference-fit arm that can be installed on either side of the faucet. I printed it in black Bambu Lab Basic PLA, and it has worked well for the past several weeks. Although it was a simple design, it was the first project of the summer in which I moved from a household need to a sketched, modeled, and printed product within a short amount of time.',

      images: [
        {
          src: '/portfolio/images/Log/SinkHolder.png',
          alt: 'Fusion 360 model of a kitchen sink organizer with an interchangeable hanging arm',
          caption:
            'The sink organizer uses an interference-fit arm that can be positioned on either side of the faucet.',
          size: 'large',
          align: 'center',
        },
      ],
    },

    {
      heading: 'Curtain-Rod Hardware',

      body:
        'After seeing how useful even a simple printed kitchen tool could be, I also fabricated components for curtain hardware being installed in my parents’ house. I took measurements from the existing parts and recreated their important geometry in Fusion 360 rather than purchasing additional pieces. For the curved elbow, I also used a reference image on a Fusion 360 canvas to reproduce the original profile. Because these components would experience more load than the sink organizer, I printed them using Bambu Lab PLA Tough+. These were still straightforward designs, but it was rewarding to move directly from measuring an existing component to modeling and manufacturing usable replacements myself.',

      images: [
        {
          src: '/portfolio/images/Log/HangerElbow.png',
          alt: 'Fusion 360 model traced over a reference image of a curved curtain-rod elbow',
          caption:
            'A reference image was placed on a Fusion 360 canvas to reproduce the curved profile.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/HangerElbow2.png',
          alt: 'Completed Fusion 360 model of the curved curtain-rod elbow',
          caption: 'Completed model of the curved curtain-rod component.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/HangerTube.png',
          alt: 'Angled Fusion 360 view of a straight curtain-rod connector',
          caption: 'Straight connector modeled from the existing component.',
          size: 'medium',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/HangerTube2.png',
          alt: 'Side view of the completed straight curtain-rod connector',
          caption:
            'Completed straight connector with the required mounting features.',
          size: 'medium',
          align: 'center',
        },
      ],
    },
  ],
},
// Post 2: Fusion Tutorials
{
  slug: 'summer-fusion-360-modeling-practice',
  title: 'Maintaining My CAD Skills Through Build-Along Projects',
  date: '2026-07-26',
  tags: ['CAD', 'Fusion 360', 'Mechanical Design', 'Skill Development'],

  preview:
    'To keep developing my 3D-modeling skills over the summer, I completed several mechanical design build-alongs and picked up new Fusion 360 techniques for future projects.',

  thumbnail: '/portfolio/images/Log/CarPart1.png',

  heroImage: '/portfolio/images/Log/CarPart1.png',

  sections: [
    {
      heading: 'Summer CAD Practice',

      body:
        'I wanted to maintain and expand my 3D-modeling skills over the summer, so I began looking for tutorials and smaller projects that would let me practice working with more complex geometry. I particularly enjoyed the build-alongs on Brad Tallis’s YouTube channel. Following these projects introduced me to several new Fusion 360 techniques that I plan to use in future designs.',
    },

    {
      heading: 'Mechanical Modeling Exercises',

      body:
        'These exercises involved building detailed mechanical components from the ground up. The models gave me practice combining circular patterns, lofts, ribs, fillets, mounting features, threaded holes, and repeated geometry within a single part. They were also useful exercises in planning the order of features so that increasingly detailed models remained organized and editable.',

      images: [
        {
          src: '/portfolio/images/Log/CarPart1.png',
          alt: 'Front view of a mechanical housing modeled in Fusion 360',
          caption:
            'Mechanical housing exercise featuring multiple flanges, mounting holes, ribs, and threaded connections.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/CarPart2.png',
          alt: 'Angled view of a mechanical housing modeled in Fusion 360',
          caption:
            'A second view showing the housing’s intersecting cylindrical features and mounting geometry.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/FlangeMount1.png',
          alt: 'Top view of a flange mount modeled in Fusion 360',
          caption:
            'Flange-mount exercise incorporating repeated openings, mounting arms, and layered geometry.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/FlangeMount2.png',
          alt: 'Bottom view of a flange mount modeled in Fusion 360',
          caption:
            'The opposite side of the flange mount, showing the circular pattern and transitions between features.',
          size: 'large',
          align: 'center',
        },
      ],
    },
  ],
},
// Post 3: Screwdriver case
{
  slug: 'rebuilding-a-precision-screwdriver-set',
  title: 'Rebuilding an Old Precision Screwdriver Set',
  date: '2026-08-17',
  tags: ['3D Printing', 'Fusion 360', 'Tool Design', 'Design Iteration'],

  preview:
    'After the handle and case of an old precision screwdriver set failed, I reused the remaining bits to design a new handle and fitted storage insert.',

  thumbnail: '/portfolio/images/Log/ScrewDriverCase.png',

  heroImage: '/portfolio/images/Log/ScrewDriverCase.png',

  sections: [
    {
      heading: 'Salvaging an Old Tool Set',

      body:
        'I had an old precision screwdriver set with a bit permanently stuck in the handle and a broken clasp on its case. After spending some time debating whether to modify the original case—and even more time trying unsuccessfully to remove the stuck bit—I decided to discard the damaged pieces and keep the usable bits. Luckily, the set included an extender that still fit the bits and could serve as the core of a replacement screwdriver.',
    },

    {
      heading: 'Designing a New Handle',

      body:
        'I designed a new handle in Fusion 360, using some of the modeling techniques I had recently learned from Brad Tallis’s tutorials. The main consideration was creating enough clearance for the metal extender while still achieving a secure fit. After printing the handle, I carefully tapped the extender into its central opening to create a tight mechanical connection. The resulting tool preserved the useful part of the original screwdriver while providing a completely new grip.',

      images: [
        {
          src: '/portfolio/images/Log/ScrewdriverHandle.png',
          alt: 'Fusion 360 model of a replacement precision screwdriver handle',
          caption:
            'The replacement handle was designed around the original metal bit extender.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/ScrewdriverHandleFront.png',
          alt: 'Front view of the opening in the replacement screwdriver handle',
          caption:
            'The central opening was sized to create a tight fit with the extender.',
          size: 'medium',
          align: 'center',
        },
      ],
    },

    {
      heading: 'Creating and Refining the Case Insert',

      body:
        'For storage, I selected a case on MakerWorld with enough length and height for the screwdriver and bits, then designed the internal insert myself. I traced the inside profile of the case in Fusion 360 to create a close-fitting base and cut out spaces for the screwdriver and the cylindrical bit holders retained from the original set. The first version fit inside the case, but I had overlooked an important detail: because the tools were no longer held with snap fits, everything fell out of the insert as soon as I closed and moved the box. After adding a few small retention features and refining the layout, I had a functional tool set that I could easily grab when maintaining my printer or working on other projects.',

      images: [
        {
          src: '/portfolio/images/Log/ScrewdriverCaseBlock.png',
          alt: 'Initial solid block modeled to match the inside of the screwdriver case',
          caption:
            'The insert began as a solid block traced from the internal profile of the selected case.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/ScrewdriverCaseInsert.png',
          alt: 'Initial screwdriver case insert with spaces for the handle and bits',
          caption:
            'The initial insert included cutouts for the new handle and the original bit holders.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/ScrewdriverCaseInsert2.png',
          alt: 'Revised screwdriver case insert with added retention features',
          caption:
            'The revised insert added features to keep the tools from falling out when the case was moved.',
          size: 'large',
          align: 'center',
        },
        {
          src: '/portfolio/images/Log/ScrewDriverCase.png',
          alt: 'Completed precision screwdriver set arranged inside its new case',
          caption:
            'The completed case provides compact storage for the replacement handle and salvaged bits.',
          size: 'large',
          align: 'center',
        },
      ],
    },
  ],
},


];

// ============================================================
// Helpers
// ============================================================

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getSortedPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
