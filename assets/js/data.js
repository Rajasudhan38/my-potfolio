/**
 * Portfolio Data Configuration for T. RAJASUDHAN
 * -------------------------------------------------------------------------
 * Edit this file directly to permanently update your portfolio content,
 * skills, or projects. Changes made using the interactive UI buttons
 * ("Add Project", "Manage Skills", "Upload Photo") are saved in your
 * browser's localStorage. You can click "Export data.js" in the footer
 * (or inside the Skills/Projects panels) to download an updated copy of
 * this file with all your edits included.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "T. RAJASUDHAN",
    shortName: "Rajasudhan",
    greeting: "Hello, I'm Rajasudhan",
    subtitle: "Mechanical Engineering Student | Future Engineer",
    role: "First-Year B.E. Mechanical Engineering Student",
    college: "KPR Institute of Engineering and Technology, Coimbatore",
    collegeShort: "KPRIET, Coimbatore",
    department: "Mechanical Engineering",
    academicYear: "2026–2030",
    location: "Coimbatore, Tamil Nadu",
    phone: "+91 80980 38940",
    email: "Rajasudhan1855@gmail.com",
    linkedin: "https://linkedin.com/in/rajasudhan",
    linkedinLabel: "linkedin.com/in/rajasudhan",
    // Set this to "assets/images/profile.jpg" after adding your photo file,
    // or click the photo frame on the site to upload one directly.
    photoUrl: "",
    intro:
      "Passionate first-year B.E. Mechanical Engineering student at KPR Institute of Engineering and Technology, Coimbatore. Driven by curiosity in engineering design, sustainable technologies, and hands-on problem solving to build purposeful solutions for tomorrow."
  },

  about: {
    lead:
      "I am a first-year B.E. Mechanical Engineering student at KPR Institute of Engineering and Technology, Coimbatore (2026–2030), building a strong foundation in core engineering fundamentals, analytical thinking, and practical fabrication.",
    paragraphs: [
      "What draws me to mechanical engineering is the opportunity to turn abstract concepts into tangible, reliable systems that improve everyday life. I enjoy exploring how things work, breaking down complex problems into clear steps, and collaborating with peers on campus initiatives and expos.",
      "As I progress through my degree, I am actively focusing on engineering design, sustainable technologies, creative problem-solving, and innovation—combining classroom theory with real-world prototyping and continuous skill development."
    ],
    pillars: [
      {
        id: "design",
        code: "01",
        title: "Engineering Design",
        description:
          "Translating functional ideas into structured mechanical concepts, clear technical drawings, and practical assemblies."
      },
      {
        id: "sustainable",
        code: "02",
        title: "Sustainable Technologies",
        description:
          "Exploring energy-efficient systems, responsible material choices, and clean engineering solutions for a better future."
      },
      {
        id: "problem-solving",
        code: "03",
        title: "Problem-Solving",
        description:
          "Approaching technical challenges with structured reasoning, curiosity, and a willingness to test and refine solutions."
      },
      {
        id: "innovation",
        code: "04",
        title: "Innovation",
        description:
          "Staying open to modern tools, multidisciplinary teamwork, and emerging trends that push mechanical engineering forward."
      }
    ]
  },

  education: [
    {
      period: "2026–2030",
      status: "Current",
      degree: "B.E. Mechanical Engineering",
      institution: "KPR Institute of Engineering and Technology",
      location: "Coimbatore",
      meta: "Department of Mechanical Engineering · First Year",
      scoreLabel: "In Progress",
      scoreValue: "2026–2030",
      description:
        "Pursuing undergraduate studies in Mechanical Engineering with growing interests in engineering design, sustainable technologies, hands-on prototyping, and student project expos."
    },
    {
      period: "2026",
      status: "Completed",
      degree: "Class XII (Higher Secondary)",
      institution: "SRV Innovative Senior Secondary School",
      location: "Namakkal",
      meta: "Board: CBSE",
      scoreLabel: "Score",
      scoreValue: "66%",
      description:
        "Completed higher secondary education under the CBSE curriculum, building core foundations in mathematics, physics, and analytical problem-solving."
    },
    {
      period: "2024",
      status: "Completed",
      degree: "Class X (Secondary School)",
      institution: "SRV Innovative Senior Secondary School",
      location: "Namakkal",
      meta: "Board: State Board",
      scoreLabel: "Score",
      scoreValue: "60%",
      description:
        "Completed secondary schooling with strong participation in academics and inter-school sports activities."
    }
  ],

  /**
   * Technical Skills — Editable Placeholders
   * Feel free to rename, update levels (0–100), set isPlaceholder: false,
   * or add new items directly from the website's "Manage Skills" panel.
   */
  skills: [
    {
      id: "skill-1",
      name: "CAD & 3D Modeling (Placeholder)",
      category: "CAD & Design",
      level: 45,
      note: "e.g., AutoCAD, SolidWorks, Fusion 360 — update as you learn",
      isPlaceholder: true
    },
    {
      id: "skill-2",
      name: "Engineering Drawing (Placeholder)",
      category: "CAD & Design",
      level: 55,
      note: "Orthographic views, dimensioning & technical sketching",
      isPlaceholder: true
    },
    {
      id: "skill-3",
      name: "Workshop & Fabrication (Placeholder)",
      category: "Manufacturing",
      level: 40,
      note: "e.g., Lathe, welding, fitting, sheet metal & 3D printing",
      isPlaceholder: true
    },
    {
      id: "skill-4",
      name: "Material Science Basics (Placeholder)",
      category: "Manufacturing",
      level: 40,
      note: "Add metals, polymers, or composites topics completed",
      isPlaceholder: true
    },
    {
      id: "skill-5",
      name: "Simulation & Analysis (Placeholder)",
      category: "Tools & Software",
      level: 30,
      note: "e.g., ANSYS, MATLAB, or spreadsheet modeling",
      isPlaceholder: true
    },
    {
      id: "skill-6",
      name: "MS Office & Documentation (Placeholder)",
      category: "Tools & Software",
      level: 65,
      note: "Excel data tracking, technical reports & presentations",
      isPlaceholder: true
    },
    {
      id: "skill-7",
      name: "Programming Fundamentals (Placeholder)",
      category: "Programming",
      level: 35,
      note: "e.g., Python, C programming, or Arduino basics",
      isPlaceholder: true
    },
    {
      id: "skill-8",
      name: "Problem-Solving & Teamwork",
      category: "Core Strengths",
      level: 80,
      note: "Analytical mindset, collaboration & project expo readiness",
      isPlaceholder: false
    }
  ],

  /**
   * Projects — Add more projects anytime using the "+ Add Project" button
   * on the website or by appending a new object to this array.
   */
  projects: [
    {
      id: "project-expo-2026",
      title: "Project Expo 2026 – KPRIET",
      category: "Campus Expo",
      year: "2026",
      status: "Featured",
      image: "assets/images/project-expo-2026.jpg",
      shortDescription:
        "Showcased at KPR Institute of Engineering and Technology's Project Expo 2026 — exploring practical mechanical engineering concepts, teamwork, and solution-driven design.",
      fullDescription:
        "Participated in Project Expo 2026 at KPR Institute of Engineering and Technology, Coimbatore. This project slot is ready for you to add your exact project title, problem statement, working principle, materials used, and key outcomes from the exhibition.",
      highlights: [
        "Presented during Project Expo 2026 at KPRIET, Coimbatore",
        "Focused on practical engineering design and collaborative problem-solving",
        "Editable template — update with your specific prototype photos, specs, and results"
      ],
      tags: ["Project Expo 2026", "KPRIET", "Mechanical Design", "Prototyping"],
      link: "",
      isPlaceholder: false
    },
    {
      id: "sustainable-concept-slot",
      title: "Sustainable Tech Concept (Editable)",
      category: "Sustainability",
      year: "Upcoming",
      status: "Placeholder",
      image: "assets/images/project-sustainable.jpg",
      shortDescription:
        "Placeholder slot for an upcoming sustainable technology or energy-efficiency project. Click 'View Project' to inspect or replace it with your own work.",
      fullDescription:
        "Reserve this card for a future renewable energy, waste-reduction, or energy-efficiency project you build during your B.E. Mechanical Engineering program. You can edit this card or add brand-new projects anytime using the '+ Add Project' button.",
      highlights: [
        "Ideal for green energy or sustainable engineering concepts",
        "Add problem statement, materials, sketches, and performance data",
        "Use the Edit button inside this modal to customize immediately"
      ],
      tags: ["Sustainability", "Concept", "Placeholder"],
      link: "",
      isPlaceholder: true
    },
    {
      id: "cad-mechanism-slot",
      title: "CAD & Mechanism Study (Editable)",
      category: "CAD & Design",
      year: "Upcoming",
      status: "Placeholder",
      image: "assets/images/project-cad-design.jpg",
      shortDescription:
        "Placeholder slot for a CAD modeling, gear assembly, or mechanical drafting project. Easily swap in your own renders, drawings, and project links.",
      fullDescription:
        "Use this space to showcase CAD assemblies, 3D-printed parts, linkage designs, or engineering graphics assignments. Replace the placeholder title, description, tags, and image directly from the portfolio UI.",
      highlights: [
        "Showcase SolidWorks, AutoCAD, or Fusion 360 models",
        "Attach GitHub, GrabCAD, Drive, or demo links",
        "Automatically saves your updates in the browser"
      ],
      tags: ["CAD Modeling", "Mechanism", "Placeholder"],
      link: "",
      isPlaceholder: true
    }
  ],

  sports: [
    {
      id: "inter-school-cricket",
      title: "Inter-School Cricket Tournament",
      badge: "Participant",
      category: "Competitive Sport",
      period: "School Level",
      description:
        "Represented my school in the Inter-School Cricket Tournament, building composure under pressure, match strategy, mutual trust, and strong team coordination.",
      traits: ["Teamwork", "Match Strategy", "Discipline"]
    },
    {
      id: "recreational-cricket",
      title: "Cricket",
      badge: "Recreational Player",
      category: "Active Lifestyle",
      period: "Ongoing",
      description:
        "Passionate recreational cricket player who enjoys regular practice and friendly matches — staying physically active, focused, and energized alongside academic life.",
      traits: ["Fitness", "Consistency", "Sportsmanship"]
    }
  ]
};
