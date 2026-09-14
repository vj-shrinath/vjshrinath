import { Code, Database, Smartphone, Cloud, GitMerge, Palette, Server, TestTubeDiagonal, Search, TrendingUp, Share2, FileText, Mail, Globe, Layers, Zap, Shield, Users, MessageSquare, Rocket, CheckCircle, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Html5Icon, Css3Icon, JavascriptIcon, ReactIcon, NextjsIcon, TailwindCssIcon, SupabaseIcon, FlutterIcon } from '@/components/ui/custom-icons';

// ─── Contact Info (Single Source of Truth) ───────────────────────────────────
export const CONTACT = {
  email: 'vjshrinath@outlook.com',
  phone: '+91 8668439274',
  whatsappNumber: '918668439274',
  whatsappUrl: (message?: string) =>
    `https://wa.me/918668439274${message ? `?text=${encodeURIComponent(message)}` : ''}`,
  github: 'https://github.com/vj-shrinath',
  linkedin: 'https://linkedin.com/in/vjshrinath',
  instagram: 'https://instagram.com/vjshrinath',
  resumeUrl: 'https://drive.google.com/uc?export=download&id=1-dzaN-gkwBTJhpG9H_2bL_5RXvRBUug_',
  recommendationUrl: 'https://drive.google.com/file/d/1N910necY-P8yBLRnmzX0inmiH6R21ZGP/view?usp=sharing',
  location: 'Pune, Maharashtra, India',
  baseUrl: 'https://vjshrinath.vercel.app',
} as const;

export const WHATSAPP_MESSAGES = {
  general: "Hi Vijay, I found your portfolio and I'm interested in discussing a web/app development project.",
  webDevelopment: "Hi Vijay, I'm looking for custom web development services and would like to discuss my project.",
  fullStack: "Hi Vijay, I need a full-stack developer for my project. Let's discuss the details.",
  react: "Hi Vijay, I found your React development page and would like to discuss a React/Next.js project.",
  mobile: "Hi Vijay, I'm interested in mobile app development. Can we discuss my requirements?",
  flutter: "Hi Vijay, I found your Flutter development page and would like to discuss a Flutter app project.",
  webApp: "Hi Vijay, I need a custom web application built. Let's talk about my requirements.",
} as const;

// ─── About Me (No fabricated claims) ──────────────────────────────────────────
export const aboutMeText = `I'm Vijay Gopal Shrinath, a freelance web developer based in Pune, Maharashtra, India. I build fast, scalable websites and web applications designed around business goals — from custom marketing sites and SaaS products to cross-platform mobile apps.

My approach is business-first: every project starts with understanding what you need to achieve and ends with a production-ready product built to perform. I work with modern technologies like React, Next.js, Node.js, Flutter, and Supabase, and I apply technical SEO best practices from the ground up so your site is built for both users and search engines.

I work with businesses, startups, and founders across India and internationally. Whether you need a high-converting business website, a custom web application, or a cross-platform mobile app, I'm available for project-based work and long-term collaboration.`;

// ─── Skills ──────────────────────────────────────────────────────────────────

type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

interface Skill {
    name: string;
    Icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
    level: SkillLevel;
    color: string;
}

export const skillsData: Record<string, Skill[]> = {
    frontend: [
        { name: 'HTML5', Icon: Html5Icon, level: 'Expert', color: '#E34F26' },
        { name: 'CSS3', Icon: Css3Icon, level: 'Expert', color: '#1572B6' },
        { name: 'JavaScript', Icon: JavascriptIcon, level: 'Advanced', color: '#F7DF1E' },
        { name: 'React', Icon: ReactIcon, level: 'Advanced', color: '#61DAFB' },
        { name: 'Next.js', Icon: NextjsIcon, level: 'Intermediate', color: '#000000' },
        { name: 'Tailwind CSS', Icon: TailwindCssIcon, level: 'Advanced', color: '#06B6D4' },
    ],
    backend: [
        { name: 'Node.js', Icon: Server, level: 'Intermediate', color: '#339933' },
        { name: 'Express.js', Icon: Server, level: 'Intermediate', color: '#000000' },
    ],
    databases: [
        { name: 'MongoDB', Icon: Database, level: 'Intermediate', color: '#47A248' },
        { name: 'PostgreSQL', Icon: Database, level: 'Beginner', color: '#336791' },
        { name: 'Firebase', Icon: Cloud, level: 'Intermediate', color: '#FFCA28' },
        { name: 'Supabase', Icon: SupabaseIcon, level: 'Advanced', color: '#3ECF8E' },
    ],
    tools: [
        { name: 'Git & GitHub', Icon: GitMerge, level: 'Advanced', color: '#000000' },
        { name: 'VS Code', Icon: Code, level: 'Expert', color: '#007ACC' },
        { name: 'Figma', Icon: Palette, level: 'Intermediate', color: '#F24E1E' },
        { name: 'Jest / RTL', Icon: TestTubeDiagonal, level: 'Beginner', color: '#C21325' },
        { name: 'Flutter', Icon: FlutterIcon, level: 'Advanced', color: '#02569B' },
        { name: 'Cloudflare', Icon: Cloud, level: 'Advanced', color: '#F38020' },
    ],
};

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
    title: string;
    shortTitle: string;
    description: string;
    imageUrl: string;
    imageHint: string;
    tags: string[];
    category: 'Web' | 'Mobile' | 'Web App' | 'SaaS';
    liveUrl?: string;
    repoUrl?: string;
    isFeatured?: boolean;
    serviceRelevance: string[];
}

export const projects: Project[] = [
    {
        title: 'AARI Work Designs - Tracing Studio',
        shortTitle: 'Tracing Studio',
        description: 'An interactive online tracing tool that allows users to upload custom designs, adjust sizes, lock the screen, and trace directly onto fabric. Features a full-screen trace mode, text writing, and design templates.',
        imageUrl: '/images/aari-tracing.png',
        imageHint: 'AARI Work Designs online tracing tool interface',
        tags: ['Next.js', 'React', 'Interactive Tool', 'Canvas'],
        category: 'Web App',
        liveUrl: 'https://aariworkdesigns.com/en/trace',
        isFeatured: true,
        serviceRelevance: ['web-app-development', 'react-development', 'full-stack-development'],
    },
    {
        title: 'Power Soul Fitness',
        shortTitle: 'Power Soul Fitness',
        description: 'A full-stack fitness platform featuring immersive social features, dual-platform admin suite (Web CMS & Flutter App), Edge Runtime optimization, and custom client-side image compression reducing storage costs by 70%.',
        imageUrl: '/images/powersoulfitness.png',
        imageHint: 'Power Soul Fitness web and mobile fitness platform dashboard',
        tags: ['Next.js 15', 'Supabase', 'Flutter', 'Cloudflare Pages', 'Edge Runtime', 'Framer Motion'],
        category: 'Web App',
        liveUrl: 'https://powersoulfitness.com/',
        repoUrl: 'https://github.com/vj-shrinath/powersoulfitness',
        isFeatured: true,
        serviceRelevance: ['web-development', 'full-stack-development', 'react-development', 'web-app-development', 'flutter-development', 'mobile-app-development'],
    },
    {
        title: 'Patrikaa | Digital Invitation SaaS',
        shortTitle: 'Patrikaa',
        description: 'A scalable full-stack digital invitation SaaS for the Indian market. Features a custom visual editor, theme engine, and high-performance asset rendering built with Next.js and React.',
        imageUrl: '/images/patrikaa-demo.png',
        imageHint: 'Patrikaa digital invitation SaaS platform',
        tags: ['Next.js', 'SaaS', 'React', 'Tailwind CSS', 'Framer Motion'],
        category: 'SaaS',
        liveUrl: 'https://patrikaa.vercel.app/',
        repoUrl: 'https://github.com/vj-shrinath/Patrikaa',
        isFeatured: true,
        serviceRelevance: ['web-development', 'full-stack-development', 'react-development', 'web-app-development'],
    },
    {
        title: 'Shri Gajanan Bhaktisagar',
        shortTitle: 'Shri Gajanan Bhaktisagar',
        description: 'A devotional Android application built with Java, featuring localized content delivery, offline access, and a user-focused UI serving thousands of daily active users on the Google Play Store.',
        imageUrl: 'https://play-lh.googleusercontent.com/Vf59CLmlYcnGQACaQzj2LE-_RLN7QQI-PM85oJAJKDulIqszZGWRmAHTIMAiCoKwmnw=w480-h960-rw',
        imageHint: 'Shri Gajanan Bhaktisagar Android devotional application',
        tags: ['Android', 'Java', 'Mobile Development'],
        category: 'Mobile',
        liveUrl: 'https://play.google.com/store/apps/details?id=com.shri_gajanan_bhaktisagar&hl=en-us',
        isFeatured: true,
        serviceRelevance: ['mobile-app-development'],
    },
    {
        title: 'MVS Photography | B2B Management Tool',
        shortTitle: 'MVS Photography',
        description: 'A professional B2B tool for photographers to automate quotations and service management. Built with Flutter and Firebase, featuring real-time PDF generation and secure admin controls.',
        imageUrl: 'https://lh3.googleusercontent.com/pw/AP1GczO-OGLmVmgphBNkts7BQYP6CI-L8qcVt7tkPzQd4UUEWthizqxzA_sJV_-aCnoD2OTQTxMtMTsECtLlmreAk4BQVDGH1nn-Vhr7GoXOkc-PWW7mWinnNbSX25b4138QFI9FQymJDxb-ilLiF1wHoBHw=w1626-h915-s-no-gm',
        imageHint: 'MVS Photography B2B management application interface',
        tags: ['Flutter', 'Dart', 'Firebase', 'PDF Generation'],
        category: 'Mobile',
        isFeatured: true,
        serviceRelevance: ['flutter-development', 'mobile-app-development', 'web-app-development'],
    },
    {
        title: 'Shaurya Softrack',
        shortTitle: 'Shaurya Softrack',
        description: 'A corporate website for a GPS and FASTag distribution business. Features a modern UI with service details, responsive design, and partner integration.',
        imageUrl: '/images/shaurya-softrack.png',
        imageHint: 'Shaurya Softrack corporate business website',
        tags: ['HTML', 'CSS', 'JavaScript'],
        category: 'Web',
        liveUrl: 'https://shaurya-softrack.vercel.app/',
        serviceRelevance: ['web-development'],
    },
    {
        title: 'Digital Menu Card',
        shortTitle: 'Digital Menu Card',
        description: 'A restaurant menu card system where restaurants register, add category-wise menus, and generate QR codes for tables. Customers scan the code to access the full menu.',
        imageUrl: '/images/digital-menucard.jpg',
        imageHint: 'Digital Menu Card restaurant QR code menu system',
        tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
        category: 'Web App',
        liveUrl: 'https://digital-menucard.web.app/hotel-marathi',
        repoUrl: 'https://github.com/vj-shrinath/digital-menu-card',
        serviceRelevance: ['web-development', 'web-app-development', 'full-stack-development'],
    },
    {
        title: 'Developer Portfolio',
        shortTitle: 'Developer Portfolio',
        description: 'A high-performance, SEO-optimized portfolio built with Next.js 15, Tailwind CSS, and Framer Motion. Features glassmorphism UI, structured data, and responsive design.',
        imageUrl: '/images/Personal Portfolio Website project.png',
        imageHint: 'Modern developer portfolio website built with Next.js',
        tags: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'SEO'],
        category: 'Web',
        liveUrl: '#',
        repoUrl: 'https://github.com/vj-shrinath/vjshrinath',
        serviceRelevance: ['web-development', 'react-development'],
    },
];

export const featuredProjects = projects.filter(p => p.isFeatured);

export function getProjectsByService(serviceSlug: string): Project[] {
    return projects.filter(p => p.serviceRelevance.includes(serviceSlug));
}

// ─── Services ────────────────────────────────────────────────────────────────

export interface ServiceData {
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    metaTitle: string;
    metaDescription: string;
    h1: string;
    heroSubtext: string;
    icon: LucideIcon;
    primaryKeyword: string;
    secondaryKeywords: string[];
    whoIsItFor: string[];
    problemsSolved: string[];
    features: string[];
    technologies: string[];
    whatsappMessage: string;
    ctaText: string;
}

export const services: ServiceData[] = [
    {
        slug: 'web-development',
        title: 'Custom Web Development',
        shortTitle: 'Web Development',
        description: 'Modern, fast websites for businesses and startups — built with clean code, responsive design, and search visibility in mind.',
        metaTitle: 'Custom Web Development Services | Vijay Shrinath',
        metaDescription: 'Get a fast, SEO-friendly custom website built with modern technologies. Freelance web developer in India specializing in business websites, landing pages, and corporate web platforms.',
        h1: 'Custom Web Development Services',
        heroSubtext: 'I build modern, fast, SEO-friendly websites designed to help your business grow. From business sites to landing pages, every project is built with clean code and search visibility in mind.',
        icon: Globe,
        primaryKeyword: 'custom web development services',
        secondaryKeywords: ['custom web development', 'web development company India', 'business website development'],
        whoIsItFor: ['Small and medium businesses needing a professional online presence', 'Startups launching their first website', 'Companies looking to redesign an outdated website', 'Agencies needing white-label development'],
        problemsSolved: ['Slow, outdated websites that hurt search rankings', 'Poor mobile experience losing potential customers', 'Websites that look good but don\'t generate inquiries', 'Sites built on website builders that can\'t scale'],
        features: ['Responsive design across all devices', 'On-page SEO from the ground up', 'Fast loading times optimized for Core Web Vitals', 'Clean, maintainable code', 'Content management integration', 'Analytics and conversion tracking setup'],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
        whatsappMessage: WHATSAPP_MESSAGES.webDevelopment,
        ctaText: 'Discuss Your Website Project',
    },
    {
        slug: 'full-stack-development',
        title: 'Full-Stack Development',
        shortTitle: 'Full-Stack',
        description: 'End-to-end development — frontend, backend, databases, APIs, authentication, and deployment.',
        metaTitle: 'Hire a Full Stack Developer in India | Vijay Shrinath',
        metaDescription: 'Hire a freelance full-stack developer for your web project. Frontend, backend, databases, APIs, authentication, and deployment — handled end to end.',
        h1: 'Hire a Full-Stack Developer',
        heroSubtext: 'I handle the entire stack — from frontend interfaces to backend APIs, database architecture, authentication, and deployment. One developer, one point of contact, full accountability.',
        icon: Layers,
        primaryKeyword: 'hire full stack developer',
        secondaryKeywords: ['full stack developer India', 'freelance full stack developer'],
        whoIsItFor: ['Startups needing a single developer to handle everything', 'Businesses building custom internal tools', 'Founders building an MVP', 'Teams needing backend + frontend expertise'],
        problemsSolved: ['Managing multiple developers for one project', 'Communication gaps between frontend and backend teams', 'Slow development cycles', 'Inconsistent code quality across the stack'],
        features: ['Frontend development with React and Next.js', 'Backend APIs with Node.js and Express', 'Database design and management', 'Authentication and user management', 'Third-party API integrations', 'Deployment and DevOps setup'],
        technologies: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Firebase', 'Supabase', 'Cloudflare'],
        whatsappMessage: WHATSAPP_MESSAGES.fullStack,
        ctaText: 'Hire Me for Full-Stack Development',
    },
    {
        slug: 'react-development',
        title: 'React / Next.js Development',
        shortTitle: 'React / Next.js',
        description: 'High-performance modern web applications built with React and Next.js — fast, maintainable, and scalable.',
        metaTitle: 'Hire a React Developer | Vijay Shrinath',
        metaDescription: 'Hire a freelance React and Next.js developer. I build high-performance, modern web applications with server-side rendering, static generation, and component-based architecture.',
        h1: 'Hire a React & Next.js Developer',
        heroSubtext: 'I use React and Next.js to build modern, maintainable web applications. Server-side rendering, static generation, component-based architecture — your project gets the right approach for the right problem.',
        icon: Code,
        primaryKeyword: 'hire React developer',
        secondaryKeywords: ['hire ReactJS developer', 'React developer for hire', 'Next.js development', 'React web development'],
        whoIsItFor: ['Companies building modern web applications', 'Startups using React/Next.js', 'Agencies needing React expertise', 'Teams migrating to React'],
        problemsSolved: ['Legacy frontend that\'s hard to maintain', 'Poor page performance and slow load times', 'SEO challenges with client-side rendering', 'Difficulty scaling the frontend codebase'],
        features: ['Component-based architecture', 'Server-side rendering (SSR)', 'Static site generation (SSG)', 'API route development', 'State management', 'Performance optimization'],
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'React Hook Form'],
        whatsappMessage: WHATSAPP_MESSAGES.react,
        ctaText: 'Hire Me for a React Project',
    },
    {
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        shortTitle: 'Mobile Apps',
        description: 'Android and cross-platform mobile applications built for performance, usability, and real-world deployment.',
        metaTitle: 'Mobile App Development in India | Vijay Shrinath',
        metaDescription: 'Hire a mobile app developer in India. I build Android and cross-platform apps with Flutter, Java, and Firebase — from concept to Play Store deployment.',
        h1: 'Hire a Mobile App Developer in India',
        heroSubtext: 'I build Android and cross-platform mobile applications designed for real users. From concept to Play Store deployment, every app is built for performance, usability, and maintainability.',
        icon: Smartphone,
        primaryKeyword: 'hire mobile app developer in India',
        secondaryKeywords: ['mobile app development', 'Android app development', 'Flutter app development'],
        whoIsItFor: ['Businesses needing a mobile presence', 'Startups building mobile-first products', 'Companies extending web apps to mobile', 'Organizations needing internal mobile tools'],
        problemsSolved: ['No mobile presence in a mobile-first market', 'Poor user experience on mobile web', 'Managing separate codebases for different platforms', 'Slow app performance and poor store reviews'],
        features: ['Native Android development', 'Cross-platform development with Flutter', 'Backend and API integration', 'Push notifications', 'Offline functionality', 'Play Store deployment and optimization'],
        technologies: ['Flutter', 'Dart', 'Java', 'Firebase', 'Supabase', 'REST APIs'],
        whatsappMessage: WHATSAPP_MESSAGES.mobile,
        ctaText: 'Discuss Your App Project',
    },
    {
        slug: 'flutter-development',
        title: 'Flutter Development',
        shortTitle: 'Flutter',
        description: 'Production-ready cross-platform applications built with Flutter and Dart — one codebase, multiple platforms.',
        metaTitle: 'Hire a Flutter Developer | Vijay Shrinath',
        metaDescription: 'Hire a freelance Flutter developer in India. I build cross-platform mobile applications with Flutter and Dart, from UI design to backend integration and deployment.',
        h1: 'Hire a Flutter Developer',
        heroSubtext: 'I build production-ready cross-platform applications with Flutter. One codebase, consistent UI across platforms, and fast development cycles — without compromising on quality.',
        icon: Smartphone,
        primaryKeyword: 'hire Flutter developer',
        secondaryKeywords: ['Flutter app development', 'Flutter mobile app development', 'Flutter developer India'],
        whoIsItFor: ['Startups wanting to launch on Android quickly', 'Businesses needing cross-platform apps', 'Companies with existing Flutter projects', 'Teams looking for cost-effective mobile development'],
        problemsSolved: ['High cost of maintaining separate native codebases', 'Inconsistent UI across platforms', 'Slow mobile development cycles', 'Difficulty finding Flutter expertise'],
        features: ['Custom widget development', 'State management implementation', 'Firebase and Supabase integration', 'REST API integration', 'Custom animations and transitions', 'Play Store deployment'],
        technologies: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'REST APIs', 'Provider/Riverpod'],
        whatsappMessage: WHATSAPP_MESSAGES.flutter,
        ctaText: 'Hire Me for a Flutter Project',
    },
    {
        slug: 'web-app-development',
        title: 'Custom Web Application Development',
        shortTitle: 'Web Apps',
        description: 'Dashboards, SaaS products, management systems, and business tools built with scalable modern architecture.',
        metaTitle: 'Custom Web Application Development | Vijay Shrinath',
        metaDescription: 'Get a custom web application built — dashboards, SaaS products, admin panels, booking systems, and business tools. Scalable architecture with modern frameworks.',
        h1: 'Custom Web Application Development',
        heroSubtext: 'I build custom web applications that solve real business problems — dashboards, SaaS products, admin panels, booking systems, and internal tools built with scalable, maintainable architecture.',
        icon: Layers,
        primaryKeyword: 'custom web app development',
        secondaryKeywords: ['SaaS development', 'custom web application', 'web application development'],
        whoIsItFor: ['Businesses needing custom internal tools', 'Founders building SaaS products', 'Companies replacing spreadsheets with proper systems', 'Organizations needing admin panels and dashboards'],
        problemsSolved: ['Manual business processes that waste time', 'Outgrowing spreadsheets and basic tools', 'No visibility into business operations', 'Off-the-shelf software that doesn\'t fit your workflow'],
        features: ['Custom dashboard development', 'Admin panel and CMS building', 'User authentication and role management', 'Database design and optimization', 'API development and integration', 'Real-time data and notifications'],
        technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'MongoDB', 'Supabase', 'Firebase', 'Cloudflare'],
        whatsappMessage: WHATSAPP_MESSAGES.webApp,
        ctaText: 'Discuss Your Web App',
    },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
    return services.find(s => s.slug === slug);
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export interface FAQItem {
    question: string;
    answer: string;
}

export const homepageFaqs: FAQItem[] = [
    {
        question: 'How can I hire a freelance web developer?',
        answer: 'You can reach out directly through WhatsApp or submit a project enquiry form on this website. I typically respond within a few hours and we can discuss your project requirements, timeline, and budget to see if it\'s a good fit.',
    },
    {
        question: 'What technologies do you use?',
        answer: 'I primarily work with React, Next.js, Node.js, and Tailwind CSS for web development. For mobile apps, I use Flutter and Java. On the backend, I work with PostgreSQL, MongoDB, Firebase, and Supabase. I choose the right technology based on each project\'s specific requirements.',
    },
    {
        question: 'Can you build a custom web application?',
        answer: 'Yes. I build custom web applications including dashboards, admin panels, SaaS products, booking systems, and business management tools. Each application is designed around your specific business needs and built with scalable architecture.',
    },
    {
        question: 'Do you develop mobile apps?',
        answer: 'Yes. I build Android and cross-platform mobile applications using Flutter and Java. From concept to Play Store deployment, I handle the complete development process including UI design, backend integration, and deployment.',
    },
    {
        question: 'Do you work with startups?',
        answer: 'Absolutely. I work with startups at various stages — from founders building their first MVP to growing companies that need to scale their product. I understand the need for fast iteration, clean architecture, and cost-effective development.',
    },
    {
        question: 'Do you work with international clients?',
        answer: 'Yes. While I\'m based in Pune, India, I work with clients across India and internationally. I\'m comfortable with async communication, remote collaboration, and working across time zones.',
    },
    {
        question: 'What is your development process?',
        answer: 'My process follows six stages: Discover (understanding your business and requirements), Plan (defining scope and technology), Build (development with clean, maintainable code), Test (functionality, performance, and accessibility testing), Launch (deployment and production verification), and Improve (ongoing maintenance and iteration).',
    },
    {
        question: 'How much does custom web development cost?',
        answer: 'Project costs depend on scope, complexity, timeline, and features required. I provide detailed proposals after understanding your requirements. Feel free to reach out on WhatsApp or submit a project enquiry to discuss your budget and needs.',
    },
    {
        question: 'Do you provide ongoing maintenance?',
        answer: 'Yes. I offer ongoing maintenance and support after launch. This includes bug fixes, performance monitoring, feature updates, and security patches depending on your needs.',
    },
];

// ─── Development Process ─────────────────────────────────────────────────────

export const developmentProcess = [
    {
        step: 1,
        title: 'Discover',
        description: 'Understand the business, users, and requirements.',
        icon: MessageSquare,
    },
    {
        step: 2,
        title: 'Plan',
        description: 'Define scope, architecture, technology, and milestones.',
        icon: FileText,
    },
    {
        step: 3,
        title: 'Build',
        description: 'Develop the product with maintainable, scalable code.',
        icon: Code,
    },
    {
        step: 4,
        title: 'Test',
        description: 'Validate functionality, responsiveness, performance, and accessibility.',
        icon: Shield,
    },
    {
        step: 5,
        title: 'Launch',
        description: 'Deploy and verify the production environment.',
        icon: Rocket,
    },
    {
        step: 6,
        title: 'Improve',
        description: 'Support iteration, maintenance, and optimization.',
        icon: TrendingUp,
    },
];

// ─── Certifications ──────────────────────────────────────────────────────────

export const certifications = [
    {
        title: 'Front End Web Development Ultimate Guide',
        issuer: 'Udemy',
        date: 'August 2025',
        url: 'https://www.udemy.com/certificate/UC-d06e131f-872d-4046-9428-2e816ad66451/',
    },
    {
        title: 'Web Development Internship',
        issuer: 'Prodigy InfoTech',
        date: 'March 2025',
        url: 'https://drive.google.com/file/d/1Od3fzOmCW-nIgdp-6IszARvlrARHbTl5/view?usp=sharing',
    },
    {
        title: 'JAVA Language Course',
        issuer: 'HopeConflict E-learning and IT Solutions Pvt. Ltd.',
        date: 'January 2025',
        url: 'https://drive.google.com/file/d/1NDo_lHz-IJC6DHhqsATOZl7tmc8uLVe2/view?usp=sharing',
    },
    {
        title: 'HTML, JavaScript, & Bootstrap - Certification Course',
        issuer: 'Udemy & YouAccel Training',
        date: 'November 2020',
        url: 'https://www.udemy.com/certificate/UC-962a9b85-4207-439b-bc1c-0b4d121baacf/',
    },
];

// ─── Recommendations ─────────────────────────────────────────────────────────

export const recommendations = [
    {
        text: "During this period, we found him very dedicated and responsible towards his duty. He possesses extraordinary interpersonal skills and knowledge, which helped him complete all his tasks on time. He is a true team player and has performed several tasks and hands-on during this course period, which includes Java programming along with several pieces of training at HopeConflict. He is our respectable candidate, and we wish him good luck in his future endeavors.",
        author: 'Ganesh R. Awasthi',
        title: 'Chief Executive Officer',
        company: 'HopeConflict E-Learning and IT Solutions',
        url: CONTACT.recommendationUrl,
    },
];

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services', children: services.map(s => ({ label: s.shortTitle, href: `/${s.slug}` })) },
    { label: 'Projects', href: '/#projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];
