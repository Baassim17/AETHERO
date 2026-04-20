export interface JobRole {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export const OPEN_ROLES: JobRole[] = [
  {
    slug: "senior-mechatronics-engineer",
    title: "Senior Mechatronics Engineer",
    department: "Hardware",
    location: "San Francisco, CA",
    type: "Full-Time",
    description: "As a Senior Mechatronics Engineer, you will be responsible for the design, development, and integration of cutting-edge electromechanical systems for the Titan chassis. You will work closely with the software and materials teams to push the boundaries of what is physically possible in high-stress environments.",
    responsibilities: [
      "Design and prototype advanced actuator systems and high-density power delivery mechanisms.",
      "Integrate sensor arrays (LiDAR, tactile, thermal) seamlessly into the chassis architecture.",
      "Conduct rigorous lifecycle testing under extreme environmental conditions (pressure, radiation, temperature).",
      "Collaborate with the Atlas OS team to ensure hardware-software co-design efficiency."
    ],
    requirements: [
      "BS/MS in Mechanical Engineering, Electrical Engineering, Mechatronics, or related field.",
      "5+ years of experience in robotics, aerospace, or automotive hardware design.",
      "Proficiency in CAD software (SolidWorks, NX) and FEA analysis.",
      "Experience with rapid prototyping and working with machine shops.",
      "Strong understanding of control theory and embedded systems."
    ]
  },
  {
    slug: "machine-learning-researcher-perception",
    title: "Machine Learning Researcher (Perception)",
    department: "Software",
    location: "London, UK / Remote",
    type: "Full-Time",
    description: "Join the core Atlas OS team to develop the next generation of spatial awareness and perception models. You will be building neural architectures that allow our robots to understand, map, and interact with completely unstructured environments with zero human intervention.",
    responsibilities: [
      "Research and deploy state-of-the-art computer vision and sensor fusion models (LiDAR, optical, acoustic).",
      "Optimize neural networks for real-time inference on edge compute hardware with strict power budgets.",
      "Develop self-supervised learning pipelines that allow robots to adapt to novel scenarios post-deployment.",
      "Publish findings and contribute to the broader robotics AI community."
    ],
    requirements: [
      "PhD or equivalent experience in Computer Science, AI, Robotics, or a related field.",
      "Deep expertise in PyTorch or JAX and modern neural network architectures (Transformers, NeRFs).",
      "Proven track record of deploying machine learning models to physical hardware.",
      "Strong C++ and Python programming skills.",
      "Experience with SLAM and spatial computing is highly preferred."
    ]
  },
  {
    slug: "embedded-systems-architect",
    title: "Embedded Systems Architect",
    department: "Architecture",
    location: "San Francisco, CA",
    type: "Full-Time",
    description: "The Embedded Systems Architect will own the low-level nervous system of Aether robots. You will be designing the firmware and microcontrollers that translate high-level Atlas OS commands into precise, microsecond-latency physical actions.",
    responsibilities: [
      "Architect and implement the RTOS (Real-Time Operating System) layer across distributed microcontrollers.",
      "Design high-bandwidth, fault-tolerant communication buses (CAN, EtherCAT) between joints and sensors.",
      "Implement hardware-level safety constraints and redundant fallback systems for mission-critical operations.",
      "Work with the hardware team to select and qualify radiation-hardened components."
    ],
    requirements: [
      "BS/MS in Computer Engineering, Electrical Engineering, or Computer Science.",
      "7+ years of experience in embedded software development for safety-critical systems.",
      "Expert-level proficiency in C/C++ and bare-metal programming.",
      "Deep understanding of RTOS concepts, memory management, and hardware interfaces.",
      "Experience in robotics, medical devices, or aerospace is a strong plus."
    ]
  },
  {
    slug: "lead-materials-scientist",
    title: "Lead Materials Scientist",
    department: "R&D",
    location: "Berlin, DE",
    type: "Full-Time",
    description: "Aether is pioneering new materials to survive where humans cannot. As the Lead Materials Scientist, you will spearhead the research and development of radiation-shielding polymers, pressure-resistant composites, and next-generation thermal dissipators.",
    responsibilities: [
      "Develop and qualify novel materials for extreme environments (high radiation, deep sea, high temperature).",
      "Lead testing campaigns at external partner facilities (e.g., particle accelerators, hyperbaric chambers).",
      "Collaborate with mechanical engineers to integrate new materials into the Titan chassis without compromising weight or mobility.",
      "Manage relationships with specialized material suppliers and fabrication partners."
    ],
    requirements: [
      "PhD in Materials Science, Chemical Engineering, or a closely related field.",
      "5+ years of industry experience in advanced materials research and application.",
      "Expertise in polymer science, composites, and metallurgy.",
      "Familiarity with radiation hardening techniques or deep-sea pressure vessels is highly desirable.",
      "Strong analytical and problem-solving skills."
    ]
  },
  {
    slug: "general-application",
    title: "General Application",
    department: "Any",
    location: "Global / Remote",
    type: "Full-Time",
    description: "Don't see a role that fits your exact profile? We are always looking for non-conformist talent. If you are an exceptional engineer, scientist, or visionary who can help us build the embodied workforce of the future, we want to hear from you.",
    responsibilities: [
      "Define your own role.",
      "Solve the hardest problems you can find.",
      "Push the boundaries of what is possible."
    ],
    requirements: [
      "An exceptional portfolio of past work or research.",
      "A demonstrated ability to solve impossible problems.",
      "A deep passion for the future of autonomous robotics."
    ]
  }
];

export function getJobBySlug(slug: string): JobRole | undefined {
  return OPEN_ROLES.find(job => job.slug === slug);
}
