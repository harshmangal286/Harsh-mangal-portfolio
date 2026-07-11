/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, SkillCategory, Certification, Achievement, Testimonial, TechLogos } from './types';

export const personalInfo = {
  name: 'Harsh Mangal',
  role: 'AI Engineer & Cloud Architect',
  tagline: 'Building AI-powered products that solve real-world problems.',
  bio: 'I am a Computer Science Engineering student specializing in Artificial Intelligence. I enjoy building AI applications, scalable web platforms, cloud-native solutions, and developer tools. My interests include Generative AI, LLMs, AWS Cloud, Backend Engineering, and Product Development.',
  resumeUrl: '#', // In production, this can point to a file or GDrive link
  githubUrl: 'https://github.com/harshmangal286',
  linkedinUrl: 'https://linkedin.com/in/harshmangal',
  email: 'harshmangal286@gmail.com',
  location: 'Indore, India',
  profileImage: 'https://picsum.photos/seed/harshmangal/400/400',
  titles: ['AI Engineer', 'Cloud Enthusiast', 'AWS Student Builder Campus Leader', 'Full Stack Developer']
};

export const projects: Project[] = [
  {
    id: 'ai-document-summarizer',
    title: 'AI Document Summarizer',
    description: 'An advanced document summarization and insights platform utilizing LLMs to extract key takeaways, action items, and structural themes from complex documents.',
    problem: 'Manual analysis of lengthy PDFs, academic papers, and multi-page corporate reports is extremely time-consuming, resulting in information overload and delayed insights.',
    solution: 'Engineered a chunking and vector embeddings pipeline with semantic overlap, orchestrated using modern LLMs to generate structured hierarchical summaries, combined with interactive semantic search and question-answering over documents.',
    techStack: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'Gemini API', 'Pinecone'],
    features: ['Hierarchical recursive summarization', 'Semantic document Q&A chatbot', 'Automated citation and source mapping', 'Exportable executive briefs (PDF/Markdown)'],
    githubUrl: 'https://github.com/harshmangal286/ai-document-summarizer',
    liveUrl: 'https://ai-summarizer.demo.dev',
    imageUrl: 'https://picsum.photos/seed/summarizer/800/500',
    category: 'AI/ML'
  },
  {
    id: 'background-remover',
    title: 'Precision AI Background Remover',
    description: 'A high-performance client-side utility leveraging computer vision models to perform pixel-precise subject isolation and background removal instantly in the browser.',
    problem: 'Traditional background removal methods require heavy desktop editing software or slow, expensive, and privacy-invasive server-side API processing.',
    solution: 'Implemented a WASM-accelerated WebGL inference pipeline utilizing lightweight neural segmentation models. Image processing occurs entirely client-side, achieving zero server cost and maximum privacy.',
    techStack: ['React', 'TypeScript', 'WASM', 'Web Workers', 'Tailwind CSS'],
    features: ['High-throughput batch image processing', 'Zero-server-latency canvas pipeline', 'Intelligent border feathering and touch-up brush', 'High-resolution lossless image export'],
    githubUrl: 'https://github.com/harshmangal286/background-remover',
    liveUrl: 'https://bg-remover.demo.dev',
    imageUrl: 'https://picsum.photos/seed/bgremove/800/500',
    category: 'DevTools'
  },
  {
    id: 'operation-scheduler',
    title: 'Operation Scheduler Engine',
    description: 'An enterprise task-allocation and workforce scheduling platform using heuristic genetic algorithms to maximize operational throughput.',
    problem: 'Manual planning of manufacturing and logistical shifts leads to severe schedule conflicts, bottlenecked resources, and extensive operational idle time.',
    solution: 'Developed a constraint-satisfaction optimization engine that automatically allocates machinery and personnel shifts based on dynamic throughput demands, reducing idle time by up to 28%.',
    techStack: ['Python', 'FastAPI', 'TypeScript', 'React', 'PostgreSQL', 'Docker'],
    features: ['Dynamic interactive Gantt timelines', 'Constraint-solving genetic heuristic algorithms', 'Automatic conflict-resolution warnings', 'Real-time Server-Sent Events updates'],
    githubUrl: 'https://github.com/harshmangal286/operation-scheduler',
    liveUrl: 'https://scheduler.demo.dev',
    imageUrl: 'https://picsum.photos/seed/scheduler/800/500',
    category: 'Full-Stack'
  },
  {
    id: 'mu-growth-portal',
    title: 'MU Growth Portal',
    description: 'An institutional gamified learning management system and developer ecosystem engineered for university students to master cloud computing.',
    problem: 'University campuses lack localized peer collaboration channels, streamlined curriculum roadmaps, and central tracking for cloud engineering readiness.',
    solution: 'Designed and launched a cloud education dashboard providing automated AWS-aligned study guides, structured mock challenges, and live competitive peer tracking.',
    techStack: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Recharts'],
    features: ['Gamified skill badge milestones', 'Interactive global campus leaderboards', 'Automated mock-exam performance analytics', 'Collaborative peer group portals'],
    githubUrl: 'https://github.com/harshmangal286/mu-growth-portal',
    liveUrl: 'https://mu-growth.edu',
    imageUrl: 'https://picsum.photos/seed/growthportal/800/500',
    category: 'Cloud'
  },
  {
    id: 'bizpilot-ai',
    title: 'BizPilot AI Suite',
    description: 'A multi-agent marketing automation suite that empowers early-stage founders to draft campaigns, target audiences, and generate assets with zero overhead.',
    problem: 'Solo-founders and micro-startups spend over 15 hours a week handling redundant digital marketing content, audience segmenting, and sales outreach.',
    solution: 'Crafted an automated orchestrator using cooperative AI agents. Users input a product description, and the system generates target personas, drafts cold outreach email drip funnels, and creates optimized ad copy.',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'OpenAI API', 'Redis'],
    features: ['Cooperative multi-agent campaign planner', 'Semantic audience segmentation analysis', 'Autonomous email outreach sequence drafting', 'Instant brand asset mockup builder'],
    githubUrl: 'https://github.com/harshmangal286/bizpilot-ai',
    liveUrl: 'https://bizpilot.demo.dev',
    imageUrl: 'https://picsum.photos/seed/bizpilot/800/500',
    category: 'AI/ML'
  },
  {
    id: 'clarifuse',
    title: 'Clarifuse Wiki Workspace',
    description: 'A lightweight, offline-first collaborative documentation tool designed for technical teams to sync markdown knowledge bases directly with live API specs.',
    problem: 'Technical wikis and developer guides age rapidly, separating documentation from live API updates and causing developer confusion.',
    solution: 'Created an editor-centric wiki featuring interactive markdown editing with inline OpenAPI spec synchronization, enabling teams to query endpoints inside documentation.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'SQLite'],
    features: ['Block-based editor with instant slash-commands', 'Live OpenAPI schema parser and query visualizer', 'Bi-directional mindmap knowledge generation', 'Robust local-first indexing for offline work'],
    githubUrl: 'https://github.com/harshmangal286/clarifuse',
    liveUrl: 'https://clarifuse.demo.dev',
    imageUrl: 'https://picsum.photos/seed/clarifuse/800/500',
    category: 'DevTools'
  },
  {
    id: 'scalency-ai-contributions',
    title: 'Scalency AI SDK Enhancements',
    description: 'Core architectural and open-source infrastructure optimizations for the Scalency AI agent ecosystem, specifically improving prompt pipelines and latency.',
    problem: 'High token overhead, model-call latency, and untrustworthy structural outputs reduce the reliability of agent workflows in production.',
    solution: 'Contributed optimized semantic cache middleware and deterministic JSON parser templates to the open-source SDK, saving up to 35% in token consumption costs.',
    techStack: ['Python', 'TypeScript', 'LangChain', 'Redis', 'GitHub Actions'],
    features: ['High-performance semantic query caching', 'Deterministic structural output schema validation', 'Low-latency prompt pipeline optimizations'],
    githubUrl: 'https://github.com/harshmangal286/scalency-ai-contrib',
    liveUrl: 'https://scalency.ai',
    imageUrl: 'https://picsum.photos/seed/scalency/800/500',
    category: 'Enterprise'
  }
];

export const experiences: Experience[] = [
  {
    id: 'ethara-ai',
    role: 'LLM Post Training Intern',
    company: 'Ethara AI',
    logoText: 'EA',
    period: 'June 2025 - Present',
    type: 'Internship',
    stipend: '₹70,000 / month',
    recommendationUrl: '#',
    location: 'Remote',
    achievements: [
      'Spearheaded the fine-tuning and post-training alignment (RLHF/DPO/PPO) of a specialized 7B parameter Arabic LLM, optimizing instruction compliance.',
      'Constructed highly robust synthetic instruction datasets for programming and complex math reasoning, raising academic benchmark accuracy scores by 8%.',
      'Developed low-latency synthetic data pipelines with automated LLM-as-a-judge validation frameworks, eliminating manual qualitative auditing.',
      'Optimized tokenization architectures and prompt templates for low-resource languages, reducing inference token waste by 14%.'
    ],
    skillsGained: ['LLM Fine-Tuning', 'Synthetic Data Pipelines', 'RLHF/DPO/PPO', 'PyTorch', 'Hugging Face', 'Evaluation Suites']
  },
  {
    id: 'aws-leader',
    role: 'AWS Student Builder Campus Leader',
    company: 'Amazon Web Services (AWS)',
    logoText: 'AWS',
    period: 'Sep 2024 - Present',
    type: 'Leadership',
    location: 'Medi-Caps University',
    achievements: [
      'Appointed as official campus ambassador by the AWS Developer Relations division to promote cloud technology training among 2,000+ students.',
      'Organized 6 large-scale technical bootcamps on Cloud Architecture, Serverless Workloads (AWS Lambda, Gateway), and AI (Amazon Bedrock).',
      'Coached and guided 150+ students in successfully achieving official AWS Cloud certifications, placing our campus in the nation’s top student chapters.',
      'Designed and deployed an automated, cloud-hosted platform for student registration and resource sharing utilizing AWS Elastic Beanstalk and CloudFront.'
    ],
    skillsGained: ['Amazon Bedrock', 'Serverless Engineering', 'Cloud-Native Architecture', 'Technical Mentorship', 'Community Leadership']
  },
  {
    id: 'placement-coordinator',
    role: 'Training & Placement Coordinator',
    company: 'Medi-Caps University',
    logoText: 'MU',
    period: 'May 2024 - Present',
    type: 'Volunteer',
    location: 'Indore, India',
    achievements: [
      'Selected by department faculty to orchestrate industry relations and technical preparations for a graduating cohort of 800+ Computer Science students.',
      'Formulated a structured technical curriculum covering DSA, SQL databases, and full-stack architecture, driving a 12% boost in recruitment success.',
      'Coordinated on-campus recruitment events for enterprise corporations (TCS, Cognizant) and high-growth AI startups, managing complex corporate schedules.'
    ],
    skillsGained: ['Corporate Relations', 'Interview Mentorship', 'Aptitude Prep', 'Event Engineering', 'Public Speaking']
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    categoryName: 'AI & Machine Learning',
    iconName: 'Brain',
    skills: [
      { name: 'Large Language Models (LLMs)', level: 90 },
      { name: 'LLM Fine-Tuning & Alignment (DPO/PPO)', level: 85 },
      { name: 'Prompt Engineering & RAG', level: 92 },
      { name: 'Synthetic Data Generation', level: 88 },
      { name: 'PyTorch & Hugging Face', level: 80 },
      { name: 'LangChain & LlamaIndex', level: 90 }
    ]
  },
  {
    id: 'cloud-devops',
    categoryName: 'Cloud & DevOps',
    iconName: 'Cloud',
    skills: [
      { name: 'AWS Services (EC2, Lambda, Bedrock, S3)', level: 92 },
      { name: 'Docker & Containerization', level: 85 },
      { name: 'Google Cloud Platform (GCP)', level: 75 },
      { name: 'CI/CD Pipelines (GitHub Actions)', level: 82 },
      { name: 'Linux & Bash Scripting', level: 80 }
    ]
  },
  {
    id: 'backend',
    categoryName: 'Backend Engineering',
    iconName: 'Cpu',
    skills: [
      { name: 'Python (FastAPI, Flask)', level: 95 },
      { name: 'Node.js & Express', level: 88 },
      { name: 'RESTful APIs & WebSockets', level: 90 },
      { name: 'PostgreSQL & SQL Databases', level: 86 },
      { name: 'Redis & Caching Strategies', level: 80 },
      { name: 'Firebase / Firestore', level: 88 }
    ]
  },
  {
    id: 'frontend',
    categoryName: 'Frontend Development',
    iconName: 'Layout',
    skills: [
      { name: 'React', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 94 },
      { name: 'Framer Motion', level: 82 },
      { name: 'State Management (Zustand, Context)', level: 85 }
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: 'aws-solutions-architect',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'AWS',
    date: 'Dec 2024',
    credentialId: 'AWS-ASA-998823',
    verificationUrl: '#',
    iconName: 'Award'
  },
  {
    id: 'gcp-cloud-engineer',
    title: 'Google Cloud Certified Associate Cloud Engineer',
    issuer: 'Google Cloud',
    date: 'Jan 2025',
    credentialId: 'GCP-ACE-114422',
    verificationUrl: '#',
    iconName: 'Award'
  },
  {
    id: 'ibm-ai-specialist',
    title: 'IBM Artificial Intelligence Specialist',
    issuer: 'IBM',
    date: 'Oct 2024',
    credentialId: 'IBM-AI-776655',
    verificationUrl: '#',
    iconName: 'Cpu'
  },
  {
    id: 'hack2skill-mentor',
    title: 'Generative AI Hackathon Technical Mentor',
    issuer: 'Hack2Skill',
    date: 'Nov 2024',
    verificationUrl: '#',
    iconName: 'Users'
  },
  {
    id: 'postgres-advanced',
    title: 'PostgreSQL Database Advanced Specialist',
    issuer: 'SQL',
    date: 'Aug 2024',
    credentialId: 'SQL-DB-884433',
    verificationUrl: '#',
    iconName: 'Database'
  }
];

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Winner of National AI Innovation Hackathon 2025',
    category: 'Hackathon',
    organization: 'Ministry of Education & AI Club',
    description: 'Designed and engineered an AI-driven disaster response dispatcher using satellite visual model analysis and dynamic routing. Won 1st place out of 450 competing engineering teams.',
    date: 'Feb 2025',
    highlightText: '1st Place Winner'
  },
  {
    id: 'ach-2',
    title: 'Top 1% Rank in AWS Cloud Student Global Challenge',
    category: 'Competition',
    organization: 'Amazon Web Services',
    description: 'Constructed an ultra-scalable, serverless multi-tenant backend architecture designed for massive user spikes while maintaining a strict resource billing limit.',
    date: 'Oct 2024',
    highlightText: 'Top 1% Global'
  },
  {
    id: 'ach-3',
    title: 'Outstanding Student Leadership Recognition',
    category: 'Leadership',
    organization: 'Medi-Caps University',
    description: 'Awarded for pioneering academic tech initiatives, scaling AWS bootcamps, and providing coding mentoring to hundreds of campus students.',
    date: 'May 2025',
    highlightText: 'Distinguished Leader'
  },
  {
    id: 'ach-4',
    title: 'LangChain Ecosystem Open-Source Contributor',
    category: 'Community',
    organization: 'LangChain GitHub Organization',
    description: 'Submitted and merged performance patches regarding memory utilization and context-aware text chunkers inside core Python and TS integrations.',
    date: 'Ongoing',
    highlightText: 'Core Patch Merged'
  }
];

export const techLogos: TechLogos[] = [
  { name: 'Python', iconName: 'Terminal', category: 'language' },
  { name: 'TypeScript', iconName: 'FileCode', category: 'language' },
  { name: 'React', iconName: 'LayoutGrid', category: 'frontend' },
  { name: 'Next.js', iconName: 'Globe', category: 'frontend' },
  { name: 'FastAPI', iconName: 'Zap', category: 'backend' },
  { name: 'Node.js', iconName: 'Server', category: 'backend' },
  { name: 'AWS', iconName: 'CloudLightning', category: 'cloud' },
  { name: 'PostgreSQL', iconName: 'Database', category: 'backend' },
  { name: 'Docker', iconName: 'Layers', category: 'tool' },
  { name: 'Firebase', iconName: 'FileSpreadsheet', category: 'cloud' },
  { name: 'Redis', iconName: 'Flame', category: 'backend' },
  { name: 'GitHub', iconName: 'Github', category: 'tool' },
  { name: 'Tailwind', iconName: 'Palette', category: 'frontend' },
  { name: 'OpenAI', iconName: 'Sparkles', category: 'ai' },
  { name: 'Gemini', iconName: 'Cpu', category: 'ai' }
];

export const githubStats = {
  contributionsCount: 1482,
  streakDays: 45,
  topLanguages: [
    { name: 'Python', percentage: 48, color: '#3572A5' },
    { name: 'TypeScript', percentage: 32, color: '#3178C6' },
    { name: 'React / TSX', percentage: 15, color: '#61DAFB' },
    { name: 'Bash / Docker', percentage: 5, color: '#89e051' }
  ],
  pullRequestsCount: 54,
  issuesSolvedCount: 38,
  starredRepos: 29
};

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dr. Ananya Sen',
    role: 'Head of Computer Science Engineering',
    company: 'Medi-Caps University',
    feedback: 'Harsh is an exceptional leader and student builder. He has transformed the cloud-learning culture on our campus. His deep technical mastery of AWS and Generative AI, paired with his dedication to mentoring his peers, makes him an invaluable asset to any engineering organization.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    relation: 'Mentor'
  },
  {
    id: 'test-2',
    name: 'Zayd Al-Mansoori',
    role: 'Senior AI Researcher & Team Lead',
    company: 'Ethara AI',
    feedback: 'During his internship, Harsh contributed at the level of a full-time engineer. He grasped the nuances of LLM post-training alignment quickly and delivered a PyTorch-based RLHF dataset pipeline that we integrated into our active development branches. His work on Arabic tokenizer optimizations was top-tier.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    relation: 'Employer'
  },
  {
    id: 'test-3',
    name: 'Michael Vance',
    role: 'AWS Developer Advocate & Campus Director',
    company: 'Amazon Web Services (AWS)',
    feedback: "Harsh's leadership of the AWS Student Builder program has been exemplary. He goes far beyond basic event organizing—he builds real student portals, codes actual cloud templates, and demonstrates high ownership. His ability to explain complex distributed systems is highly impressive.",
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
    relation: 'Mentor'
  }
];
