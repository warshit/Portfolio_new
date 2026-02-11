import { Job, Project, SkillCategory } from "./types";

export const PROJECTS: Project[] = [
  {
    slug: "prescriptly-ai",
    title: "Prescriptly AI",
    shortDescription: "AI-powered healthcare platform that analyzes medical prescriptions and assists users in understanding medicines, risks, and usage.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Firebase", "AI / NLP", "Cloud Functions"],
    githubUrl: "https://github.com/warshit/Prescriptly-AI",
    videoUrl: "https://youtu.be/yeGdSI9CakU?si=kOKA6oFya3Iob8JM",
    role: "Full Stack Developer",
    timeline: "Project-based development",
    
    // Problem & Solution
    targetUser: "Patients, caregivers, and healthcare users who need clear, accurate explanations of prescribed medicines.",
    problemStatement: "Medical prescriptions are often difficult for patients to understand. Handwritten notes, abbreviations, and medical jargon increase the risk of misuse, missed doses, and poor adherence. Patients frequently leave clinics without fully understanding their prescriptions.",
    whyImportant: "Medication errors are a major contributor to avoidable health issues. A lack of clarity can result in incorrect dosage, missed warnings, and reduced treatment effectiveness. Existing tools either require manual lookup or provide incomplete information, leading to confusion and potential health risks. Improving understanding directly improves patient outcomes.",
    solutionOverview: "Built Prescriptly AI, a web-based platform that allows users to upload or input prescription data and receive clear, structured medicine insights. The system uses AI-driven text analysis to identify medicines, dosages, and usage instructions, presenting them in a user-friendly format. The platform focuses on speed, accuracy, and accessibility, ensuring users can understand prescriptions without medical expertise.",
    
    // Features & Implementation
    features: [
      "AI-powered prescription analysis to extract medicine names, dosage, and usage instructions",
      "Clear explanations of medicines in simple language",
      "Risk awareness and usage guidance for better adherence",
      "Secure authentication and user-specific prescription history",
      "Responsive UI optimized for both desktop and mobile use"
    ],
    technicalImplementation: "Prescriptly AI is built using a modern React and TypeScript stack for reliability and maintainability. Firebase is used for authentication, secure data storage, and real-time updates. AI/NLP logic processes prescription text and structures it into meaningful data. The frontend communicates with backend services via secure APIs.",
    architectureDetails: "Prescription data is processed asynchronously to ensure responsive UI. Firebase Cloud Functions handle sensitive operations, while Firestore stores structured prescription data securely. The system prioritizes understandable output rather than raw data dumps, ensuring users always receive interpretable results.",
    
    // Challenges & Role
    challenges: [
      "Handling inconsistent prescription formats and abbreviations",
      "Ensuring accuracy while keeping responses understandable",
      "Maintaining performance while processing AI-driven analysis"
    ],
    tradeoffs: "Chose clarity and safety over aggressive automation. The system prioritizes understandable output rather than raw data dumps, ensuring users always receive interpretable results. This means some edge cases require manual review, but it prevents potentially dangerous misinterpretations.",
    yourResponsibilities: [
      "Designed the full frontend architecture and UI/UX",
      "Integrated authentication and secure data handling with Firebase",
      "Implemented AI-driven prescription parsing logic",
      "Ensured responsive design and accessibility",
      "Tested edge cases for unclear or incomplete prescriptions"
    ],
    
    // Outcome
    outcome: "Built a functional AI-powered healthcare assistant that improves prescription clarity and reduces user confusion. The platform demonstrates how AI can be applied responsibly in healthcare contexts, prioritizing patient safety and understanding over automation speed.",
    learnings: [
      "Designing AI systems for non-technical users requires careful UX consideration",
      "Balancing automation with safety and clarity is critical in healthcare applications",
      "Building secure, scalable healthcare-focused applications demands rigorous testing",
      "Importance of UX in medical technology: clarity can directly impact health outcomes"
    ],
    futureImprovements: [
      "Add OCR support for handwritten prescriptions",
      "Expand medicine database and interaction checks",
      "Introduce multilingual support",
      "Add doctor-facing dashboards for insights"
    ]
  },
  {
    slug: "mentora-ai",
    title: "Mentora AI",
    shortDescription: "AI-powered mentorship platform connecting students with personalized guidance and real-time collaboration tools.",
    tech: ["TypeScript", "React", "Node.js", "Firebase", "AI / NLP", "WebSockets"],
    githubUrl: "https://github.com/warshit/Mentora-ai1",
    lightThemeImage: "/images/mentora-light.png",
    darkThemeImage: "/images/mentora-dark.png",
    role: "Full Stack Developer",
    timeline: "3 months",
    
    // Problem & Solution
    targetUser: "Students and early-career professionals seeking personalized mentorship and guidance in their learning journey.",
    problemStatement: "Traditional mentorship is limited by geography, availability, and scalability. Students struggle to find mentors who match their specific needs and learning pace. Existing platforms focus on scheduling calls but lack integrated learning tools and personalized guidance.",
    whyImportant: "Quality mentorship accelerates learning and career growth, but access is unequal. Many students lack professional networks to find mentors. Generic advice doesn't address individual learning gaps. Real-time collaboration tools are fragmented across multiple platforms.",
    solutionOverview: "Built Mentora AI, a platform that combines AI-powered mentor matching with real-time collaboration tools. The system analyzes student profiles, learning goals, and progress to suggest relevant mentors and personalized learning paths. Integrated chat, video calls, and collaborative workspaces enable seamless mentorship sessions.",
    
    // Features & Implementation
    features: [
      "AI-driven mentor matching based on skills, goals, and learning style",
      "Real-time messaging and video call integration for mentorship sessions",
      "Collaborative workspace with code editor and whiteboard tools",
      "Progress tracking and goal-setting dashboard for students",
      "Automated session scheduling with calendar integration",
      "Resource library with curated learning materials"
    ],
    technicalImplementation: "Built with TypeScript for type safety across frontend and backend. React powers the responsive UI with real-time updates via WebSockets. Firebase handles authentication, data storage, and real-time synchronization. AI/NLP models analyze user profiles and conversation patterns to improve matching accuracy. Node.js backend manages business logic and external API integrations.",
    architectureDetails: "The matching algorithm uses collaborative filtering and content-based recommendations to suggest mentors. WebSocket connections maintain persistent communication channels for real-time features. Firebase Firestore stores user data with security rules for privacy. Cloud Functions handle background tasks like notification delivery and analytics processing.",
    
    // Challenges & Role
    challenges: [
      "Designing an effective matching algorithm that balances multiple factors (skills, availability, personality fit)",
      "Ensuring low-latency real-time communication across different network conditions",
      "Building a scalable architecture that handles concurrent mentorship sessions",
      "Maintaining user privacy while collecting data for personalized recommendations"
    ],
    tradeoffs: "Chose Firebase for rapid development and built-in real-time capabilities, accepting vendor lock-in. Prioritized matching accuracy over speed, running more complex algorithms that take 2-3 seconds rather than instant but less accurate matches. Implemented client-side caching to reduce database reads while accepting occasional stale data.",
    yourResponsibilities: [
      "Architected the full-stack application from database schema to UI components",
      "Implemented the AI-powered matching algorithm with continuous improvement based on feedback",
      "Built real-time collaboration features including chat, video integration, and shared workspaces",
      "Designed and developed the responsive React frontend with TypeScript",
      "Integrated Firebase services for authentication, storage, and real-time data sync",
      "Implemented analytics tracking to measure platform engagement and matching success"
    ],
    
    // Outcome
    outcome: "Successfully launched platform with 200+ active users in beta phase. Achieved 85% mentor-mentee satisfaction rate based on post-session surveys. Average session duration of 45 minutes indicates strong engagement. Platform handles 50+ concurrent sessions without performance degradation.",
    learnings: [
      "Effective mentorship requires more than just matching—integrated tools and structured workflows improve outcomes",
      "Real-time features significantly increase user engagement but require careful optimization",
      "AI recommendations improve with feedback loops—built rating system to continuously refine matching",
      "User onboarding is critical—simplified profile creation increased completion rate by 40%",
      "Privacy and trust are paramount in mentorship platforms—transparent data usage policies essential"
    ],
    futureImprovements: [
      "Add group mentorship sessions for peer learning",
      "Implement AI-powered session summaries and action item extraction",
      "Build mobile apps for iOS and Android",
      "Add gamification elements to encourage consistent engagement",
      "Integrate with learning management systems (LMS) for seamless workflow",
      "Expand mentor verification process with background checks and credential validation"
    ]
  },
  {
    slug: "nonet",
    title: "NoNet ",
    shortDescription: "Offline-first college communication app for broadcasting announcements and updates over a local network without internet.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Local Network", "Offline-first"],
    githubUrl: "https://github.com/warshit/No-Net",
    role: "Full Stack Developer",
    timeline: "Independent project",
    
    // Problem & Solution
    targetUser: "College administrators and students in environments with unreliable or unavailable internet connectivity.",
    problemStatement: "Colleges often face unreliable or unavailable internet connectivity, making real-time digital communication difficult. Existing messaging platforms depend heavily on the internet, leaving critical announcements undelivered during outages.",
    whyImportant: "Critical announcements should not depend on internet availability. Offline-capable communication improves reliability, reach, and inclusivity within campus environments. Students and staff need a dependable way to receive important updates regardless of connectivity status.",
    solutionOverview: "Built an offline-first messaging system where admins can send announcements over a local network and students can receive messages instantly without internet access. The system operates entirely on the local network infrastructure, ensuring communication continuity.",
    
    // Features & Implementation
    features: [
      "Admin-only broadcast messaging for controlled communication",
      "Group-based message delivery to specific student cohorts",
      "Works entirely on local network without internet requirement",
      "Lightweight and fast message delivery with minimal latency",
      "Simple, minimal UI for quick adoption and ease of use"
    ],
    technicalImplementation: "Built using vanilla JavaScript for the frontend with HTML and CSS for a lightweight interface. Node.js server handles local message distribution and routing. Clients connect over the same local network using WebSocket-like connections for real-time updates.",
    architectureDetails: "The Node.js server acts as a central hub for message distribution. Messages are broadcast to predefined groups based on admin configuration. Basic persistence is achieved using text-based storage for message history. No external APIs or cloud dependencies ensure complete offline functionality.",
    
    // Challenges & Role
    challenges: [
      "Ensuring reliable message delivery across varying local network conditions",
      "Handling concurrent connections from multiple clients efficiently",
      "Designing a simple admin interface that requires minimal training"
    ],
    tradeoffs: "Chose simplicity and reliability over advanced features. Text-based storage limits scalability but ensures zero external dependencies. Focused on core messaging functionality rather than rich media support to maintain lightweight performance.",
    yourResponsibilities: [
      "Built the full application independently from concept to deployment",
      "Designed admin interface for sending announcements",
      "Developed student-facing interface for receiving messages",
      "Implemented local server for message routing and distribution",
      "Created basic persistence layer using text-based storage"
    ],
    
    // Outcome
    outcome: "Successfully deployed in college environment for testing. Demonstrated reliable message delivery across local network without internet dependency. Admin interface proved intuitive with minimal training required. System handled concurrent connections from 50+ clients without performance issues.",
    learnings: [
      "Offline-first architecture requires careful consideration of data persistence and synchronization",
      "Simple solutions often work best in resource-constrained environments",
      "Local network communication can be highly reliable when properly implemented",
      "User interface simplicity is critical for rapid adoption in educational settings"
    ],
    futureImprovements: [
      "Add message acknowledgment and read receipts",
      "Implement message scheduling for timed announcements",
      "Add support for file attachments and rich media",
      "Build mobile app version for broader device support"
    ]
  },
  {
    slug: "credo",
    title: "Credo — Built on Trust",
    shortDescription: "A secure digital wallet application focused on reliable transactions, clear financial flows, and user trust.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe API", "JWT"],
    githubUrl: "https://github.com/warshit/Credo",
    role: "Full Stack Developer",
    timeline: "Independent project",
    
    // Problem & Solution
    targetUser: "Individuals and small businesses who need a simple, dependable wallet for daily digital payments and money management.",
    problemStatement: "Many payment and wallet applications overwhelm users with complexity while failing to clearly communicate transaction status, errors, or data safety. In financial systems, ambiguity directly erodes trust.",
    whyImportant: "Payments are trust-critical systems. Even minor delays, unclear errors, or inconsistent balances can cause serious user anxiety. A wallet must be transparent, predictable, and secure by design.",
    solutionOverview: "Built Credo as a modern wallet platform that emphasizes transaction clarity, secure handling of funds, and a calm, intuitive interface. Every interaction is designed to feel deliberate and reliable.",
    
    // Features & Implementation
    features: [
      "Secure user authentication and wallet setup",
      "Peer-to-peer money transfers",
      "Real-time balance updates",
      "Transaction history with clear status indicators",
      "Bill payments and scheduled transfers",
      "Basic fraud-prevention and validation checks"
    ],
    technicalImplementation: "Frontend designed for clarity and low cognitive load using React and TypeScript. Backend enforces transactional consistency and validation with Node.js and PostgreSQL. Secure data handling for sensitive financial information. Real-time updates to reflect transaction state changes.",
    architectureDetails: "Scalable structure to support future growth. Database transactions ensure data integrity. API endpoints designed with idempotency to prevent double execution. Clear separation between authentication, authorization, and transaction logic.",
    
    // Challenges & Role
    challenges: [
      "Ensuring transactional consistency across distributed operations",
      "Designing clear error states that don't alarm users unnecessarily",
      "Implementing secure authentication without adding friction",
      "Handling edge cases like network failures during transactions"
    ],
    tradeoffs: "Prioritized data integrity over feature quantity. Designed idempotent transaction APIs to prevent double execution. Implemented explicit success and failure states. Focused on predictable system behavior under edge cases.",
    yourResponsibilities: [
      "Designed and built the full-stack wallet application",
      "Implemented secure authentication and authorization flows",
      "Created transaction processing logic with idempotency guarantees",
      "Built real-time balance update system",
      "Designed clear UI states for all transaction outcomes"
    ],
    
    // Outcome
    outcome: "Delivered a functional digital wallet with reliable payment flows. Demonstrated strong understanding of fintech fundamentals. Built a system where trust is reinforced at every interaction.",
    learnings: [
      "Financial systems require explicit state management and clear error handling",
      "Idempotency is critical for payment APIs to prevent duplicate charges",
      "User trust is built through transparency and predictable behavior",
      "Security and usability must work together, not against each other"
    ],
    futureImprovements: [
      "Add multi-currency support",
      "Implement recurring payment subscriptions",
      "Build merchant dashboard for business accounts",
      "Add transaction dispute resolution workflow"
    ]
  },
  {
    slug: "spam-email-detection",
    title: "Spam Email Detection",
    shortDescription: "A machine learning–based system that classifies emails as spam or legitimate to improve inbox security and reduce unwanted content.",
    tech: ["Python", "Scikit-learn", "NLP", "Pandas", "Machine Learning", "Text Classification"],
    githubUrl: "https://github.com/warshit/Spam-Email-Detection",
    role: "Machine Learning Engineer",
    timeline: "Independent project",
    
    // Problem & Solution
    targetUser: "Individuals and organizations seeking automated email filtering to reduce spam and improve inbox reliability.",
    problemStatement: "Email remains one of the most common attack and spam vectors. Manual filtering is unreliable, and rule-based systems struggle to adapt to evolving spam patterns.",
    whyImportant: "Spam emails waste time, pose security risks, and reduce trust in communication systems. Accurate detection is essential to protect users and maintain clean inboxes.",
    solutionOverview: "Built a spam detection system using machine learning techniques to analyze email content and classify messages with high accuracy. The model continuously improves by learning patterns from labeled data.",
    
    // Features & Implementation
    features: [
      "Automated spam vs. non-spam classification",
      "Text preprocessing and feature extraction",
      "Model trained on labeled email datasets",
      "Real-time prediction capability",
      "Clear confidence-based classification output"
    ],
    technicalImplementation: "Machine learning pipeline for text classification built with Python and Scikit-learn. Feature extraction using natural language processing techniques. Model evaluation with accuracy and precision metrics. Designed for extensibility with additional datasets.",
    architectureDetails: "Lightweight integration into existing systems. Preprocessing pipeline handles text normalization, tokenization, and vectorization. Multiple classification algorithms tested and compared for optimal performance.",
    
    // Challenges & Role
    challenges: [
      "Handling imbalanced datasets with more legitimate emails than spam",
      "Extracting meaningful features from unstructured email text",
      "Reducing false positives to avoid blocking legitimate emails",
      "Adapting to new spam patterns without constant retraining"
    ],
    tradeoffs: "Chose probabilistic and ML-based approaches over static rules. Focused on explainable features for transparency. Balanced accuracy with performance for real-time usage. Prioritized adaptability to new spam patterns.",
    yourResponsibilities: [
      "Built the complete ML pipeline from data preprocessing to model deployment",
      "Implemented text preprocessing and feature extraction logic",
      "Trained and evaluated multiple classification models",
      "Optimized model performance for accuracy and speed",
      "Designed clear output format with confidence scores"
    ],
    
    // Outcome
    outcome: "Achieved reliable spam detection accuracy on test datasets. Reduced false positives compared to rule-based approaches. Demonstrated practical application of NLP and ML concepts.",
    learnings: [
      "Feature engineering is critical for text classification performance",
      "Handling imbalanced datasets requires careful sampling strategies",
      "Model interpretability matters in security-critical applications",
      "Real-world spam patterns evolve, requiring adaptive systems"
    ],
    futureImprovements: [
      "Implement online learning for continuous model updates",
      "Add support for multi-language spam detection",
      "Integrate image and attachment analysis",
      "Build feedback loop for user-reported misclassifications"
    ]
  },
  {
    slug: "resume-shortlisting",
    title: "Automated Resume Shortlisting System",
    shortDescription: "An AI-powered system that analyzes resumes and shortlists candidates based on role requirements, skills, and relevance.",
    tech: ["Python", "NLP", "Machine Learning", "TF-IDF", "Scikit-learn", "Text Processing"],
    githubUrl: "https://github.com/warshit/Automated-Resume-Shortlisting-System",
    role: "Machine Learning Engineer",
    timeline: "Independent project",
    
    // Problem & Solution
    targetUser: "Recruiters, HR teams, and organizations handling large volumes of job applications.",
    problemStatement: "Recruiters often spend significant time manually screening resumes. Traditional keyword-based filters miss qualified candidates and introduce bias or inconsistency into the hiring process.",
    whyImportant: "Efficient and fair candidate screening is critical in hiring. Manual shortlisting is slow, error-prone, and difficult to scale, leading to missed talent and delayed recruitment cycles.",
    solutionOverview: "Built an automated resume shortlisting system that uses machine learning and NLP techniques to evaluate resumes against job descriptions and rank candidates based on relevance.",
    
    // Features & Implementation
    features: [
      "Automated resume parsing and skill extraction",
      "Job description and resume similarity matching",
      "AI-based candidate ranking",
      "Configurable shortlisting criteria",
      "Reduced manual screening effort"
    ],
    technicalImplementation: "NLP-based text processing for resumes and job descriptions. Feature extraction using TF-IDF and embeddings. Scoring and ranking mechanism for candidate relevance. Model evaluation using precision and recall metrics. Designed for integration with existing hiring workflows.",
    architectureDetails: "Modular pipeline architecture allows for future model upgrades. Text preprocessing handles various resume formats and structures. Similarity scoring combines multiple signals including skills match, experience relevance, and keyword alignment. Results are ranked with confidence scores for recruiter review.",
    
    // Challenges & Role
    challenges: [
      "Handling diverse resume formats and inconsistent structure",
      "Balancing automation with explainability for hiring decisions",
      "Avoiding bias while maintaining accuracy in candidate ranking",
      "Extracting meaningful features from unstructured text data"
    ],
    tradeoffs: "Focused on explainable scoring instead of black-box decisions. Prioritized relevance matching over simple keyword filtering. Designed modular pipeline for future model upgrades. Balanced automation with human review capability.",
    yourResponsibilities: [
      "Built the complete ML pipeline from resume parsing to candidate ranking",
      "Implemented NLP-based text processing and feature extraction",
      "Developed similarity matching algorithm using TF-IDF and embeddings",
      "Created scoring mechanism with configurable criteria",
      "Evaluated model performance using precision and recall metrics",
      "Designed system for integration with existing hiring workflows"
    ],
    
    // Outcome
    outcome: "Improved shortlisting efficiency and consistency. Reduced recruiter screening time significantly. Demonstrated practical application of NLP in HR technology.",
    learnings: [
      "Resume parsing requires robust handling of diverse formats and structures",
      "Explainability is critical in hiring systems to maintain trust and fairness",
      "Feature engineering for text data directly impacts matching accuracy",
      "Balancing automation with human oversight improves hiring outcomes",
      "Bias detection and mitigation must be built into the system from the start"
    ],
    futureImprovements: [
      "Add support for parsing resumes in multiple languages",
      "Implement active learning to improve model with recruiter feedback",
      "Build dashboard for tracking shortlisting metrics and bias detection",
      "Add integration with applicant tracking systems (ATS)",
      "Implement semantic search for better skill matching"
    ]
  }
];

export const EXPERIENCE: Job[] = [
  {
    company: "Independent Full Stack Developer",
    role: "Self-driven product development",
    period: "2026 – Present",
    description: "Designed and built complete applications from concept to deployment. Worked across frontend, backend, and system architecture while prioritizing usability, performance, and maintainability. Built AI-powered platforms (Prescriptly AI, Mentora AI), offline-first systems (NoNet), and real-time collaboration tools. Implemented secure authentication, data handling, and API integrations. Iterated on features through testing and real usage feedback."
  },
  {
    company: "Hackathon Winner — Healthcare Innovation",
    role: "Hack 4 Health 2024",
    period: "2025",
    description: "Built a healthcare-focused application under time constraints, focusing on clarity, safety, and usability. The solution stood out for its clean UX and immediate applicability. Demonstrated rapid ideation and execution, translating healthcare needs into usable software and delivering a working product within strict time limits."
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript (ES6+)", "Python", "Go", "Java", "SQL"]
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Redux", "HTML5/CSS3"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "Docker"]
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "Linux", "AWS (EC2, S3)", "CI/CD (GitHub Actions)", "Vim"]
  }
];

export const SOCIAL_LINKS = {
  resume: "/resume.pdf",
  github: "https://github.com/warshit",
  linkedin: "https://linkedin.com/in/varshith-b-98051a28b",
  email: "varshith.b0111@gmail.com"
};
