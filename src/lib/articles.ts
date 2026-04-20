export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  content: {
    type: 'paragraph' | 'heading' | 'image' | 'list';
    text?: string;
    url?: string;
    items?: string[];
  }[];
}

export const ARTICLES: Article[] = [
  {
    slug: "future-of-autonomous-dismantling",
    title: "Deployed in Fukushima Cleanup Operations",
    category: "Case Study",
    date: "April 12, 2026",
    excerpt: "How Aether Robotics is revolutionizing nuclear decommissioning with radiation-hardened continuous intelligence. A deep dive into the engineering constraints and sovereign deployment capabilities.",
    image: "/images/article_nuclear.webp",
    content: [
      { type: 'heading', text: "The Nuclear Challenge" },
      { type: 'paragraph', text: "Nuclear decommissioning is one of the most hazardous tasks humans face today. High radiation levels, unstructured environments, and the need for extreme precision make it a perfect candidate for autonomous robotics. At Aether, we've developed the first radiation-hardened humanoid platform capable of independent decision-making in these lethal zones." },
      { type: 'heading', text: "Radiation-Hardened Intelligence" },
      { type: 'paragraph', text: "The Atlas OS is specifically tuned to handle the 'bit-flip' challenges of high-radiation environments. By utilizing redundant neural architectures and specialized hardware-level error correction, we ensure our robots maintain a 100% uptime, even in sites like Fukushima where conventional electronics often fail within hours." },
      { type: 'image', url: "/images/article_nuclear.webp" },
      { type: 'heading', text: "Operational Outcomes" },
      { type: 'list', items: [
        "98% reduction in human radiation exposure",
        "300% increase in material sorting efficiency",
        "Full autonomous mapping of contaminated zones",
      ]},
    ]
  },
  {
    slug: "designing-for-4000-meters",
    title: "Designing for 4000 Meters Below Sea Level",
    category: "Engineering",
    date: "March 28, 2026",
    excerpt: "The engineering challenges and breakthrough solutions of the Titan Chassis's hydrostatic pressure resistance.",
    image: "/images/article_deepsea.webp",
    content: [
      { type: 'heading', text: "Under Extreme Pressure" },
      { type: 'paragraph', text: "At 4,000 meters deep, the hydrostatic pressure is roughly 400 times that of sea level. Designing a humanoid robot that can not only survive but also perform delicate manual tasks in these conditions requires a complete rethinking of mechatronics." },
      { type: 'heading', text: "Hydrostatic Resilience" },
      { type: 'paragraph', text: "Our Titan chassis utilizes a patent-pending liquid-compensated joint system. Instead of fighting the pressure with heavy, thick-walled compartments, we use specialized non-conductive fluids to equalize pressure throughout the robotic frame, allowing for fluid, agile movement even at the floor of the North Atlantic." },
      { type: 'image', url: "/images/article_deepsea.webp" },
    ]
  },
  {
    slug: "atlas-os-neural-networks",
    title: "Atlas OS: Neural Networks in Unstructured Domains",
    category: "Software",
    date: "March 15, 2026",
    excerpt: "Moving beyond pre-programmed pathways towards true robotic autonomy.",
    image: "/images/article_neural.webp",
    content: [
      { type: 'heading', text: "Beyond the Controlled Factory" },
      { type: 'paragraph', text: "Most industrial robots operate in highly controlled, static environments. Aether robots are designed for the opposite: the unstructured, unpredictable real world. This requires a neural architecture that doesn't just recognize patterns, but understands physical causality." },
      { type: 'heading', text: "Continuous Learning" },
      { type: 'paragraph', text: "Atlas OS utilizes Transformer-based world models to predict the outcomes of its physical interactions. If a robot encounters a new obstacle or a different material, it can run millions of internal simulations in milliseconds to determine the safest and most efficient path forward." },
      { type: 'image', url: "/images/article_neural.webp" },
    ]
  },
  {
    slug: "why-humanoid",
    title: "Why Humanoid? The Case for Anthromorphic Forms",
    category: "Design",
    date: "February 04, 2026",
    excerpt: "Exploring the versatility of human-like robotic forms in human-centric industrial environments.",
    image: "/images/article_humanoid.webp",
    content: [
      { type: 'heading', text: "The Human-Built World" },
      { type: 'paragraph', text: "We didn't choose the humanoid form for aesthetic reasons. We chose it because the industrial world was built by humans, for humans. From stairs and doorways to ladders and valves, the most versatile tool for interacting with our infrastructure is the human form." },
      { type: 'heading', text: "Bipedal Advantage" },
      { type: 'paragraph', text: "Wheeled robots are efficient on flat factory floors, but they fail at the first step or debris pile. Our bipedal locomotion system, powered by the Atlas OS, allows Aether robots to traverse disaster sites, climb industrial scaffolding, and step over obstacles with the same agility as an elite human technician." },
    ]
  },
  {
    slug: "solid-state-actuators",
    title: "Advancements in Solid-State Actuators",
    category: "Hardware",
    date: "April 2026",
    excerpt: "How Aether's proprietary actuator design enables higher torque-to-weight ratios than traditional hydraulics.",
    image: "/images/solid_state_actuator.webp",
    content: [
      { type: 'heading', text: "The End of Hydraulics" },
      { type: 'paragraph', text: "Traditional high-power robots rely on bulky, leak-prone hydraulic systems. Aether is moving the industry toward a solid-state future. Our newly developed magnetostrictive actuators provide the power of hydraulics with the precision and cleanliness of electric motors." },
      { type: 'heading', text: "Precision at Scale" },
      { type: 'paragraph', text: "By using advanced materials that change shape in response to magnetic fields, we can achieve micron-level precision even when lifting hundreds of kilograms. This tech is what allows our robots to handle heavy industrial debris and delicate laboratory glassware in the same mission." },
    ]
  },
  {
    slug: "swarm-intelligence-subterranean",
    title: "Swarm Intelligence in Subterranean Domains",
    category: "Software",
    date: "March 2026",
    excerpt: "Coordinating multi-robot deployments in communications-denied underground environments.",
    image: "/images/swarm_intelligence.webp",
    content: [
      { type: 'heading', text: "The Dark Below" },
      { type: 'paragraph', text: "In deep mining or tunnel collapse scenarios, GPS and wireless communications are non-existent. Our robots use decentralized swarm intelligence to coordinate their search and rescue efforts without needing a central server or external signal." },
      { type: 'heading', text: "Mesh Autonomy" },
      { type: 'paragraph', text: "Each Aether unit acts as a node in a dynamic mesh network. As they explore deep into subterranean structures, they pass data back through the chain, ensuring that even the deepest robot is contributing to the shared map of the environment." },
    ]
  },
  {
    slug: "radiation-hardening",
    title: "Radiation Hardening: The Next Frontier",
    category: "Engineering",
    date: "February 2026",
    excerpt: "A technical look at the materials and shielding that allow Aether robots to operate inside nuclear reactors.",
    image: "/images/radiation_hardening.webp",
    content: [
      { type: 'heading', text: "Silicon's Greatest Enemy" },
      { type: 'paragraph', text: "High-energy particles in nuclear environments can strip electrons from silicon chips, causing instantaneous system failures. Protecting a robot's 'brain' in these zones requires more than just lead lining." },
      { type: 'heading', text: "Material Innovation" },
      { type: 'paragraph', text: "We've integrated gallium nitride (GaN) power systems and specialized boron-infused shielding into the robotic chassis. These materials are far more resistant to ionizing radiation than standard silicon, allowing our robots to remain operational for years in environments that would fry a standard laptop in minutes." },
    ]
  },
  {
    slug: "series-b-funding",
    title: "Aether Robotics raises $150M Series B",
    category: "Company",
    date: "January 2026",
    excerpt: "Fueling the expansion of our manufacturing facilities and accelerating our mission to deploy a thousand robots by 2027.",
    image: "/images/article_humanoid.webp",
    content: [
      { type: 'heading', text: "Fueling the Future" },
      { type: 'paragraph', text: "Aether Robotics is proud to announce a $150M Series B funding round, led by Vanguard Ventures with participation from Global Insight Partners. This capital will be used to scale our deployment capabilities and open our new 'Gigafactory' for robotic production." },
      { type: 'heading', text: "Scaling the Vanguard" },
      { type: 'paragraph', text: "With this investment, we will accelerate our R&D into extreme-environment endurance and double our engineering team across our San Francisco and London offices. Our goal is clear: to be the primary provider of autonomous labor for every hazardous industrial site on Earth." },
    ]
  }
];

export function getArticleBySlug(slug: string) {
  return ARTICLES.find(article => article.slug === slug);
}
