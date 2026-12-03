import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// RATIONALE: Centralized localization configuration ensuring 100% data fidelity between English and Arabic.
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "ar",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            qualification: "Experience",
            leadership: "Leadership",
            services: "Services",
            portfolio: "Projects",
            work: "Projects",
            contact: "Contact",
            cv: "Download CV",
          },
          caseStudy: {
            "heading": "Case Study",
            "labels": {
              "challenge": "The Challenge",
              "role": "My Role",
              "decisions": "Key Decisions",
              "result": "Result"
            },
            "bymona": {
              "challenge": "An e-commerce store that sells to both retail customers and wholesalers, with different prices, cart rules and checkout steps for each.",
              "role": "Front-end developer at The 4th Pyramid: built the storefront, cart, OTP login and multi-step checkout, and connected them to the Laravel REST API.",
              "decisions": "Zustand for cart and price-mode state, TanStack Query for caching product data, and Firebase Cloud Messaging plus Laravel Echo for live order updates.",
              "result": "One codebase that switches cleanly between retail and wholesale pricing, with real-time order tracking and a fast, responsive checkout on mobile."
            },
            "propix8": {
              "challenge": "A real-estate platform where users need to filter many listings and see them on a map without the site feeling slow.",
              "role": "Front-end developer at The 4th Pyramid: built the listing pages, filters, property details and Google Maps integration.",
              "decisions": "Mobile-first layouts, lazy-loaded media and route-level code splitting, with filters kept in sync with the URL so searches are shareable.",
              "result": "A responsive property search with interactive maps and video tours, scoring 90+ on Google Lighthouse."
            },
            "cihost": {
              "challenge": "A hospitality platform that must look and work perfectly in both Arabic (RTL) and English (LTR), with live content from an API.",
              "role": "Front-end developer at Modern Digital Solutions: built the showcase platform, booking forms and the bilingual layout system.",
              "decisions": "React 19 with Vite and TypeScript, TanStack Query v5 for API data, Zod-validated demo booking forms, and direction-aware components instead of duplicated layouts.",
              "result": "A single bilingual codebase covering hotels, resorts, chalets and Nile cruises, with an AI assistant section and clean, typed data fetching."
            },
            "hope": {
              "challenge": "Help families find missing persons using face recognition, community posts and fast notifications, plus tools for admins to moderate content.",
              "role": "Project leader and front-end lead for my graduation team at Sohag University: planned the screens, split the work and built the main user and admin interfaces.",
              "decisions": "Separate user and admin dashboards, real-time notifications, and reusable components shared between posts, reports and user management.",
              "result": "A complete platform with user, chat and admin analytics screens. The project was graded Excellent."
            }
          },
          hero: {
            greeting: "Hello, I'm",
            name: "Saeed Ramadan",
            role: "Front-End Developer (React.js & Next.js)",
            tagline:
              "I build fast, responsive web apps with React, Next.js and TypeScript: e-commerce, real-estate and bilingual (Arabic / English) platforms used by real customers.",
            availableStatus: "Available for Opportunities",
            workMode: "Full-Time & Remote",
            downloadCV: "Download CV",
            contactMe: "Get in Touch",
            exploreWork: "Explore Projects",
            copyEmail: "Copy Email",
            copyPhone: "Copy Phone",
            preferredForCalls: "Preferred for Calls",
            preferredForWhatsApp: "Preferred for WhatsApp",
            copied: "Copied!",
            location: "Kafr El Sheikh, Egypt",
            stats: {
              experience: "2+ Years Experience",
              projects: "20+ Projects Completed",
              performance: "90+ Lighthouse Score",
            },
            activeRoles: {
              badge: "Current Role",
              modernDigital: {
                company: "Modern Digital Solutions",
                role: "Front-End Developer (Next.js & React 19)",
              },
              pyramid: {
                company: "The 4th Pyramid (الهرم الرابع)",
                role: "Leading Front-End (Bynona & Propix8)",
              },
              deci: {
                company: "DECI – MCIT (أشبال مصر الرقمية)",
                role: "Programming Instructor (100+ Students)",
              },
            },
          },
          about: {
            subtitle: "About Me",
            terminalHint: "Prefer the keyboard? Type help below.",
            title: "Building Fast, Reliable Front-Ends",
            role: "Front-End Developer (React & Next.js)",
            description:
              "Computer Science graduate and Front-End Developer building production web apps with React.js and Next.js. I turn Figma designs into responsive, accessible interfaces, connect them to REST APIs, and manage data with Zustand and TanStack Query. I care about performance, clean reusable components, and Arabic / English (RTL / LTR) support. Since 2022 I have also taught programming and React to 150+ students, which keeps my fundamentals sharp.",
            stats: {
              expValue: "2+",
              expLabel: "Years of Experience",
              projectsValue: "20+",
              projectsLabel: "Delivered Projects",
              satisfactionValue: "150+",
              satisfactionLabel: "Students Trained Since 2022",
              gradeValue: "A+",
              gradeLabel: "Graduation Grade: Excellent",
            },
            pillars: {
              p1_title: "Clean Component Architecture",
              p1_desc: "Strict separation of concerns, custom hooks, and modular UI components.",
              p2_title: "Performance & Lighthouse 90+",
              p2_desc: "Optimized bundle sizes, responsive asset loading, and smooth 60fps animations.",
              p3_title: "Real-Time & API Integration",
              p3_desc: "Seamless communication via Axios, Laravel Echo, Pusher, and Firebase Cloud Messaging.",
            },
          },
          skills: {
            badge: "Technical Stack",
            title: "Skills & Tools",
            subtitle: "What I use day to day, grouped by what it is for.",
            categories: {
              react: {
                title: "React & Next.js Architecture",
                subtitle: "Next.js (App Router), React 19, server/client patterns, and scalable web apps",
              },
              state: {
                title: "State & Data Fetching",
                subtitle: "Predictable client-side stores and optimized server caching",
              },
              ui: {
                title: "UI & Motion",
                subtitle: "Fluid micro-interactions, responsive design, and bi-directional RTL/LTR",
              },
              apis: {
                title: "APIs & Real-Time",
                subtitle: "RESTful integration, WebSockets, and push notifications",
              },
              engineering: {
                title: "Tooling & Verification",
                subtitle: "Type safety, build systems, SEO, and schema validation",
              },
              ai: {
                title: "AI-Assisted Development",
                subtitle: "Shipping faster with AI coding tools while owning every line, plus AI APIs inside web apps",
              },
            },
          },
          qualification: {
            badge: "Career Roadmap",
            title: "Experience & Mentorship",
            subtitle: "Where I have built products and where I have taught.",
            tabWork: "Professional Experience",
            tabTeaching: "Instruction & Mentorship",
            showMore: "Show details",
            showLess: "Show less",
            teachingGroupTitle: "Programming & React Instructor",
            teachingGroupSubtitle: "Since 2022: 150+ students trained across academies and a national initiative. Tap a role for details.",
            current: "Present",
            govInitiative: "Egyptian Government Initiative (MCIT)",
            roles: {
              modernDigital: {
                title: "Front-End Developer (Part-Time / Remote)",
                company: "Modern Digital Solutions",
                date: "Sep 2026 – Nov 2026",
                location: "Remote / Part-Time",
                bullet1: "Modern Web Architecture & Next.js: Engineered scalable, high-performance web applications using Next.js, React 19, TypeScript, and Tailwind CSS v4 with full bilingual (Arabic RTL / English LTR) support.",
                bullet2: "CiHost (Hospitality Platform): Built a spec-driven showcase platform featuring custom hooks architecture, dynamic API data fetching (TanStack Query v5), Zod-validated demo booking forms, interactive SVG node diagrams, and direction-aware layout controls.",
                bullet3: "Tafaul (Creative Agency Platform): Developed an enterprise agency platform with independent URL-based dual routing (/ for AR / /en/ for EN), zero-flash persistent page headers, pixel-perfect Arabic typography alignment, and strict TypeScript safety.",
                bullet4: "Advanced State & Performance: Implemented structured UI state management via Zustand v5, server-state caching with React Query, dynamic route code-splitting with React.lazy, and custom Axios interceptors adding Accept-Language headers.",
              },
              pyramid: {
                title: "Front-End Developer (React.js)",
                company: "The 4th Pyramid (الهرم الرابع)",
                date: "Jan 2026 – Present",
                location: "On-Site / Full-Time",
                bullet1: "Bynona Platform: Leading front-end development of a premium e-commerce platform supporting retail and wholesale price modes with dynamic logic.",
                bullet2: "Advanced State & Data: Implementing complex state management using Zustand and optimizing data fetching with TanStack React Query for a seamless user experience.",
                bullet3: "Real-time Capabilities: Integrating Firebase Cloud Messaging (FCM) and Laravel Echo/Pusher for real-time notifications and order tracking.",
                bullet4: "Propix8 Platform: Leading front-end development of a high-end real estate platform using React.js and Tailwind CSS with interactive Google Maps integration.",
              },
              ahdaf: {
                title: "Front-End Developer (Part-Time / Remote)",
                company: "Ahdaf Web Company",
                date: "May 2026 – June 2026",
                location: "Remote / Part-Time",
                bullet1: "Feature Enhancements: Upgraded and enhanced the front-end of the \"Block Star\" wooden e-commerce platform using React 19 and Tailwind CSS v4.",
                bullet2: "AI Image Generation: Core contribution involved building an in-app \"AI Design Studio\" directly from the front-end, integrating Pollinations AI API to enable real-time custom board generation from text prompts.",
                bullet3: "E-Commerce & Auth Updates: Refined the checkout flow, integrated dynamic shipping / address dropdowns, and improved environment-agnostic token handling for seamless social login.",
              },
              deci: {
                title: "Programming Instructor (Part-Time / Remote)",
                company: "Digital Egypt Cubs Initiative (DECI) – MCIT via E-Youth",
                date: "Apr 2026 – Aug 2026",
                location: "Remote / Part-Time (Egyptian MCIT Initiative)",
                bullet1: "Impactful Mentorship: Led technical training for 100+ students, guiding them through computer science fundamentals and the logic of modern programming languages.",
                bullet2: "Foundational Instruction: Delivered comprehensive lessons on Programming Fundamentals and problem-solving methodologies, ensuring students build a robust logical foundation.",
                bullet3: "Strategic National Contribution: Collaborated with E-Youth and the Egyptian Ministry of Communications and Information Technology (MCIT) within the Digital Egypt Cubs Initiative (DECI) to empower the next generation of Egyptian tech talent.",
              },
              coody: {
                title: "React JS Instructor",
                company: "Coody Academy",
                date: "Feb 2026 – Oct 2026",
                location: "Hybrid / Mentorship",
                bullet1: "Advanced Technical Training: Delivered intensive sessions on modern React JS development, covering advanced topics including React 19, Virtual DOM concepts, and Component Architecture.",
                bullet2: "Practical Project Mentoring: Guided students through building real-world applications, such as a comprehensive To-Do List app integrated with GitHub and deployed via Vercel.",
                bullet3: "Deep Dive into Core Concepts: Provided expert instruction on essential React features: State Management, Props, Conditional Rendering, Hooks (mapping, lists), and Form Handling.",
                bullet4: "API & Integration Mastery: Taught students how to bridge the gap between frontend and backend through JavaScript API integration and handling asynchronous data flows.",
              },
              fekra: {
                title: "Programming Instructor (Part-Time / Remote)",
                company: "FEKRA Academy",
                date: "Mar 2026 – May 2026",
                location: "Remote / Part-Time",
                bullet1: "Taught programming fundamentals and web development through live online sessions with hands-on exercises.",
                bullet2: "Guided students through small projects, code reviews, and debugging to build practical problem-solving skills.",
              },
              tariq: {
                title: "Programming Instructor",
                company: "Tariq E Shewy Academy",
                date: "Dec 2025 – Mar 2026",
                location: "Hybrid",
                bullet1: "Delivered comprehensive training in Web Development (HTML, CSS, React) and Python for diverse age groups.",
                bullet2: "Developed project-based curricula and provided technical mentorship to 50+ students.",
              },
              alphaprog: {
                title: "Online Programming Instructor",
                company: "Freelance & AlphaProg",
                date: "Oct 2022 – Jan 2025",
                location: "Remote",
                bullet1: "Conducted interactive sessions on Web Development and Scratch logic building.",
                bullet2: "Provided real-time code debugging and technical support for students.",
              },
            },
          },
          leadership: {
            badge: "Community & Impact",
            title: "Leadership & Activities",
            subtitle: "Demonstrated academic leadership, collegiate competitive programming, and developer advocacy.",
            items: {
              smartHead: {
                role: "Head of the Academic Committee",
                org: "SMART Family",
                date: "March 1, 2024",
                desc: "Led academic workshops, structured software engineering tracks, and guided junior developers.",
                badge: "Leadership",
              },
              smartVice: {
                role: "Vice Head of Academic Committee",
                org: "SMART Family",
                date: "July 2023 – March 2024",
                desc: "Co-managed technical tracks, mentored peer coordinators, and organized university coding events.",
                badge: "Management",
              },
              ecpc: {
                role: "ECPC Contestant",
                org: "Egyptian Collegiate Programming Contest",
                date: "August 25, 2022",
                desc: "Competed in the national collegiate programming contest, solving algorithmic challenges under strict time constraints.",
                badge: "Competitive Programming",
              },
              gdsc: {
                role: "Core Team Member (Web Development)",
                org: "GDSC Sohag University",
                date: "November 2021",
                desc: "Delivered web development sessions, supported student developer communities, and shared Google tech resources.",
                badge: "Community",
              },
              smartWeb: {
                role: "Leader of Web Section",
                org: "SMART Family Academic Committee",
                date: "July 2023 – November 2023",
                desc: "Designed hands-on curriculum for HTML, CSS, JavaScript, and React fundamentals.",
                badge: "Curriculum",
              },
              lifeMakers: {
                role: "Event Organizer",
                org: "Life Makers Foundation",
                date: "November 2021",
                desc: "Organized social initiatives including Warm Campaign and Literacy Campaign.",
                badge: "Volunteering",
              },
            },
          },
          education: {
            badge: "Academic Foundation",
            title: "Education & Degree",
            subtitle: "Rigorous computer science and artificial intelligence curriculum forming my technical foundation.",
            degree: "Bachelor of Computers and Artificial Intelligence",
            major: "Major: Computer Science",
            university: "Sohag University, Egypt",
            date: "September 2020 – July 2024",
            gpa: "GPA: 3.1 / 4.0 (Very Good)",
            gradProject: "Graduation Project: HOPE - Social Service Platform",
            projectGrade: "Grade: Excellent",
            keyStudies: "Key Studies: Data Structures, Algorithms, OOP, Database Systems, Software Engineering, AI & Computer Vision.",
          },
          portfolio: {
            badge: "Featured Work",
            title: "Selected Projects",
            subtitle: "Production web applications engineered with modern React, clean architecture, and responsive UX.",
            all: "All",
            professional: "Professional",
            personal: "Personal",
            grad: "Graduation",
            viewDemo: "Live Demo",
            viewDetails: "Case Study",
            showMore: "View All Projects",
            showLess: "Show Fewer Projects",
            techStack: "Tech Stack",
            fatmaMagdy: {
              title: "Fatma Magdy - Personal Branding Portfolio",
              desc: "Interactive portfolio and personal branding platform for Social Media & Content Specialist Fatma Magdy, showcasing viral campaigns and growth analytics.",
              details: {
                overview: "An interactive digital portfolio and resume platform engineered specifically for Social Media and Content Creation Specialist 'Fatma Magdy'. The platform focuses on highlighting Personal Branding, showcasing high-impact marketing campaigns, creative content formats, and data-driven brand growth strategies with a modern, harmonious visual palette.",
                features: {
                  f1: {
                    title: "Personal Branding & Visual Identity",
                    desc: "Distinctive design reflecting professionalism, harmonious contemporary color schemes, and a compelling personal brand vision.",
                  },
                  f2: {
                    title: "Content Strategies & Case Studies",
                    desc: "Live display of client account growth stats, viral hook examples, content funnels, and interactive creative post previews.",
                  },
                  f3: {
                    title: "Interactive UX & Cross-Device Fluidity",
                    desc: "Silky Framer Motion micro-interactions, high-speed asset performance, and adaptive mobile-first layout.",
                  },
                },
              },
            },
            srAcademy: {
              title: "SR Programming Academy - EdTech Platform",
              desc: "Modern educational platform and interactive developer hub for front-end engineering, algorithmic problem solving, and practical coding mentorship.",
              details: {
                overview: "An advanced educational platform and interactive developer hub built for Saeed Ramadan (Front-End Developer & Programming Instructor) dedicated to teaching coding through practical intuition and real-world application. The platform showcases specialized curriculums in UI development, logical thinking, problem-solving, student project showcases, and a streamlined live consultation booking engine.",
                features: {
                  f1: {
                    title: "Modern Curriculums & Front-End Tracks",
                    desc: "Comprehensive tracks covering modern web architecture (HTML, CSS, JS, React 19), logical foundations for youth, and production-grade client projects.",
                  },
                  f2: {
                    title: "Hands-on Mentorship & Code Reviews",
                    desc: "In-depth code reviews, career guidance, competitive programming contests, and real student project showcases.",
                  },
                  f3: {
                    title: "Direct Booking & Technical Consultations",
                    desc: "Instant scheduling for 1-on-1 and group coaching tracks, technical career guidance, and integrated WhatsApp direct channels.",
                  },
                },
              },
            },
            zakaaAcademy: {
              title: "Zakaa Academy - Saudi Curriculum Online Platform",
              desc: "Comprehensive online educational platform specialized in the Saudi National Curriculum across all grades, featuring standardized test prep and direct WhatsApp booking.",
              details: {
                overview: "An interactive educational platform and web portal developed for 'Zakaa Academy', specializing in online tutoring for the Saudi National Curriculum across elementary, middle, and high school stages. The platform features a vibrant brand identity, rapid mobile-first responsiveness, structured curriculums, standardized testing programs (Qudurat & Tahsili), parent tracking frameworks, and an instant WhatsApp-integrated booking engine.",
                features: {
                  f1: {
                    title: "Comprehensive Saudi Curriculum & Grades",
                    desc: "Full coverage for elementary, middle, and high school grades with interactive video lessons and standardized test prep (Qudurat & Tahsili).",
                  },
                  f2: {
                    title: "Honor Board & Parent Follow-up",
                    desc: "Student achievement honor roll, certified appreciation certificates, periodic progress tracking, and verified parent testimonials.",
                  },
                  f3: {
                    title: "Instant WhatsApp Booking Engine",
                    desc: "Instant one-click course enrollment, automated WhatsApp appointment coordination, and ultra-fast responsive interactions.",
                  },
                },
              },
            },
            clickNest: {
              title: "ClickNest - Digital Growth Agency & High-Performance Web",
              desc: "Full-service digital growth agency specialized in brand identity engineering, paid advertising campaigns (PPC), high-speed web development, and ROI-driven marketing ecosystems.",
              details: {
                overview: "An ultra-modern digital agency platform engineered for 'ClickNest', specializing in brand identity architecture, performance marketing, and high-impact digital growth strategies. The web platform delivers a sleek, fluid experience showcasing tailored growth strategies, rapid web engineering, SEO optimization, and social media management to scale businesses into market leaders.",
                features: {
                  f1: {
                    title: "Digital Growth & Brand Identity",
                    desc: "Comprehensive brand architecture, in-depth market & competitor intelligence, and custom sustainable growth scaling frameworks.",
                  },
                  f2: {
                    title: "Targeted Performance Marketing (PPC)",
                    desc: "High-converting paid ad campaigns, multi-platform social media leadership, and persuasive creative content production.",
                  },
                  f3: {
                    title: "High-Speed Web Architecture & SEO",
                    desc: "Ultra-fast responsive web applications, advanced search engine optimization (SEO), and transparent ROI performance dashboards.",
                  },
                },
              },
            },
            cihost: {
              title: "CiHost - Cloud Hospitality Platform",
              desc: "Comprehensive cloud-based property management system (PMS) and hospitality ecosystem engineered for hotels, resorts, chalets, and tourist cruises.",
              details: {
                overview: "CiHost is an enterprise cloud hospitality management system built to streamline front-desk operations, OTA channel distribution (Booking, Expedia), multi-sector room allocations, dining POS, and automated guest communications.",
                features: {
                  f1: {
                    title: "PMS & Front Office",
                    desc: "Instant check-in/out, live room status matrix, guest history, and automated booking dispatch.",
                  },
                  f2: {
                    title: "Smart Channel Manager",
                    desc: "Bi-directional real-time rate & inventory synchronization with global booking engines (OTAs).",
                  },
                  f3: {
                    title: "AI Hospitality Assistant",
                    desc: "Integrated intelligent conversational widget for instantaneous guest support, automated inquiries, and booking advice.",
                  },
                  f4: {
                    title: "F&B Dining & POS Billing",
                    desc: "Point of sale integration connecting hotel restaurants, room service bills, and inventory control.",
                  },
                  f5: {
                    title: "Multi-Sector Hospitality",
                    desc: "Specialized architectures covering hotels, resorts, furnished chalets, hostels, and Nile floating cruises.",
                  },
                },
              },
            },
            bymona: {
              title: "Bynona - E-Commerce Platform",
              desc: "Premium e-commerce platform supporting retail & wholesale price modes, Zustand state management, and real-time order tracking.",
              details: {
                overview: "Bynona is an enterprise-grade e-commerce application supporting multi-tier pricing (retail/wholesale), dynamic catalog filtering, real-time push notifications via Firebase FCM and Pusher, and multi-step checkout.",
                features: {
                  f1: {
                    title: "Retail & Wholesale Pricing",
                    desc: "Dynamic price calculation based on customer membership and tiered discounts.",
                  },
                  f2: {
                    title: "Dynamic Catalog & Filter",
                    desc: "Multi-parameter product filtering with categories, brands, price sliders, and instant search.",
                  },
                  f3: {
                    title: "Real-time Push Notifications",
                    desc: "Integrated Firebase FCM and Pusher channels for instant order status tracking.",
                  },
                },
              },
            },
            propix8: {
              title: "Propix8 - Real Estate Platform",
              desc: "High-end real estate solution with interactive Google Maps, advanced property search, unit comparisons, and 90+ Lighthouse score.",
              details: {
                overview: "Propix8 is a high-performance real estate platform featuring dynamic property filtering, interactive Google Maps integration, video tours, and an optimized mobile-first responsive architecture.",
                features: {
                  f1: {
                    title: "Interactive Units Explorer",
                    desc: "Comprehensive property grid with instant filtering, sorting, and image preview carousels.",
                  },
                  f2: {
                    title: "Property Comparison Engine",
                    desc: "Side-by-side spec comparison of multiple units covering space, amenities, and pricing.",
                  },
                  f3: {
                    title: "Google Maps Integration",
                    desc: "Spatial location mapping showing nearby landmarks, compounds, and service hubs.",
                  },
                  f4: {
                    title: "Tour & Visit Booking System",
                    desc: "Seamless calendar appointment scheduling directly with property managers.",
                  },
                },
              },
            },
            hope: {
              title: "HOPE - Social Service Platform",
              desc: "AI-powered social service platform for finding missing persons. Led front-end development as Project Leader. Graduation Grade: Excellent.",
              details: {
                overview: "HOPE is an AI-powered platform for locating missing persons through face recognition, community post management, real-time notifications, and admin analytics dashboards.",
                features: {
                  f1: {
                    title: "Missing Persons Search Engine",
                    desc: "AI facial recognition model matching reported missing cases with uploaded photos.",
                  },
                  f2: {
                    title: "Community Post & Feed",
                    desc: "Real-time feed for reports, case updates, comments, and emergency sightings.",
                  },
                  f3: {
                    title: "AI Chatbot & Assistant",
                    desc: "Smart conversational bot guiding users step-by-step through filing urgent reports.",
                  },
                  f4: {
                    title: "Admin Analytics Dashboard",
                    desc: "Comprehensive management panel with real-time statistics, case tracking, and moderation.",
                  },
                },
              },
            },
            affiliation: {
              companyProject: "Company Project",
              gradProject: "Graduation Project",
              personalProject: "Personal Project",
              modernName: "Modern Digital Solutions",
              modernBadge: "Modern Digital Solutions",
              modernDetail: "Official Company Project | Modern Digital Solutions (Front-End Architecture)",
              pyramidName: "The 4th Pyramid",
              pyramidBadge: "The 4th Pyramid Company",
              pyramidDetail: "Official Company Project | The 4th Pyramid (Leading Front-End)",
              sohagUniv: "Sohag University",
              gradBadge: "Graduation Project (Sohag Univ)",
              gradDetail: "Official Graduation Project | Faculty of Computers & AI, Sohag Univ (Grade A+)",
              personalBadge: "Personal Project",
              personalDetail: "Independent Personal Project | Concept & Implementation",
              freelanceBadge: "Freelance Project",
              freelanceDetail: "Freelance Client Project | Production Delivery",
            },
            projectDetails: {
              backToHome: "Back to Home",
              liveDemo: "Live App",
              overview: "Project Overview",
              keyFeatures: "Key Architecture & Features",
              techStack: "Technology Stack",
              gallery: "Interface & Screenshots Gallery",
              systemModules: "System Modules & Components",
              coreTech: "Core Technology",
            },
            srgym: {
              title: "SR-Gym Fitness Platform",
              desc: "Dynamic fitness management web application with workout schedules, exercise guides, and responsive UI.",
            },
            fastpizza: {
              title: "Fast React Pizza",
              desc: "Interactive pizza ordering application with geolocation delivery tracking and cart state synchronization.",
            },
            personalsite: {
              title: "Personal Portfolio v1",
              desc: "Foundational front-end portfolio showcasing clean component architecture and Framer Motion animations.",
            },
          },
          services: {
            badge: "Capabilities",
            title: "What I Deliver",
            subtitle: "End-to-end front-end engineering tailored for business scalability.",
            web: "Modern Web Applications",
            web_desc: "Building fast, SEO-friendly Single Page Applications (SPA) with React 19, TypeScript, and Tailwind CSS.",
            state: "State & Data Architecture",
            state_desc: "Designing resilient client stores with Zustand and robust server caching with TanStack React Query.",
            perf: "Performance & Accessibility",
            perf_desc: "Attaining 90+ Lighthouse scores with bundle splitting, asset compression, and mobile-first responsive layouts.",
            i18n: "Bi-directional RTL/LTR",
            i18n_desc: "Native English and Arabic localization with pixel-perfect typographic adjustments.",
          },
          contact: {
            badge: "Let's Connect",
            title: "Get in Touch",
            subtitle: "Open for full-time front-end engineering roles, contracts, and technical collaborations.",
            talkNow: "Send a Message",
            downloadCV: "Download CV",
            email: "Email",
            phone: "Phone / WhatsApp",
            location: "Location",
            emailVal: "saeedramadan82@gmail.com",
            phonePrimary: "Direct Calls",
            phonePrimaryNote: "Preferred for Calls",
            phonePrimaryVal: "+201032426483",
            phoneSecondary: "WhatsApp Chat",
            phoneSecondaryNote: "Preferred for WhatsApp",
            phoneSecondaryVal: "+201126488442",
            locationVal: "Kafr El Sheikh, Egypt",
            copy: "Copy",
            copied: "Copied!",
            call: "Call",
            chatWA: "WhatsApp",
            quickChatBannerTitle: "Fast Direct Communication",
            quickChatBannerDesc: "Direct call on 01032426483 (Preferred for Calls) or instant WhatsApp on 01126488442 (Preferred for WhatsApp).",
            directContact: "Direct Contact",
            quickMessage: "Quick Message",
            name: "Your Name",
            emailField: "Your Email",
            project: "Message Details",
            send: "Send Message",
            sendViaWA: "Send via WhatsApp",
            sending: "Preparing WhatsApp...",
            success_title: "WhatsApp Chat Ready!",
            success_desc: "Your message details have been formatted and directed to Saeed's WhatsApp (01126488442).",
            reopenWA: "Open WhatsApp Chat",
            send_another: "Send Another Message",
            error_submit: "An error occurred. Please try again.",
            errors: {
              name_min: "Name must be at least 3 characters.",
              email_invalid: "Please enter a valid email address.",
              project_min: "Message details must be at least 10 characters.",
            },
          },
          footer: {
            tagline: "Front-End Developer (React.js) dedicated to crafting high-performance, accessible web applications.",
            quickLinks: "Navigation",
            rights: "All rights reserved.",
            designedBy: "Engineered by Saeed Ramadan",
          },
          loader: {
            systemInitializing: "Initializing Front-End Architecture...",
            compilingVite: "Compiling React 19 & Tailwind v4 Core...",
            loadingModules: "Loading Interactive 3D Systems & Shaders...",
            readyPrompt: "System Ready. Click to Launch Saeed's Portfolio",
            clickAction: "Click Mouse / Tap to Enter",
            entering: "Engaging Quantum Portal...",
          },
          notFound: {
            badge: "Error 404 • Page Not Found",
            title: "Looks like you've reached an unknown route!",
            desc: "The page or resource you are looking for does not exist in Saeed's portfolio architecture. It might have been moved, renamed, or mistyped.",
            requestedPath: "Requested Route",
            systemStatus: "Router Status: 404 Not Found",
            backHome: "Back to Home",
            exploreProjects: "Explore Projects",
            contactMe: "Contact Saeed",
            quickNavigation: "Quick Navigation",
            developerNote: "All system services are operational. You can safely return to the main portfolio or reach out directly.",
          },
        },
      },
      ar: {
        translation: {
          nav: {
            home: "الرئيسية",
            about: "عني",
            skills: "المهارات",
            qualification: "الخبرات",
            leadership: "القيادة والأنشطة",
            services: "الخدمات",
            portfolio: "المشاريع",
            work: "المشاريع",
            contact: "تواصل معي",
            cv: "تحميل الـ CV",
          },
          caseStudy: {
            "heading": "دراسة الحالة",
            "labels": {
              "challenge": "التحدي",
              "role": "دوري",
              "decisions": "قرارات أساسية",
              "result": "النتيجة"
            },
            "bymona": {
              "challenge": "متجر إلكتروني بيبيع للعميل العادي ولتاجر الجملة، ولكل واحد أسعار وقواعد سلة وخطوات دفع مختلفة.",
              "role": "مطور واجهات أمامية في الهرم الرابع: بنيت واجهة المتجر والسلة وتسجيل الدخول بـ OTP والدفع على خطوات، وربطتهم بـ Laravel REST API.",
              "decisions": "Zustand لحالة السلة ونوع السعر، و TanStack Query لتخزين بيانات المنتجات، و Firebase Cloud Messaging مع Laravel Echo لتحديثات الطلبات اللحظية.",
              "result": "كود واحد بيبدّل بين سعر القطاعي والجملة بسلاسة، مع تتبع لحظي للطلبات وعملية دفع سريعة ومتجاوبة على الموبايل."
            },
            "propix8": {
              "challenge": "منصة عقارات المستخدم فيها محتاج يفلتر عدد كبير من العقارات ويشوفها على الخريطة من غير ما الموقع يبقى تقيل.",
              "role": "مطور واجهات أمامية في الهرم الرابع: بنيت صفحات العقارات والفلاتر وتفاصيل العقار وربط Google Maps.",
              "decisions": "تصميم Mobile-first، وتحميل الصور والفيديو عند الحاجة، وتقسيم الكود على مستوى الصفحات، والفلاتر متزامنة مع الـ URL علشان البحث يتشارك.",
              "result": "بحث عقارات متجاوب مع خرائط تفاعلية وجولات فيديو، وتقييم أكتر من 90 على Google Lighthouse."
            },
            "cihost": {
              "challenge": "منصة ضيافة لازم تشتغل وتظهر بشكل مثالي بالعربي (RTL) والإنجليزي (LTR)، ومحتواها جاي لحظياً من API.",
              "role": "مطور واجهات أمامية في Modern Digital Solutions: بنيت المنصة ونماذج الحجز ونظام التصميم ثنائي اللغة.",
              "decisions": "React 19 مع Vite و TypeScript، و TanStack Query v5 لبيانات الـ API، ونماذج حجز متحقق منها بـ Zod، ومكونات بتفهم الاتجاه بدل تكرار التصميم.",
              "result": "كود واحد ثنائي اللغة بيغطي الفنادق والمنتجعات والشاليهات والفنادق العائمة، مع قسم للمساعد الذكي وجلب بيانات منظم."
            },
            "hope": {
              "challenge": "مساعدة العائلات في إيجاد المفقودين بالتعرف على الوجوه والمنشورات المجتمعية والإشعارات السريعة، مع أدوات للمسؤولين لمراجعة المحتوى.",
              "role": "قائد المشروع ومسؤول الواجهة الأمامية لفريق التخرج في جامعة سوهاج: خططت الشاشات ووزعت الشغل وبنيت واجهات المستخدم والأدمن الأساسية.",
              "decisions": "لوحة تحكم منفصلة للمستخدم والأدمن، وإشعارات لحظية، ومكونات مشتركة بين المنشورات والبلاغات وإدارة المستخدمين.",
              "result": "منصة كاملة فيها شاشات المستخدم والشات وتحليلات الأدمن، والمشروع خد تقدير ممتاز."
            }
          },
          hero: {
            greeting: "أهلاً بك، أنا",
            name: "سعيد رمضان",
            role: "مطور واجهات أمامية (React.js & Next.js)",
            tagline:
              "ببني تطبيقات ويب سريعة ومتجاوبة بـ React و Next.js و TypeScript: متاجر إلكترونية ومنصات عقارات ومنصات ثنائية اللغة (عربي / إنجليزي) بيستخدمها عملاء حقيقيين.",
            availableStatus: "متاح لفرص العمل",
            workMode: "دوام كامل وعن بُعد",
            downloadCV: "تحميل الـ CV",
            contactMe: "تواصل معي",
            exploreWork: "استعرض المشاريع",
            copyEmail: "نسخ البريد",
            copyPhone: "نسخ الهاتف",
            preferredForCalls: "مفضل للاتصال",
            preferredForWhatsApp: "مفضل للواتساب",
            copied: "تم النسخ!",
            location: "كفر الشيخ، مصر",
            stats: {
              experience: "+2 سنوات خبرة",
              projects: "+20 مشروع مكتمل",
              performance: "90+ أداء Lighthouse",
            },
            activeRoles: {
              badge: "المنصب الحالي",
              modernDigital: {
                company: "شركة مودرن للحلول الرقمية",
                role: "مطور واجهات أمامية (Next.js & React 19)",
              },
              pyramid: {
                company: "The 4th Pyramid (الهرم الرابع)",
                role: "قيادة الواجهات الأمامية (Bynona & Propix8)",
              },
              deci: {
                company: "مبادرة أشبال مصر الرقمية (DECI) – وزارة الاتصالات",
                role: "مدرب وموجه برمجي (100+ طالب)",
              },
            },
          },
          about: {
            subtitle: "من أنا",
            terminalHint: "بتحب الكيبورد؟ اكتب help تحت.",
            title: "واجهات أمامية سريعة ويُعتمد عليها",
            role: "مطور واجهات أمامية متخصص في React و Next.js",
            description:
              "خريج علوم حاسب ومطور واجهات أمامية ببني تطبيقات ويب حقيقية بـ React.js و Next.js. بحوّل تصميمات Figma لواجهات متجاوبة وسهلة الاستخدام، وبربطها بالـ REST APIs، وبدير البيانات بـ Zustand و TanStack Query. بهتم بالأداء والمكونات النظيفة القابلة لإعادة الاستخدام ودعم العربي والإنجليزي (RTL / LTR). ومن 2022 بدرّس البرمجة و React، ودرّبت أكتر من 150 طالب، وده بيخلي أساسياتي قوية دايماً.",
            stats: {
              expValue: "2+",
              expLabel: "سنوات خبرة عملية",
              projectsValue: "20+",
              projectsLabel: "مشروع منجز",
              satisfactionValue: "150+",
              satisfactionLabel: "طالب تم تدريبهم منذ 2022",
              gradeValue: "ممتاز",
              gradeLabel: "مشروع التخرج",
            },
            pillars: {
              p1_title: "بنية مكونات نظيفة (Clean Architecture)",
              p1_desc: "فصل تام للمنطق البرمجي داخل Custom Hooks ومكونات UI نقية ومرنة.",
              p2_title: "أداء فائق و 90+ Lighthouse",
              p2_desc: "تحسين سرعة التحميل، وضغط الملفات، وتجربة سلسة 60 إطار في الثانية.",
              p3_title: "ربط واجهات البرمجة والوقت الفعلي",
              p3_desc: "تواصل فعال عبر Axios و Laravel Echo و Pusher و Firebase Cloud Messaging.",
            },
          },
          skills: {
            badge: "المهارات والتقنيات",
            title: "المهارات والأدوات",
            subtitle: "الأدوات اللي بستخدمها كل يوم، متقسمة حسب استخدامها.",
            categories: {
              react: {
                title: "هندسة React و Next.js",
                subtitle: "معمارية Next.js (App Router) و React 19 وبناء تطبيقات ويب متقدمة",
              },
              state: {
                title: "إدارة الحالة وجلب البيانات",
                subtitle: "إدارة حالة متوقعة وسلسة مع تخزين مؤقت فائق الكفاءة",
              },
              ui: {
                title: "التصميم والتفاعل الحركي",
                subtitle: "حركات تفاعلية ناعمة، تصميم متجاوب، ودعم كامل للعربية والإنجليزية",
              },
              apis: {
                title: "واجهات البرمجة والوقت الفعلي",
                subtitle: "تكامل RESTful كامل، إشعارات فورية عبر Firebase و Pusher",
              },
              engineering: {
                title: "الأدوات ومعايير الجودة",
                subtitle: "أمان الأنواع بـ TypeScript، فحص البيانات بـ Zod، واختبارات الأداء",
              },
              ai: {
                title: "التطوير بمساعدة الذكاء الاصطناعي",
                subtitle: "إنجاز أسرع بأدوات الـ AI مع فهم ومراجعة كل سطر، ودمج AI APIs داخل تطبيقات الويب",
              },
            },
          },
          qualification: {
            badge: "المسار المهني",
            title: "الخبرات العملية والتدريب",
            subtitle: "الأماكن اللي بنيت فيها منتجات حقيقية، والأماكن اللي درّست فيها.",
            tabWork: "الخبرات المهنية",
            tabTeaching: "التدريس والإرشاد التقني",
            showMore: "عرض التفاصيل",
            showLess: "عرض أقل",
            teachingGroupTitle: "مدرّب برمجة و React",
            teachingGroupSubtitle: "من 2022: دربت أكتر من 150 طالب في أكاديميات ومبادرة قومية. اضغط على أي دور للتفاصيل.",
            current: "حتى الآن",
            govInitiative: "مبادرة حكومية رسمية (وزارة الاتصالات المصرية)",
            roles: {
              modernDigital: {
                title: "مطور واجهات أمامية (دوام جزئي / عن بُعد)",
                company: "شركة مودرن للحلول الرقمية (Modern Digital Solutions)",
                date: "سبتمبر 2026 – نوفمبر 2026",
                location: "عن بُعد / دوام جزئي",
                bullet1: "معمارية ويب حديثة و Next.js: هندسة وتطوير تطبيقات ويب قابلة للتوسع وفائقة الأداء باستخدام Next.js و React 19 و TypeScript و Tailwind CSS v4 مع دعم كامل وثنائي للغتين (العربية RTL والإنجليزية LTR).",
                bullet2: "منصة CiHost (منظومة إدارة الضيافة والفنادق): بناء منصة متكاملة بهيكلية Custom Hooks واضحة، مع جلب ديناميكي للبيانات بـ TanStack Query v5، ونماذج حجز مؤكدة بـ Zod، ومخططات SVG تفاعلية للشبكات وتحكم ذكي بالاتجاه (RTL/LTR).",
                bullet3: "منصة Tafaul (وكالة إبداعية): تطوير منصة احترافية بنظام توجيه مزدوج يعتمد على مسار الـ URL (/ للعربية و /en/ للإنجليزية)، وترويسة ثابتة بدون وميض (Zero-Flash)، ومحاذاة خطوط عربية فائقة الدقة وأمان كامل بـ TypeScript.",
                bullet4: "إدارة حالة متقدمة والأداء الفائق: تطبيق إدارة حالة الـ UI بـ Zustand v5، وتخزين مؤقت للحالة السيرفرية بـ React Query، وتقسيم كود المسارات الديناميكي عبر React.lazy، و Axios Interceptors مخصصة للتعامل مع ترويسات اللغة.",
              },
              pyramid: {
                title: "مطور واجهات أمامية (React.js)",
                company: "The 4th Pyramid (شركة الهرم الرابع)",
                date: "يناير 2026 – حتى الآن",
                location: "دوام كامل / بمقر الشركة",
                bullet1: "منصة Bynona: قيادة تطوير الواجهة الأمامية لمنصة تجارة إلكترونية متطورة تدعم نمط البيع بالتجزئة والجملة مع منطق ديناميكي.",
                bullet2: "إدارة حالة متقدمة: تطبيق إدارة حالة معقدة بـ Zustand وتحسين جلب البيانات بـ React Query لتجربة مستخدم فائقة السرعة.",
                bullet3: "إمكانيات الوقت الفعلي: ربط إشعارات Firebase Cloud Messaging (FCM) و Laravel Echo/Pusher لتتبع الطلبات فورياً.",
                bullet4: "منصة Propix8: قيادة تطوير واجهة منصة عقارية فاخرة باستخدام React.js و Tailwind CSS مع دمج تفاعلي لخرائط جوجل.",
              },
              ahdaf: {
                title: "مطور واجهات أمامية (دوام جزئي / عن بُعد)",
                company: "شركة أهداف ويب (Ahdaf Web Company)",
                date: "مايو 2026 – يونيو 2026",
                location: "عن بُعد / دوام جزئي",
                bullet1: "تطوير الميزات: ترقية وتحسين الواجهة الأمامية لمتجر \"Block Star\" للمنتجات الخشبية باستخدام React 19 و Tailwind CSS v4.",
                bullet2: "توليد الصور بالذكاء الاصطناعي: بناء استوديو تصميم ذكي \"AI Design Studio\" داخل التطبيق وربطه بـ Pollinations AI API لتوليد لوحات مخصصة في الوقت الفعلي عبر الأوامر النصية.",
                bullet3: "تحديثات التجارة والمصادقة: تحسين تجربة الدفع وإنهاء الطلب، ربط قوائم الشحن والعناوين الديناميكية، وتطوير معالجة رموز المصادقة (Tokens) لدعم تسجيل الدخول الاجتماعي السلس.",
              },
              deci: {
                title: "مدرب برمجة (دوام جزئي / عن بُعد)",
                company: "مبادرة أشبال مصر الرقمية (DECI) – وزارة الاتصالات عبر E-Youth",
                date: "أبريل 2026 – أغسطس 2026",
                location: "عن بُعد / دوام جزئي (مبادرة حكومية – وزارة الاتصالات)",
                bullet1: "إرشاد وتأثير تقني: قيادة التدريب البرمجي لأكثر من 100 طالب، وتوجيههم خلال أساسيات علوم الحاسب ومنطق لغات البرمجة الحديثة.",
                bullet2: "تأسيس برمجي متين: تقديم تدريب شامل في أساسيات البرمجة ومهارات حل المشكلات (Problem Solving) لبناء عقلية هندسية راسخة.",
                bullet3: "مساهمة وطنية استراتيجية: التعاون مع مؤسسة E-Youth ووزارة الاتصالات وتكنولوجيا المعلومات المصرية (MCIT) ضمن مبادرة أشبال مصر الرقمية (DECI) لتأهيل وتمكين الجيل القادم من الكوادر التكنولوجية المصرية.",
              },
              coody: {
                title: "مدرب React JS (React JS Instructor)",
                company: "أكاديمية كودي (Coody Academy)",
                date: "فبراير 2026 – أكتوبر 2026",
                location: "هجين / إشراف تقني",
                bullet1: "تدريب تقني متقدم: تقديم جلسات مكثفة في تطوير React JS الحديث وتغطية المفاهيم المتقدمة بما فيها React 19 والـ Virtual DOM وهندسة المكونات.",
                bullet2: "إرشاد عملي للمشاريع: توجيه الطلاب في بناء تطبيقات حقيقية، مثل تطبيق قائمة مهام متكامل مربوط بـ GitHub ومرفوع على Vercel.",
                bullet3: "شرح متعمق للمفاهيم الأساسية: تدريب تخصصي على أهم ركائز React: إدارة الحالة (State Management)، الخصائص (Props)، الرندرة الشرطية، الـ Hooks، والتعامل الاحترافي مع النماذج.",
                bullet4: "احتراف ربط الـ APIs: تدريب الطلاب على سد الفجوة بين الواجهة الأمامية والخلفية عبر دمج JavaScript APIs وإدارة تدفق البيانات غير المتزامنة بسلاسة.",
              },
              fekra: {
                title: "مدرب برمجة (دوام جزئي / عن بُعد)",
                company: "أكاديمية فكرة (FEKRA)",
                date: "مارس 2026 – مايو 2026",
                location: "عن بُعد / دوام جزئي",
                bullet1: "تدريس أساسيات البرمجة وتطوير الويب من خلال جلسات أونلاين مباشرة وتمارين عملية.",
                bullet2: "متابعة الطلاب في مشاريع صغيرة ومراجعة الكود وتصحيح الأخطاء لبناء مهارات حل المشكلات.",
              },
              tariq: {
                title: "مدرب برمجة",
                company: "أكاديمية طارق العشيوى (Tariq E Shewy Academy)",
                date: "ديسمبر 2025 – مارس 2026",
                location: "هجين",
                bullet1: "تقديم تدريب شامل في تطوير الويب (HTML, CSS, React) ولغة Python لمختلف الفئات العمرية.",
                bullet2: "تطوير مناهج مبنية على مشاريع عملية وتوجيه أكثر من 50 طالباً برمجياً.",
              },
              alphaprog: {
                title: "مدرب برمجة عبر الإنترنت",
                company: "عمل حر وأكاديمية AlphaProg",
                date: "أكتوبر 2022 – يناير 2025",
                location: "عن بُعد",
                bullet1: "إدارة جلسات تفاعلية لتعليم تطوير الويب وتنمية التفكير المنطقي البرمجي.",
                bullet2: "تقديم استكشاف الأخطاء البرمجية (Debugging) والدعم الفني المباشر للطلاب.",
              },
            },
          },
          leadership: {
            badge: "المجتمع والتأثير",
            title: "القيادة والأنشطة الطلابية",
            subtitle: "أدوار قيادية وتطوعية حقيقية ومشاركات في مسابقات البرمجة الجامعية الرسمية.",
            items: {
              smartHead: {
                role: "رئيس اللجنة الأكاديمية (Head of Academic Committee)",
                org: "أسرة SMART Family",
                date: "1 مارس 2024",
                desc: "قيادة الورش الأكاديمية، تنظيم مسارات تعلم هندسة البرمجيات، وإرشاد المطورين الجدد.",
                badge: "قيادة",
              },
              smartVice: {
                role: "نائب رئيس اللجنة الأكاديمية",
                org: "أسرة SMART Family",
                date: "30 يوليو 2023 – 1 مارس 2024",
                desc: "المشاركة في إدارة المسارات التقنية وتوجيه منسقي الفرق وتنظيم فعاليات البرمجة الجامعية.",
                badge: "إدارة",
              },
              ecpc: {
                role: "متسابق في مسابقة البرمجة الجامعية المصرية (ECPC)",
                org: "ECPC - Egyptian Collegiate Programming Contest",
                date: "25 أغسطس 2022",
                desc: "المنافسة في المسابقة الرسمية لحل المسائل البرمجية والخوارزميات المعقدة تحت ضغط زمني.",
                badge: "برمجة تنافسية",
              },
              gdsc: {
                role: "عضو الفريق الأساسي لتطوير الويب",
                org: "نادي مطوري جوجل للطلاب (GDSC) - جامعة سوهاج",
                date: "نوفمبر 2021",
                desc: "تقديم جلسات تطوير الويب ومساندة مجتمع الطلاب التقني ونشر تقنيات جوجل.",
                badge: "مجتمع تقني",
              },
              smartWeb: {
                role: "قائد قسم الويب باللجنة الأكاديمية",
                org: "أسرة SMART Family",
                date: "20 يوليو 2023 – 30 نوفمبر 2023",
                desc: "بناء وتدريس منهج تفاعلي لأساسيات الويب من HTML و CSS إلى JavaScript و React.",
                badge: "مناهج تدريبية",
              },
              lifeMakers: {
                role: "منظم فعاليات",
                org: "مؤسسة صناع الحياة (Life Makers)",
                date: "نوفمبر 2021",
                desc: "المشاركة في تنظيم قوافل الدفء وحملات محو الأمية لدعم المجتمع المحلي.",
                badge: "عمل تطوعي",
              },
            },
          },
          education: {
            badge: "الخلفية الأكاديمية",
            title: "التعليم والشهادة الجامعية",
            subtitle: "دراسة أكاديمية متعمقة في علوم الحاسب والذكاء الاصطناعي شكلت الأساس الهندسي المتين لعملي.",
            degree: "بكالوريوس الحاسبات والذكاء الاصطناعي",
            major: "التخصص: علوم الحاسب (Computer Science)",
            university: "جامعة سوهاج، مصر",
            date: "سبتمبر 2020 – يوليو 2024",
            gpa: "المعدل التراكمي: 3.1 من 4.0 (تقدير جيد جداً)",
            gradProject: "مشروع التخرج: منصة HOPE للخدمة الاجتماعية",
            projectGrade: "تقدير مشروع التخرج: ممتاز (Excellent)",
            keyStudies: "أبرز المواد: هياكل البيانات، الخوارزميات، البرمجة كائنية التوجه (OOP)، هندسة البرمجيات، قواعد البيانات، والذكاء الاصطناعي.",
          },
          portfolio: {
            badge: "أبرز الأعمال",
            title: "المشاريع المنفذة",
            subtitle: "تطبيقات واقعية تم بناؤها بأحدث تقنيات React وهندسة برمجية نظيفة وتجربة مستخدم سريعة.",
            all: "الكل",
            professional: "المشاريع المهنية",
            personal: "المشاريع الشخصية",
            grad: "مشروع التخرج",
            viewDemo: "معاينة حية",
            viewDetails: "تفاصيل المشروع",
            showMore: "عرض كل المشاريع",
            showLess: "عرض مشاريع أقل",
            techStack: "التقنيات المستخدمة",
            fatmaMagdy: {
              title: "فاطمة مجدي - بورتفوليو الهوية الشخصية والمحتوى",
              desc: "موقع بورتفوليو وسيرة ذاتية رقمية تفاعلية تم تطويره لأخصائية إدارة منصات التواصل وصناعة المحتوى 'فاطمة مجدي' لإبراز الهوية الشخصية والحملات التسويقية.",
              details: {
                overview: "موقع بورتفوليو وسيرة ذاتية رقمية تفاعلية تم تطويره خصيصاً لأخصائية إدارة منصات التواصل وصناعة المحتوى 'فاطمة مجدي'. يركز الموقع على إبراز الهوية الشخصية (Personal Branding)، واستعراض الحملات التسويقية الناجحة، ونماذج المحتوى الإبداعي، واستراتيجيات نمو العلامات التجارية بتصميم عصري وألوان متناسقة.",
                features: {
                  f1: {
                    title: "الهوية الشخصية والعلامة التجارية",
                    desc: "تصميم فريد يعكس الاحترافية، تناسق ألوان عصري وجذاب، وعرض رسالة ورؤية واضحة للعلامة.",
                  },
                  f2: {
                    title: "استراتيجيات ونماذج المحتوى",
                    desc: "عرض دراسات الحالة للحسابات، أرقام وإحصائيات النمو، ونماذج المنشورات الإبداعية التفاعلية.",
                  },
                  f3: {
                    title: "تجربة المستخدم والأداء المتطور",
                    desc: "حركات تفاعلية سلسة بـ Framer Motion، تحسين الأداء وسرعة التحميل، وتوافق تام مع مختلف مقاسات الشاشات.",
                  },
                },
              },
            },
            srAcademy: {
              title: "أكاديمية سعيد رمضان - لتعليم البرمجة والواجهات",
              desc: "منصة تعليمية تفاعلية متطورة لتدريس وتطوير واجهات المستخدم ومفاهيم حل المشكلات البرمجية بالفهم والتطبيق العملي لجميع الفئات.",
              details: {
                overview: "موقع تعريفي ومنصة تعليمية متطورة تابعة للمهندس سعيد رمضان (Front-End Developer & Programming Instructor) لتعليم وتدريس البرمجة بالفهم والتطبيق العملي لجميع الفئات والأعمار. تستعرض المنصة المسارات التدريبية المتخصصة في بناء وتطوير واجهات المستخدم، ومفاهيم التفكير المنطقي وحل المشكلات (Problem Solving)، مع نماذج لمشاريع الطلاب ونظام حجز واستفسار سريع ومباشر.",
                features: {
                  f1: {
                    title: "المسارات والمناهج التدريبية المتخصصة",
                    desc: "مسار تطوير الويب الحديث (HTML, CSS, JS, React 19)، التأسيس المنطقي للأطفال والناشئين، وبناء مشاريع عملية تحاكي سوق العمل.",
                  },
                  f2: {
                    title: "التطبيق العملي والإرشاد ومراجعة الأكواد",
                    desc: "مراجعة دقيقة للأكواد (Code Reviews)، توجيه مهني ومسابقات برمجية، ونماذج وتطبيقات أعمال حقيقية للطلاب.",
                  },
                  f3: {
                    title: "الحجز والاستشارات المباشرة",
                    desc: "حجز دورات تدريبية فردية وجماعية، جلسات استشارية متخصصة، وتواصل سريع ومباشر عبر واتساب.",
                  },
                },
              },
            },
            zakaaAcademy: {
              title: "منصة ذكاء التعليمية - المنهج السعودي أون لاين",
              desc: "منصة تعليمية متكاملة لتدريس المنهج السعودي لجميع المراحل الدراسية مع برامج تأسيس القدرات والتحصيلي ونظام حجز واتساب مباشر.",
              details: {
                overview: "موقع تعريفي ومنصة تعليمية متكاملة لـ 'منصة ذكاء التعليمية' المتخصصة في تدريس المنهج السعودي أون لاين لجميع المراحل الدراسية (الابتدائية، المتوسطة، والثانوية). يتميز الموقع بهوية بصرية متميزة، وتصميم متجاوب وتفاعلي عالي السرعة، مع استعراض مفصل للمراحل الدراسية، وبرامج التأهيل والتأسيس، ونماذج متابعة أولياء الأمور، ونظام حجز سريع ومباشر عبر واتساب.",
                features: {
                  f1: {
                    title: "المراحل والمناهج التعليمية المتكاملة",
                    desc: "تغطية شاملة لجميع الصفوف والمواد الدراسية، شروحات مرئية واختبارات قياس، وبرامج تأسيس متخصصة لاختبارات القدرات والتحصيلي.",
                  },
                  f2: {
                    title: "متابعة أولياء الأمور ولوحة التكريم",
                    desc: "لوحة شرف وشهادات تفوق للطلاب المتميزين، تقارير دورية لمستوى الطالب الدراسي، وآراء وتجارب حقيقية لأولياء الأمور.",
                  },
                  f3: {
                    title: "الحجز والتواصل الفوري عبر واتساب",
                    desc: "حجز مادة فوري بضغطة زر وتكامل سلس ومباشر مع تطبيق واتساب مع واجهة مستخدم تفاعلية فائقة السرعة.",
                  },
                },
              },
            },
            clickNest: {
              title: "ClickNest - وكالة حلول النمو الرقمي والتسويق",
              desc: "وكالة رقمية متكاملة متخصصة في بناء وتطوير الهويات التجارية، وإدارة الحملات الإعلانية الممولة، وتطوير مواقع الويب فائقة السرعة لتحقيق أعلى عائد على الاستثمار (ROI).",
              details: {
                overview: "موقع تعريفي ووكالة حلول نمو رقمية متكاملة لـ 'ClickNest' متخصصة في بناء وتطوير الهويات التجارية وإدارة الحملات الإعلانية والتسويق الرقمي عالي الأداء. يقدم الموقع تجربة تصفح عصرية فائقة السلاسة تستعرض حلول استراتيجيات النمو، وخدمات تطوير الويب، وتحسين محركات البحث، وإدارة وسائل التواصل الاجتماعي لتمكين الشركات من التوسع والريادة في أسواقها.",
                features: {
                  f1: {
                    title: "منظومة النمو الرقمي والهوية التجارية",
                    desc: "بناء وتطوير الهوية التجارية، دراسة السوق وتحليل المنافسين، وخطط نمو مخصصة ومستدامة تميز العلامة في سوقها.",
                  },
                  f2: {
                    title: "التسويق الرقمي وإدارة الحملات (PPC)",
                    desc: "إعلانات ممولة عالية الاستهداف، إدارة احترافية لمنصات التواصل الاجتماعي، وصناعة محتوى تسويقي إبداعي جذاب.",
                  },
                  f3: {
                    title: "التحليل وتطوير الويب عالي الأداء",
                    desc: "تطوير مواقع ويب سريعة الاستجابة، تحسين شامل لمحركات البحث (SEO)، وتقارير أداء دورية لمؤشرات عائد الاستثمار (ROI).",
                  },
                },
              },
            },
            cihost: {
              title: "منصة CiHost للضيافة السحابية وإدارة الفنادق",
              desc: "نظام سحابي متكامل لإدارة المنشآت الفندقية والسياحية (PMS) والشقق المفروشة والمنتجعات مع مدير قنوات ذكي ومساعد ذكاء اصطناعي.",
              details: {
                overview: "منصة CiHost هي نظام سحابي رائد وشامل لإدارة قطاع الضيافة؛ صُمم لأتمتة عمليات المكاتب الأمامية، والربط اللحظي مع منصات الحجز العالمية (Booking و Expedia)، وإدارة نقاط البيع والمطاعم، وتتبع عمليات النظافة والصيانة بكفاءة تشغيلية فائقة.",
                features: {
                  f1: {
                    title: "إدارة المكاتب الأمامية والحجوزات (PMS)",
                    desc: "تسجيل وصول ومغادرة لحظي، ومصفوفة غرف حية، وتاريخ النزلاء، وتأكيد الحجوزات السريعة.",
                  },
                  f2: {
                    title: "مدير القنوات الإلكترونية الذكي (Channel Manager)",
                    desc: "مزامنة لحظية للأسعار وتوافر الغرف عبر كبرى محركات الحجز العالمية لمنع الحجوزات المزدوجة.",
                  },
                  f3: {
                    title: "المساعد الذكي الفوري (AI Hospitality Assistant)",
                    desc: "ويدجت ذكاء اصطناعي تفاعلي مدمج يقدم إجابات فورية واستشارات حجز وحلولاً سريعة لمديري المنشآت.",
                  },
                  f4: {
                    title: "نقاط البيع والمطاعم (F&B / POS)",
                    desc: "ربط سلس بين مطاعم الفندق، وطلبات خدمة الغرف، ونظام المخزون والفوترة الموحدة للنزلاء.",
                  },
                  f5: {
                    title: "تغطية قطاعات الضيافة المتنوعة",
                    desc: "أنظمة مخصصة تخدم الفنادق والمنتجعات، والشقق المفروشة والشاليهات، والنزل، والفنادق العائمة.",
                  },
                },
              },
            },
            bymona: {
              title: "منصة Bynona للتجارة الإلكترونية",
              desc: "منصة تجارة إلكترونية تدعم أنماط البيع بالتجزئة والجملة، وإدارة حالة بـ Zustand، وتتبع فوري للطلبات.",
              details: {
                overview: "منصة Bynona هي تطبيق تجارة إلكترونية متقدم يدعم تسعيراً متعدداً (جملة وتجزئة)، وتصفية كتالوج ديناميكية، وإشعارات فورية عبر Firebase FCM و Pusher، ونظام دفع متعدد الخطوات.",
                features: {
                  f1: {
                    title: "نظام تسعير التجزئة والجملة",
                    desc: "حساب ديناميكي فوري للأسعار وفق رتبة العميل وخصومات الشراء بالجملة.",
                  },
                  f2: {
                    title: "كتالوج متقدم وتصفية المنتجات",
                    desc: "تصفية متعددة المعايير حسب الفئة والماركة والسعر مع بحث لحظي سريع.",
                  },
                  f3: {
                    title: "إشعارات فورية وسلة متزامنة",
                    desc: "ربط متكامل مع Firebase FCM و Pusher لمتابعة مراحل تجهيز الطلب والشحن مباشرة.",
                  },
                },
              },
            },
            propix8: {
              title: "منصة Propix8 للعقارات",
              desc: "حل عقاري فاخر بخرائط جوجل التفاعلية، وبحث عقاري متقدم، ومقارنة وحدات، ودرجة أداء 90+ على Lighthouse.",
              details: {
                overview: "منصة Propix8 هي تطبيق عقاري عالي الأداء يتميز بالتصفية الديناميكية للوحدات، وخرائط جوجل التفاعلية، وجولات الفيديو، وتصميم متجاوب يتبع منهجية الهاتف أولاً.",
                features: {
                  f1: {
                    title: "استعراض الوحدات التفاعلي",
                    desc: "شبكة عقارية متكاملة مع تصفية فورية وسلايدر فوري لصور الوحدات وتفاصيلها.",
                  },
                  f2: {
                    title: "محرك مقارنة الوحدات",
                    desc: "مقارنة جانبية ذكية بين عدة عقارات تشمل المساحة والمواصفات وخطط السداد.",
                  },
                  f3: {
                    title: "تكامل خرائط Google التفاعلية",
                    desc: "خرائط تفاعلية دقيقة توضح المعالم المجاورة والكمبوندات ومراكز الخدمات الحيوية.",
                  },
                  f4: {
                    title: "نظام حجز الجولات والمعاينات",
                    desc: "جدولة مواعيد المعاينة بسهولة واختيار الوقت المناسب مع مديري العقار مباشرة.",
                  },
                },
              },
            },
            hope: {
              title: "منصة HOPE للخدمة الاجتماعية",
              desc: "منصة خدمة اجتماعية مدعومة بالذكاء الاصطناعي لإيجاد المفقودين. قدت تطوير الواجهة الأمامية كقائد للمشروع. تقدير: ممتاز.",
              details: {
                overview: "منصة HOPE هي نظام متكامل لمساعدة العائلات في إيجاد المفقودين عبر تقنية التعرف على الوجوه، وإدارة المنشورات المجتمعية، والإشعارات الفورية، ولوحة تحكم للمسؤولين.",
                features: {
                  f1: {
                    title: "محرك البحث عن المفقودين",
                    desc: "خوارزمية ذكاء اصطناعي لمطابقة وجوه المفقودين مع صور كاميرات المراقبة وبلاغات المواطنين.",
                  },
                  f2: {
                    title: "منصة المنشورات المجتمعية",
                    desc: "تغذية فورية لنشر البلاغات وتحديثات الحالات والمشاهدات العاجلة والتعليقات.",
                  },
                  f3: {
                    title: "مساعد الذكاء الاصطناعي التفاعلي",
                    desc: "بوت محادثة ذكي لتوجيه المستخدمين خطوة بخطوة في تقديم بلاغات الفقد العاجلة وتتبعها.",
                  },
                  f4: {
                    title: "لوحة تحكم وتحليلات متقدمة",
                    desc: "لوحة إدارة شاملة للمشرفين تعرض إحصائيات حية ورسوماً بيانية لحالات العثور والمتابعة.",
                  },
                },
              },
            },
            affiliation: {
              companyProject: "مشروع شركة",
              gradProject: "مشروع تخرج",
              personalProject: "مشروع شخصي",
              modernName: "شركة مودرن للحلول الرقمية",
              modernBadge: "شركة مودرن للحلول الرقمية (Modern Digital Solutions)",
              modernDetail: "مشروع شركة رسمي | شركة مودرن للحلول الرقمية (Modern Digital Solutions) - تطوير الواجهات",
              pyramidName: "شركة الهرم الرابع",
              pyramidBadge: "شركة الهرم الرابع (The 4th Pyramid)",
              pyramidDetail: "مشروع شركة رسمي | شركة الهرم الرابع (The 4th Pyramid) - قيادة الواجهات",
              sohagUniv: "جامعة سوهاج",
              gradBadge: "مشروع تخرج (جامعة سوهاج)",
              gradDetail: "مشروع التخرج الرسمي | كلية الحاسبات والذكاء الاصطناعي - جامعة سوهاج (امتياز A+)",
              personalBadge: "مشروع شخصي مستقل",
              personalDetail: "مشروع شخصي مستقل | فكرة وتطبيق كامل",
              freelanceBadge: "عمل حر (Freelance)",
              freelanceDetail: "مشروع عمل حر لعميل | تسليم متكامل للإنتاج",
            },
            projectDetails: {
              backToHome: "العودة للرئيسية",
              liveDemo: "زيارة الموقع",
              overview: "نبذة عن المشروع",
              keyFeatures: "المميزات والهندسة البرمجية",
              techStack: "التقنيات المستخدمة",
              gallery: "معرض الواجهات ولقطات الشاشة",
              systemModules: "وحدات ومكونات النظام",
              coreTech: "التقنيات الأساسية",
            },
            srgym: {
              title: "تطبيق SR-Gym للياقة البدنية",
              desc: "تطبيق ويب تفاعلي لإدارة الصالات الرياضية وجداول التمارين وواجهة استخدام متجاوبة.",
            },
            fastpizza: {
              title: "تطبيق Fast React Pizza",
              desc: "تطبيق تفاعلي لطلب البيتزا مع تتبع التوصيل حسب الموقع الجغرافي وتزامن فوري لسلة الشراء.",
            },
            personalsite: {
              title: "الموقع الشخصي v1",
              desc: "أول موقع شخصي يعكس المهارات التأسيسية في React ورسوم Framer Motion البرمجية.",
            },
          },
          services: {
            badge: "مجالات العمل",
            title: "ما أقدمه للمشاريع",
            subtitle: "حلول هندسية متكاملة للواجهات الأمامية مصممة للتوسع ومطابقة لأفضل المعايير.",
            web: "تطبيقات ويب عصرية (SPA)",
            web_desc: "تطوير تطبيقات صفحة واحدة فائقة السرعة ومتوافقة مع محركات البحث باستخدام React 19 و TypeScript و Tailwind CSS.",
            state: "هندسة البيانات والحالة",
            state_desc: "تصميم مخازن حالة متوقعة بـ Zustand ونظام تخزين مؤقت ذكي بـ TanStack React Query.",
            perf: "تحسين الأداء وتوافق الشاشات",
            perf_desc: "تحقيق تقييم 90+ على Google Lighthouse مع تقسيم الحزم وضغط الأصول وتصميم متجاوب.",
            i18n: "دعم ثنائي الاتجاه (RTL / LTR)",
            i18n_desc: "تعريب احترافي يدعم العربية والإنجليزية مع ضبط الخطوط والهوامش هندسياً.",
          },
          contact: {
            badge: "تواصل مباشر",
            title: "لنبنِ شيئاً استثنائياً معاً",
            subtitle: "متاح لفرص العمل بدوام كامل، والتعاقدات، والمشاريع البرمجية المتميزة.",
            talkNow: "إرسال رسالة",
            downloadCV: "تحميل السيرة الذاتية",
            email: "البريد الإلكتروني",
            phone: "الهاتف / واتساب",
            location: "الموقع",
            emailVal: "saeedramadan82@gmail.com",
            phonePrimary: "الاتصال الهاتفي المباشر",
            phonePrimaryNote: "مفضل للاتصال",
            phonePrimaryVal: "+201032426483",
            phoneSecondary: "محادثات الواتساب",
            phoneSecondaryNote: "مفضل للواتساب",
            phoneSecondaryVal: "+201126488442",
            locationVal: "كفر الشيخ، مصر",
            copy: "نسخ",
            copied: "تم النسخ!",
            call: "اتصال",
            chatWA: "واتساب",
            quickChatBannerTitle: "تواصل هاتفي وفوري مباشر",
            quickChatBannerDesc: "اتصال هاتفي مباشر على 01032426483 (مفضل للاتصال) أو مراسلة فورية على 01126488442 (مفضل للواتساب).",
            directContact: "بيانات التواصل المباشر",
            quickMessage: "نموذج المراسلة السريع",
            name: "الاسم الكريم",
            emailField: "البريد الإلكتروني",
            project: "تفاصيل الرسالة أو المشروع",
            send: "إرسال الرسالة",
            sendViaWA: "إرسال عبر واتساب",
            sending: "جاري تجهيز واتساب...",
            success_title: "تم تجهيز محادثة واتساب بنجاح!",
            success_desc: "تم تنسيق تفاصيل رسالتك وتوجيهها مباشرة إلى محادثة واتساب الخاصة بالمهندس سعيد (01126488442).",
            reopenWA: "فتح محادثة واتساب",
            send_another: "إرسال استفسار جديد",
            error_submit: "حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.",
            errors: {
              name_min: "الاسم يجب أن يكون 3 أحرف على الأقل.",
              email_invalid: "يرجى إدخال بريد إلكتروني صالح.",
              project_min: "تفاصيل الرسالة يجب أن تكون 10 أحرف على الأقل.",
            },
          },
          footer: {
            tagline: "مطور واجهات أمامية (React.js) مكرس لبناء تطبيقات ويب عالية الأداء وسهلة الوصول.",
            quickLinks: "روابط سريعة",
            rights: "جميع الحقوق محفوظة.",
            designedBy: "تم التطوير بواسطة سعيد رمضان",
          },
          loader: {
            systemInitializing: "جارٍ تهيئة بنية الواجهات الأمامية...",
            compilingVite: "تجميع نواة React 19 و Tailwind v4...",
            loadingModules: "تحميل أنظمة العرض التفاعلية ثلاثية الأبعاد...",
            readyPrompt: "النظام جاهز. انقر لإطلاق موقع سعيد رمضان",
            clickAction: "اضغط على الماوس / انقر للدخول",
            entering: "جاري فتح البوابة الرقمية للموقع...",
          },
          notFound: {
            badge: "خطأ 404 • الصفحة غير موجودة",
            title: "يبدو أنك سلكت مساراً غير موجود!",
            desc: "الصفحة أو المورد الذي تبحث عنه غير متاح في المعمارية الرقمية للموقع. ربما تم نقل الرابط أو حذفه أو كتابته بشكل غير دقيق.",
            requestedPath: "المسار المطلوب",
            systemStatus: "حالة الموجه: 404 غير موجود",
            backHome: "العودة للرئيسية",
            exploreProjects: "استعراض المشاريع",
            contactMe: "تواصل مع سعيد",
            quickNavigation: "تنقل سريع",
            developerNote: "كافة أنظمة الموقع تعمل بكفاءة. يمكنك العودة بأمان إلى الصفحة الرئيسية أو التواصل المباشر.",
          },
        },
      },
    },
  });

export default i18n;
