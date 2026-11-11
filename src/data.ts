/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  NavSection,
  PersonalInfo,
  CoreDimension,
  OperatingPrinciple,
  LeadershipExperience,
  MuAnantCaseStudy,
  ClarifuseCaseStudy,
  ProjectItem,
  TimelineEntry,
  NowArea,
} from './types';

export const navSections: NavSection[] = [
  { id: 'intro', label: 'Introduction' },
  { id: 'journey', label: 'My Journey' },
  { id: 'experience', label: 'Experience & Leadership' },
  { id: 'projects', label: "What I've Built" },
  { id: 'clarifuse', label: 'Clarifuse' },
  { id: 'now-contact', label: 'Now & Contact' },
];

export const personalInfo: PersonalInfo = {
  name: 'Harsh Mangal',
  tagline: 'AI Engineer in Progress. Product Thinker. Initiative Builder.',
  role: 'B.Tech CSE (AI) · 4th Semester',
  degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
  university: 'Mandsaur University, Madhya Pradesh',
  academicDuration: '2024–2028',
  currentSemester: '4th Semester',
  location: 'Madhya Pradesh, India',
  currentLeadership: 'Core Lead, Training & Placement Committee',
  previousLeadership: 'Technical TPO Head',
  internship: 'LLM Post-Training Intern at EtharaAI',
  internshipDuration: '6 February 2026 – 12 May 2026',
  awsRecognition: 'Selected as AWS Student Builder Campus Leader 2026',
  majorInitiative: 'Clarifuse',
  majorEventLeadership: 'MU ANANT 1.0',
  email: 'harshmangal286@gmail.com',
  githubUrl: 'https://github.com/harshmangal286',
  linkedinUrl: 'https://linkedin.com/in/harshmangal',
  introSummary:
    "I'm Harsh Mangal, a Computer Science and Engineering student specializing in Artificial Intelligence at Mandsaur University. My interests lie at the intersection of AI engineering, product thinking, and organizational problem-solving. From experimenting with LLM-based systems to building student-focused initiatives and leading campus operations, I enjoy understanding problems, exploring possibilities, and turning ideas into practical outcomes.",
};

export const coreDimensions: CoreDimension[] = [
  {
    id: 'ai-engineering',
    title: 'AI & Engineering',
    subtitle: 'Practical systems, model experimentation, and robust backend engineering',
    focusAreas: [
      'LLM post-training workflows and instruction testing',
      'AI-enabled application development',
      'Backend engineering (FastAPI, Python, Node.js)',
      'Clean modular software architecture',
      'Practical experimentation with modern AI models',
    ],
    summary:
      'Grounded in building software that works. Exploring model behavior, data extraction pipelines, and backend architectures that turn AI capabilities into reliable user tools.',
  },
  {
    id: 'product-thinking',
    title: 'Product & Problem Solving',
    subtitle: 'Validating needs, product exploration, and user-centric problem discovery',
    focusAreas: [
      'Clarifuse product exploration journey',
      'Distinguishing real friction from user assumptions',
      'Observational problem discovery on campus',
      'Iterative wireframing and user conversations',
      'Translating ambiguous needs into actionable features',
    ],
    summary:
      'Starting with the human problem rather than jumping straight to code. Investigating why existing tools leave users confused, testing assumptions through dialogue, and shaping clear product directions.',
  },
  {
    id: 'leadership-execution',
    title: 'Leadership & Execution',
    subtitle: 'Institutional ownership, campus initiatives, and operational delivery',
    focusAreas: [
      'Core Lead, Training & Placement Committee',
      'AWS Student Builder Campus Leader 2026',
      'Lead Student Organizer for MU ANANT 1.0',
      'Peer mentorship and technical workshop coordination',
      'Managing logistics, timelines, and volunteer teams',
    ],
    summary:
      'Stepping forward to organize and execute institutional initiatives. Coordinating diverse student teams, taking responsibility under deadline pressure, and turning plans into delivered outcomes.',
  },
];

export const operatingPrinciples: OperatingPrinciple[] = [
  {
    id: 'problem-perception',
    number: '01',
    title: 'Problem Perception',
    summary:
      'Looking closely at everyday friction and understanding the root issue before writing code.',
    inPractice:
      'Spending time talking with peers and observing where confusion repeatedly occurs, rather than building solutions based on personal assumptions.',
  },
  {
    id: 'decision-making',
    number: '02',
    title: 'Decision Making & Prioritization',
    summary:
      'Evaluating technical and logistical trade-offs with realistic timelines and focus.',
    inPractice:
      'Balancing coursework, internship milestones, and campus responsibilities by choosing simpler, reliable tools over unnecessary architectural complexity.',
  },
  {
    id: 'learning',
    number: '03',
    title: 'Learning & Domain Exploration',
    summary:
      'Combining technical documentation, hands-on experimentation, and guidance from experienced peers.',
    inPractice:
      'Using AI tools as research accelerators without bypassing foundational comprehension, and actively seeking counsel from faculty and seniors on unfamiliar challenges.',
  },
  {
    id: 'ownership',
    number: '04',
    title: 'Ownership & Accountability',
    summary:
      'Following through on commitments, supporting team members, and owning the eventual outcome.',
    inPractice:
      'Treating responsibilities as personal commitments, stepping in to resolve unglamorous logistical bottlenecks, and ensuring collective efforts reach completion.',
  },
  {
    id: 'adaptability',
    number: '05',
    title: 'Adaptability & Intellectual Humility',
    summary:
      'Holding assumptions lightly and adjusting course when feedback or reality demands it.',
    inPractice:
      'Welcoming constructive critique, acknowledging when an initial direction misses the mark, and treating setbacks as empirical data for the next iteration.',
  },
];

export const leadershipExperiences: LeadershipExperience[] = [
  {
    id: 'training-placement-core-lead',
    title: 'Training & Placement Leadership',
    role: 'Core Lead, Training & Placement Committee',
    organization: 'Mandsaur University',
    period: '2025 – Present',
    typeBadge: 'Institutional Leadership',
    summary:
      'Serving as Core Lead for the Training & Placement Committee, coordinating corporate placement readiness, organizing student preparation tracks, and bridging communication between departmental faculty, recruiters, and the student body.',
    responsibilities: [
      'Organize technical readiness bootcamps covering DSA, core CS subjects, and practical interview preparation.',
      'Coordinate on-campus recruitment schedules and placement logistics for visiting corporate drives.',
      'Mentor junior students on technical interview formats and resume structuring.',
      'Previous historical experience: Served as Technical TPO Head, focusing on departmental technical aptitude sessions.',
    ],
    scaleAndContext: 'University-wide student cohort across engineering streams.',
    keyTakeaway:
      'Technical capabilities in a cohort matter most when matched with clear communication, realistic expectations, and structured preparation paths.',
  },
  {
    id: 'ethara-ai-internship',
    title: 'LLM Post-Training Internship',
    role: 'LLM Post-Training Intern',
    organization: 'EtharaAI',
    period: '6 February 2026 – 12 May 2026',
    typeBadge: 'Applied AI Internship',
    summary:
      'Contributed as an LLM Post-Training Intern at EtharaAI, working within the post-training and data engineering workflow. Gained direct exposure to the empirical discipline of dataset curation, prompt compliance evaluation, and automated benchmarking.',
    responsibilities: [
      'Assisted in curating and filtering instruction-tuning datasets for specialized task adaptation.',
      'Conducted qualitative audits and benchmark evaluations to test model adherence to structured outputs.',
      'Participated in synthetic data quality reviews and pipeline evaluation checks alongside engineering mentors.',
      'Gained grounded practical exposure to post-training dynamics beyond surface-level API prompting.',
    ],
    scaleAndContext: 'Applied engineering internship under the guidance of senior AI engineers.',
    keyTakeaway:
      'Applied AI performance depends heavily on the rigor and cleanliness of data curation and systematic evaluation pipelines.',
  },
  {
    id: 'aws-student-builder',
    title: 'AWS Campus Leadership',
    role: 'AWS Student Builder Campus Leader 2026',
    organization: 'Amazon Web Services (AWS)',
    period: '2026 Program Year',
    typeBadge: 'Campus Ambassador',
    summary:
      'Selected as AWS Student Builder Campus Leader 2026 to represent cloud learning initiatives on campus. Focused on demystifying cloud fundamentals and leading interactive peer workshops.',
    responsibilities: [
      'Organize and lead hands-on campus workshops covering AWS cloud basics, EC2, S3, and serverless concepts.',
      'Facilitate peer learning groups to help classmates navigate AWS skill tracks and foundational cloud certifications.',
      'Build public technical communication confidence by presenting demonstrations to large student audiences.',
    ],
    scaleAndContext: 'Official 2026 campus builder program representing Mandsaur University.',
    keyTakeaway:
      'Effective technical communication requires stripping away jargon and helping peers make their first successful deployment.',
  },
];

export const muAnantCaseStudy: MuAnantCaseStudy = {
  title: 'MU ANANT 1.0 — University Innovation & Hackathon Initiative',
  tagline: 'Kuch Karke Dikhana Hai.',
  period: 'September – October 2026',
  scope: 'University-wide innovation initiative culminating in a 36-hour physical hackathon',
  teamsCount: 40,
  projectsCount: 25,
  hackathonDurationHours: 36,
  problemContext:
    'While students at Mandsaur University possessed technical curiosity, there was a noticeable lack of a high-energy, structured platform where students across years could collaborate, build functional prototypes under deadline constraints, and present ideas to technical evaluators.',
  objectives: [
    'Create an institutional hackathon culture that transitions students from theory to tangible project creation.',
    'Provide first-year and junior students a collaborative forum to build alongside experienced peers.',
    'Generate working, evaluated project prototypes over an intensive 36-hour sprint.',
  ],
  planningAndExecution:
    'I took substantial student leadership responsibility for helping execute the initiative across its multi-week timeline. From September through October 2026, our organizing team coordinated student outreach, conducted registration orientations, scheduled mentor checkpoint reviews, managed lab venue logistics, and oversaw the physical 36-hour hackathon.',
  teamCoordination:
    'A central aspect of this experience was working closely with first-year student volunteers who were eager to contribute but had no prior event-management experience. I had to learn many aspects of university-level event operations on the fly while delegating tasks, establishing communication channels, and keeping team morale steady.',
  operationalChallenges:
    'Navigating unpredictable logistics: unexpected lab power/network fluctuations during overnight sprints, managing participant meals and rest spaces, handling last-minute schedule adjustments, and keeping volunteer shifts staffed across 36 continuous hours.',
  participantManagement:
    'Supported 40 participating teams through registration, problem-track selection, overnight technical troubleshooting, mentor reviews, and the final presentation judging rounds.',
  finalOutcomes: [
    '40 participating teams competed in the main 36-hour hackathon.',
    '25 functional project prototypes were delivered and evaluated by departmental faculty and judges.',
    'Established a proven operational framework and student volunteer corps for future campus hackathons.',
  ],
  lessonsLearned: [
    'Taking responsibility in unfamiliar situations requires asking for guidance without hesitation and learning through execution.',
    'Working with first-year volunteers requires patience, clear boundary definitions, and supportive mentorship.',
    'Large initiatives succeed through relentless attention to unglamorous operational details.',
    'Collective achievements rely on acknowledging every team member’s contribution rather than claiming individual credit.',
  ],
};

export const clarifuseCaseStudy: ClarifuseCaseStudy = {
  title: 'Clarifuse — From Career Confusion to Career Clarity',
  tagline: 'An observation-driven exploration of student career intelligence and readiness',
  category: 'Product Exploration • Career Intelligence • Initiative Building',
  originContext:
    'Clarifuse emerged from an observation I repeatedly encountered through my involvement in student placement activities: students were surrounded by information, resources, roadmaps, and advice, yet many struggled to understand what they should actually do next.',
  problemStatement:
    "The problem wasn't simply a lack of resources. It was the absence of contextual guidance. Students had access to dozens of tutorial playlists and generic roadmaps, but had no reliable way to assess their current readiness, identify specific skill gaps, or understand what steps genuinely mattered for their personal career goals.",
  explorationJourney:
    'What began as an observation gradually evolved into an exploration of a career intelligence platform designed to help students understand their current position, identify skill gaps, and navigate their professional development with greater clarity. I brought together a core group of 6–8 classmates to explore the problem, map student journeys, and test concept prototypes.',
  keyAreasExplored: [
    {
      area: 'Student Career Intelligence & Readiness',
      description:
        'Investigating methods to help students assess their real-world technical readiness beyond self-reported checklists.',
    },
    {
      area: 'Personalized Guidance & Skill-Gap Identification',
      description:
        'Exploring how contextual diagnostic questions can highlight specific missing competencies and recommend focused next steps.',
    },
    {
      area: 'Structured Learning & Development Pathways',
      description:
        'Designing modular milestone roadmaps that prioritize depth over exhaustive link collections.',
    },
    {
      area: 'Team Coordination & Initiative Development',
      description:
        'Managing the practical complexities of coordinating student peers with varying academic schedules, motivations, and working styles.',
    },
  ],
  lessonsLearned: [
    'Understanding the problem thoroughly is far more important than immediately building software.',
    'User conversations are essential for validating assumptions before committing to technical architecture.',
    'Building a team requires understanding people, their availability, and their personal motivations.',
    'Execution requires consistent alignment and realistic, bite-sized milestones.',
  ],
  currentStatus:
    'Clarifuse is an ongoing product exploration and development journey. It is intentionally presented as an exploratory initiative and learning experience, not as a commercially launched or profitable enterprise.',
};

export const projectItems: ProjectItem[] = [
  {
    id: 'document-summarizer',
    title: 'Document Summarizer',
    tagline: 'Multi-format document text extraction and hierarchical summarization engine',
    stage: 'Completed Project',
    category: 'AI / Document Processing',
    technologies: ['React', 'FastAPI', 'Python', 'PyPDF2', 'pdfplumber', 'python-docx'],
    technicalFocus:
      'Document parsing, multi-page text extraction, backend processing, and structured summary generation.',
    architectureDescription:
      'Engineered a modular FastAPI backend that ingests PDFs and Word documents, handles multi-column text extraction via pdfplumber and PyPDF2, and chunks content logically for LLM summarization. The frontend provides document section previews, progress indicators, and exportable executive briefs.',
    individualContribution:
      'Designed and implemented the complete FastAPI extraction pipeline, handling file parsing exceptions, text normalization, and the React preview interface.',
    challengesAndTradeoffs:
      'Balancing extraction speed against formatting fidelity in multi-column PDF layouts. Choosing pdfplumber for complex tables while falling back to PyPDF2 for raw text performance.',
    lessonsLearned:
      'Document processing is heavily dependent on data hygiene. Clean text preprocessing determines summary quality far more than prompt phrasing.',
    githubUrl: 'https://github.com/harshmangal286',
  },
  {
    id: 'ai-background-remover',
    title: 'AI Background Remover',
    tagline: 'Deep learning-based image segmentation and subject isolation utility',
    stage: 'Working Prototype',
    category: 'Computer Vision',
    technologies: ['Python', 'rembg', 'YOLOv8', 'BiRefNet'],
    technicalFocus:
      'Neural image segmentation, background isolation, and model comparison across edge-detection scenarios.',
    architectureDescription:
      'A Python-based image processing service exploring modern deep learning segmentation models (rembg with BiRefNet and YOLOv8 segmentation). Evaluates border feathering, edge sharpness around complex hair/fur textures, and latency differences across model weights.',
    individualContribution:
      'Configured the model inference pipeline, benchmarked segmentation quality across diverse test image sets, and implemented automated alpha matte post-processing.',
    challengesAndTradeoffs:
      'Managing GPU/CPU memory consumption during high-resolution batch processing. Selecting lightweight models for fast turnaround while using heavier BiRefNet weights for fine details.',
    lessonsLearned:
      'Computer vision models require tailored post-processing (alpha matting and erosion) to turn raw masks into usable graphical assets.',
    githubUrl: 'https://github.com/harshmangal286',
  },
  {
    id: 'bizpilot-ai',
    title: 'BizPilot AI',
    tagline: 'AI-assisted financial insights and structured business analysis dashboard',
    stage: 'Working Prototype',
    category: 'AI / Financial Insights',
    technologies: ['Next.js', 'React', 'Gemini API', 'Vercel AI Gateway'],
    technicalFocus:
      'Structured LLM prompting, deterministic response validation, and interactive financial metric visualization.',
    architectureDescription:
      'Full-stack Next.js web application utilizing the Gemini API through Vercel AI Gateway. Analyzes business descriptions and financial inputs to generate structured breakdown reports, key KPI estimates, and cash flow risk observations.',
    individualContribution:
      'Built the Next.js UI, integrated Gemini structured JSON output schemas, and created responsive dashboard metric cards.',
    challengesAndTradeoffs:
      'Preventing model hallucination on numerical outputs by constraining LLM responses to strict JSON schemas with client-side recalculation checks.',
    lessonsLearned:
      'For analytical use cases, LLMs are best paired with deterministic validation layers rather than relying on the model alone for arithmetic.',
    githubUrl: 'https://github.com/harshmangal286',
  },
  {
    id: 'scalency-ai',
    title: 'Scalency.ai Contribution',
    tagline: 'Backend asynchronous job pipelines and marketplace integration workflows',
    stage: 'Client Work Contribution',
    category: 'Backend Systems',
    technologies: ['PostgreSQL', 'Redis', 'Celery', 'Docker', 'Vinted Integration'],
    technicalFocus:
      'Asynchronous task processing, third-party marketplace API integrations, and robust data persistence.',
    architectureDescription:
      'Contributed to the backend architecture for a production client system. Configured Celery worker queues backed by Redis to handle scheduled asynchronous marketplace data syncs and integrated PostgreSQL persistence with Docker containerization.',
    individualContribution:
      'Assisted in implementing marketplace sync tasks, resolving worker concurrency bottlenecks, and writing structured database queries.',
    challengesAndTradeoffs:
      'Handling external marketplace rate-limiting gracefully without dropping scheduled synchronization jobs in Celery queues.',
    lessonsLearned:
      'Production backend engineering requires defensive programming: handling network timeouts, idempotent task retries, and clean logging.',
  },
  {
    id: 'webrtc-video-chat',
    title: 'WebRTC Video Chat',
    tagline: 'Peer-to-peer browser-based real-time communication experiment',
    stage: 'Technical Experiment',
    category: 'Real-Time Networking',
    technologies: ['React', 'WebRTC', 'STUN/TURN', 'Node.js Signaling'],
    technicalFocus:
      'Direct peer-to-peer audio/video connection establishment, SDP handshakes, and NAT traversal.',
    architectureDescription:
      'A real-time communication prototype implementing direct browser-to-browser media streaming. Uses a lightweight signaling mechanism for SDP exchange and STUN/TURN fallback for NAT traversal across varied network topographies.',
    individualContribution:
      'Implemented the WebRTC peer connection lifecycle in React, managing local media streams, ICE candidate exchange, and in-call controls.',
    challengesAndTradeoffs:
      'Handling connection renegotiation when network interfaces switch and ensuring reliable connection setup behind restrictive network firewalls.',
    lessonsLearned:
      'Real-time networking is fundamentally an exercise in state synchronization and managing transient network failures.',
    githubUrl: 'https://github.com/harshmangal286',
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    id: 'mu-cse-ai',
    period: '2024–2028',
    title: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
    designationOrType: 'Undergraduate Degree · 4th Semester',
    organization: 'Mandsaur University, Madhya Pradesh',
    description:
      'Pursuing an AI-specialized engineering curriculum. Developing foundational competencies in algorithms, data structures, applied mathematics, database management, and machine learning principles.',
    category: 'Academics',
  },
  {
    id: 'engineering-exploration',
    period: '2024–2025',
    title: 'Engineering Exploration & Software Prototyping',
    designationOrType: 'Independent Technical Exploration',
    organization: 'Personal Engineering Lab',
    description:
      'Built hands-on software projects spanning full-stack web applications, document parsing pipelines, computer vision segmentation prototypes, and real-time WebRTC experiments.',
    category: 'Engineering',
  },
  {
    id: 'technical-tpo-head',
    period: '2024–2025',
    title: 'Technical TPO Head',
    designationOrType: 'Historical Leadership Designation',
    organization: 'Training & Placement Cell, Mandsaur University',
    description:
      'Organized departmental technical training sessions, peer interview readiness practice, and aptitude prep workshops for engineering classmates.',
    category: 'Leadership',
  },
  {
    id: 'ethara-ai-intern',
    period: '6 Feb 2026 – 12 May 2026',
    title: 'LLM Post-Training Intern',
    designationOrType: 'Applied Engineering Internship',
    organization: 'EtharaAI',
    description:
      'Worked on post-training data curation, prompt compliance audits, instruction filtering, and evaluation benchmarking for specialized language model workflows.',
    category: 'Internship',
  },
  {
    id: 'aws-campus-leader',
    period: '2026 Program Year',
    title: 'AWS Student Builder Campus Leader 2026',
    designationOrType: 'Official Campus Ambassador',
    organization: 'Amazon Web Services (AWS)',
    description:
      'Selected to represent AWS cloud computing education on campus. Led hands-on workshops, cloud study groups, and technical demos to build peer cloud literacy.',
    category: 'Leadership',
  },
  {
    id: 'tp-core-lead',
    period: '2025 – Present',
    title: 'Core Lead, Training & Placement Committee',
    designationOrType: 'Current Institutional Leadership',
    organization: 'Mandsaur University',
    description:
      'Leading student placement preparation tracks, coordinating campus recruitment drives, and working closely with departmental faculty to prepare cohorts for technical interviews.',
    category: 'Leadership',
  },
  {
    id: 'mu-anant-lead',
    period: 'Sep – Oct 2026',
    title: 'MU ANANT 1.0 — University Hackathon Lead Organizer',
    designationOrType: 'Major Leadership Experience',
    organization: 'Mandsaur University',
    description:
      'Led the student organizing team for a 36-hour flagship campus hackathon. Coordinated 40 participating teams, mentored first-year volunteers, and delivered 25 working project outputs.',
    category: 'Leadership',
  },
];

export const nowAreas: NowArea[] = [
  {
    title: 'AI Engineering',
    category: 'AI Engineering',
    description:
      'Exploring practical applications of LLMs, intelligent workflows, and reliable system integration patterns with structured validation.',
  },
  {
    title: 'Product Thinking',
    category: 'Product Thinking',
    description:
      'Developing a stronger understanding of how real-world problems translate into useful products, with Clarifuse as an ongoing exploratory journey.',
  },
  {
    title: 'Leadership & Institutional Initiatives',
    category: 'Leadership & Initiatives',
    description:
      'Working on student placement preparation, university coordination, and fostering collaborative technical initiatives across campus cohorts.',
  },
  {
    title: 'Engineering Fundamentals',
    category: 'Engineering Fundamentals',
    description:
      'Strengthening core software engineering fundamentals, data structures, algorithms, and practical backend system design.',
  },
];
