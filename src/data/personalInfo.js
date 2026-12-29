import profileCutout from '../components/ui/NewSunglassesProfile.png';
import { Layout, Layers, Linkedin, Github, Twitter, Instagram } from 'lucide-react';
import { FaDiscord } from 'react-icons/fa';

export const personalInfo = {
  name: "Gourav Verma",
  title: "Aspiring Software Engineer",
  titles: [
    "Aspiring Software Engineer",
    "Frontend Developer",
    "AI / ML Enthusiast"
  ],
  tagline: "Turning curiosity into code.",
  bio: "Building fast full-stack web apps, AI/ML solutions, and scalable backend systems with clean design.",
  availability: "Open for Projects & Collaborations",
  replyNote: "I usually reply within a day.",
  email: "gverma.developer@gmail.com",
  profileImage: profileCutout,
  // To use Google Drive: Paste your link inside the quotes below
  // To use local PDF: import resume from '../components/ui/resume.pdf' above and replace the string with resume
  resume: "https://drive.google.com/file/d/10j3a--QMg1TYX7diqZYsKIpRZ6_3DuJW/view?usp=drivesdk"
};

export const about = {
  summary: "I’m Gourav Verma, a Computer Science student at USICT, GGSIPU building full-stack web apps, AI/ML solutions, and scalable backend systems—turning hard engineering problems into fast, minimal digital products.",
  intro: "I am a B.Tech student in Computer Science and Engineering at USICT, GGSIPU. I love exploring new technologies and solving problems that challenge me.",
  background: "I have been building a strong foundation in programming, algorithms, and software development, and enjoy applying what I learn through projects and hands-on workshops.",
  interests: "I am fascinated by Artificial Intelligence and machine learning, and love experimenting with ideas that could turn into real-world solutions.",
  careerGoals: "I aspire to build a career in AI and software development, working on innovative projects that make a difference while constantly learning and growing."
};

export const services = [
  {
    id: 'website-development',
    index: '01 / Service',
    title: 'Website Development',
    description:
      'Fast, responsive landing pages, portfolios, and modern frontend experiences built with React, Tailwind CSS, and smooth scroll-driven interactions.',
    highlights: ['Responsive UI', 'Smooth Animations', 'SEO & Performance'],
    visual: 'wireframe',
    icon: Layout
  },
  {
    id: 'fullstack-apps',
    index: '02 / Service',
    title: 'Full-Stack Web Apps',
    description:
      'Complete end-to-end web applications combining polished frontends, scalable backends, and continuous management.',
    highlights: ['End-to-End Build', 'Long-Term Support'],
    visual: 'fullstack',
    icon: Layers
  }
];

export const social = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/gaurav-verma-developer/", icon: Linkedin },
  { name: "GitHub", url: "https://github.com/gouravverma23", icon: Github },
  { name: "Twitter", url: "https://twitter.com/gverma_dev", icon: Twitter },
  { name: "Instagram", url: "https://instagram.com/_gaurav_vermaaa_", icon: Instagram },
  { name: "Discord", url: "https://discord.com/users/1479012535540645938", icon: FaDiscord }
];
