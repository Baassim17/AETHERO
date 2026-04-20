import type { Article } from '@/types';

export const RESEARCH_PAPERS: Article[] = [
  {
    slug: "self-supervised-locomotion",
    title: "Self-Supervised Locomotion in Microgravity",
    category: "Robotics",
    date: "Mar 2026",
    excerpt: "Exploring autonomous movement strategies in zero-gravity environments. A comprehensive study on embodied AI adaptation.",
    image: "/images/article_neural.webp",
    content: [
      { type: 'heading', text: "The Microgravity Challenge" },
      { type: 'paragraph', text: "Traditional robotic locomotion relies heavily on the constant downward force of Earth's gravity for traction and balance. In microgravity environments, such as orbital stations or deep-space transit vehicles, these conventional paradigms fail entirely." },
      { type: 'heading', text: "Self-Supervised Adaptation" },
      { type: 'paragraph', text: "Our research demonstrates a novel self-supervised learning framework that enables robots to autonomously discover and refine new movement strategies without human intervention. By simulating microgravity constraints within our Atlas OS, agents learn to leverage ambient structures for momentum transfer." },
      { type: 'image', url: "/images/article_neural.webp" },
    ]
  },
  {
    slug: "neural-architectures-radiation",
    title: "Neural Architectures for Radiation-Dense Zones",
    category: "Materials Science",
    date: "Feb 2026",
    excerpt: "Designing resilient neural networks that maintain structural integrity in high-radiation environments.",
    image: "/images/radiation_hardening.webp",
    content: [
      { type: 'heading', text: "Beyond Silicon Limits" },
      { type: 'paragraph', text: "Ionizing radiation presents a critical failure point for conventional computing architectures, causing bit flips and catastrophic system failures. This paper details our approach to integrating radiation-hardened materials directly with specialized neural network topologies." },
      { type: 'heading', text: "Redundant Topologies" },
      { type: 'paragraph', text: "By distributing critical decision-making processes across redundant, physically separated subnetworks, we ensure continuous operation even during high-energy particle strikes. Our novel error-correction layer operates at the intersection of hardware and software." },
      { type: 'image', url: "/images/radiation_hardening.webp" },
    ]
  },
  {
    slug: "swarm-intelligence-deep-sea",
    title: "Distributed Swarm Intelligence in Deep-Sea Mining",
    category: "AI",
    date: "Dec 2025",
    excerpt: "Coordinating multi-agent systems for autonomous resource extraction in the abyssal zone.",
    image: "/images/swarm_intelligence.webp",
    content: [
      { type: 'heading', text: "The Abyssal Frontier" },
      { type: 'paragraph', text: "Deep-sea resource extraction presents unique challenges: immense hydrostatic pressure, zero visibility, and total communications blackout. Operating in these environments requires moving away from centralized control toward distributed swarm intelligence." },
      { type: 'heading', text: "Acoustic Mesh Networking" },
      { type: 'paragraph', text: "Our swarm algorithms utilize low-frequency acoustic mesh networking to coordinate dozens of autonomous agents simultaneously. This distributed approach ensures that the failure of any single unit does not compromise the overall mission objectives." },
      { type: 'image', url: "/images/swarm_intelligence.webp" },
    ]
  },
  {
    slug: "energy-recovery-actuators",
    title: "Energy Recovery from High-Torque Actuators",
    category: "Hardware",
    date: "Oct 2025",
    excerpt: "Maximizing operational endurance through regenerative braking in heavy-duty robotics.",
    image: "/images/solid_state_actuator.webp",
    content: [
      { type: 'heading', text: "The Endurance Bottleneck" },
      { type: 'paragraph', text: "Power density remains one of the primary limiting factors for untethered industrial robotics. High-torque maneuvers draw significant current, rapidly depleting onboard energy reserves and limiting deployment duration." },
      { type: 'heading', text: "Regenerative Systems" },
      { type: 'paragraph', text: "This research details our new solid-state actuator design, which incorporates high-efficiency regenerative braking capabilities. By capturing kinetic energy during deceleration phases, we have successfully increased operational endurance by up to 34% in standard industrial tasks." },
      { type: 'image', url: "/images/solid_state_actuator.webp" },
    ]
  }
];

export function getResearchBySlug(slug: string): Article | undefined {
  return RESEARCH_PAPERS.find(paper => paper.slug === slug);
}
