import type { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'oims-telemedicine',
    title: 'HealthCart SaaS — Telemedicine & Healthcare Platform',
    shortTitle: 'Telemedicine Platform',
    category: 'Telemedicine',
    tags: ['Healthcare', 'Telemedicine', 'SaaS', 'OIMS'],
    featured: true,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://tele.oimsdoc.com/',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Trainee Developer',
    summary:
      'Multi-role healthcare SaaS and telehealth marketplace (tele.oimsdoc.com, branded HealthCart SaaS) connecting patients, doctors, nurses, labs, pharmacies, billing teams, and administrators in one web platform.',
    overview:
      'Live at tele.oimsdoc.com and branded as HealthCart SaaS, this cloud-hosted telemedicine and healthcare operations platform unifies remote consultations, appointment scheduling, clinician discovery, medical records, wallet/finance settlements, and marketplace administration with role-based Patient, Doctor, and Administrator flows.',
    businessProblem:
      'Patients and healthcare teams frequently juggle separate tools for finding clinicians, booking online or in-person visits, conducting consultations, issuing prescriptions, tracking settlements, and managing administrative oversight.',
    objectives: [
      'Unify patients, doctors, nurses, laboratories, pharmacies, billing teams, and administrators in a connected web platform.',
      'Support multiple consultation formats: chat, video, clinic visit, and home visit.',
      'Provide clear role-based portals and dashboards with white-label SaaS branding options.',
      'Keep wallet, commission, settlement, and operational reporting structured inside relational storage.',
    ],
    solution:
      'A responsive, role-based web platform featuring doctor discovery, appointment management, a consultation workspace (chat, file sharing, video), prescriptions & medical records, wallet/finance modules, analytics, and telehealth resource guides.',
    responsibilities: [
      'Developed full-stack web application features at OIMS IT using PHP, CodeIgniter, SQL, JavaScript, Ajax, and Bootstrap.',
      'Implemented CRUD operations, REST API endpoints, database functionality, and dynamic user interface workflows.',
      'Performed application testing, database validation, debugging, and issue resolution.',
    ],
    features: [
      {
        title: 'Doctor Discovery & Clinician Profiles',
        detail: 'Public clinician listing, navigation to Find Doctors, and structured clinician profiles.',
        verified: true,
      },
      {
        title: 'Appointment & Consultation Workspace',
        detail: 'Supports chat, video, clinic visit, and home visit booking alongside consultation chat, file sharing, and video.',
        verified: true,
      },
      {
        title: 'Medical Records, Prescriptions & Guides',
        detail: 'Modules covering medical records, prescriptions, availability management, and telehealth resource guides.',
        verified: true,
      },
      {
        title: 'Wallet, Finance & Marketplace Admin',
        detail: 'Commissions, settlements, withdrawals, white-label SaaS branding, analytics/reports, and role-based Patient, Doctor, and Admin accounts.',
        verified: true,
      },
      {
        title: 'Secure Role-Based Access',
        detail: 'Dedicated login, remember-me authentication, and planned Phone OTP & Google Sign-In options.',
        verified: true,
      },
    ],
    techStack: ['PHP', 'CodeIgniter', 'MySQL', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Ajax', 'REST APIs'],
    challenges: [
      'Structuring role boundaries cleanly across Patient, Doctor, Administrator, and care-team workflows.',
      'Balancing a wide feature set (scheduling, consultations, finance, and analytics) into approachable navigation.',
      'Validating forms, state transitions, and relational data integrity across multiple user roles.',
    ],
    architecture: {
      summary:
        'System architecture showing how HealthCart SaaS connects patients, doctors, and administrators through an MVC backend to MySQL storage, real-time consultation services, and payment/media layers.',
      nodes: [
        {
          id: 'patient',
          label: 'Patient Portal',
          sublabel: 'Discovery & Visits',
          layer: 'client',
          description: 'Public discovery, login/signup, clinician search, appointment booking, and telehealth guide access.',
          tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
          x: 110,
          y: 110,
        },
        {
          id: 'doctor',
          label: 'Doctor & Admin',
          sublabel: 'Role-Based Portals',
          layer: 'client',
          description: 'Separate operational flows for doctors, care teams, and marketplace administrators covering availability, review, and oversight.',
          tech: ['Role-Based UI', 'Ajax'],
          x: 110,
          y: 300,
        },
        {
          id: 'gateway',
          label: 'HTTPS / Routing',
          sublabel: 'Auth & Sessions',
          layer: 'gateway',
          description: 'Routes traffic to controllers with session checks, remember-me authentication, and input validation.',
          tech: ['Sessions', 'CSRF Guards'],
          x: 310,
          y: 205,
        },
        {
          id: 'core',
          label: 'Application Core',
          sublabel: 'MVC Backend Services',
          layer: 'service',
          description: 'Handles appointments, clinician profiles, consultation state, medical records, commissions, and REST API endpoints.',
          tech: ['PHP', 'CodeIgniter', 'REST API'],
          x: 500,
          y: 205,
        },
        {
          id: 'db',
          label: 'MySQL Database',
          sublabel: 'Relational Storage',
          layer: 'data',
          description: 'Persistent storage for accounts, appointments, prescriptions, wallet ledgers, and operational records.',
          tech: ['MySQL', 'SQL'],
          x: 690,
          y: 110,
        },
        {
          id: 'rt',
          label: 'Real-Time Layer',
          sublabel: 'Video / Chat / Alerts',
          layer: 'external',
          description: 'Supports consultation chat, file sharing, live video consultations, and user notifications.',
          tech: ['WebSockets', 'Video Services'],
          x: 690,
          y: 225,
        },
        {
          id: 'pay',
          label: 'Payments & Media',
          sublabel: 'Settlements / Files',
          layer: 'external',
          description: 'Supports wallet settlements, withdrawals, checkout verification, and shared consultation files.',
          tech: ['Payment Gateway', 'Media Storage'],
          x: 690,
          y: 340,
        },
      ],
      edges: [
        { from: 'patient', to: 'gateway', label: 'HTTPS' },
        { from: 'doctor', to: 'gateway', label: 'HTTPS / Ajax' },
        { from: 'gateway', to: 'core', label: 'Routed' },
        { from: 'core', to: 'db', label: 'SQL' },
        { from: 'core', to: 'rt', label: 'Events', dashed: true },
        { from: 'core', to: 'pay', label: 'Webhooks', dashed: true },
      ],
    },
    screenshots: {
      desktop: '/images/projects/oims-telemedicine.png',
      alt: 'HealthCart SaaS telemedicine platform live desktop screenshot from tele.oimsdoc.com',
      caption: 'Live desktop capture (1440×900) of tele.oimsdoc.com — HealthCart SaaS platform.',
      isLiveCapture: true,
    },
    accentColor: '#22D3EE',
  },
  {
    slug: 'hp-enterprise-testing-p2',
    title: 'HP Enterprise Application Testing — Project 2',
    shortTitle: 'HP Testing (Python / Pytest)',
    category: 'Testing & QA',
    tags: ['SDET', 'Python', 'Pytest', 'Playwright', 'Wipro'],
    featured: true,
    isOims: false,
    status: 'In Progress',
    organization: 'Wipro (HP Client)',
    period: '2026 – Present',
    role: 'Software Development Engineer in Test (SDET)',
    summary:
      'Ongoing enterprise test automation and functional testing for an HP client web application using Python, Pytest, Selenium WebDriver, Playwright, Postman, SQL, and Jira.',
    overview:
      'Part of my current role as an SDET at Wipro, focused on improving test coverage and execution efficiency through modular Python-based automation frameworks and Playwright exploration alongside API and functional validation.',
    businessProblem:
      'Enterprise web releases require dependable regression coverage across complex workflows without slowing down Agile sprint delivery.',
    objectives: [
      'Build reusable Python, Pytest, and Selenium WebDriver automation suites.',
      'Validate UI, functional, regression, API, and end-to-end user journeys.',
      'Track defects cleanly in Jira and collaborate across Agile sprint ceremonies.',
    ],
    solution:
      'Structured Pytest automation framework paired with Selenium WebDriver, Playwright scripts for modern web flows, Postman REST API validation, and SQL backend checks.',
    responsibilities: [
      'Developing and executing automated test scripts using Python, Pytest, and Selenium WebDriver.',
      'Performing functional, UI, regression, and end-to-end testing of application workflows.',
      'Applying reusable test design practices and gaining practical experience in Playwright.',
      'Performing API validation, defect identification, verification in Jira, and Agile release testing.',
    ],
    features: [
      {
        title: 'Python + Pytest Automation Framework',
        detail: 'Organized, reusable automated test cases improving regression coverage and execution speed.',
        verified: true,
      },
      {
        title: 'Playwright Web Automation',
        detail: 'Practical modern browser automation validating complex UI interactions.',
        verified: true,
      },
      {
        title: 'API, SQL & Sprint Validation',
        detail: 'REST API verification with Postman, SQL state validation, and Jira defect tracking in Agile sprints.',
        verified: true,
      },
    ],
    techStack: ['Python', 'Pytest', 'Selenium WebDriver', 'Playwright', 'Postman', 'Jira', 'SQL', 'Agile'],
    challenges: [
      'Keeping automated tests stable and maintainable as enterprise application modules evolve every sprint.',
      'Balancing execution speed with thorough functional and end-to-end coverage.',
    ],
    screenshots: {
      alt: 'HP Enterprise Application Testing Project 2 overview',
      caption: 'Confidential enterprise client project at Wipro — internal UI screenshots omitted.',
      isLiveCapture: false,
    },
    accentColor: '#22D3EE',
  },
  {
    slug: 'hp-enterprise-testing-p1',
    title: 'HP Enterprise Application Testing — Project 1',
    shortTitle: 'HP Testing (Java / Selenium)',
    category: 'Testing & QA',
    tags: ['SDET', 'Java', 'Selenium', 'TestNG', 'Cucumber', 'Wipro'],
    featured: true,
    isOims: false,
    status: 'Completed',
    organization: 'Wipro (HP Client)',
    period: 'Sept 2025 – Initial 6 Months',
    role: 'Software Development Engineer in Test (SDET)',
    summary:
      'Functional, UI, regression, API, and BDD test automation for an HP client enterprise web application using Java, Selenium WebDriver, TestNG, Cucumber, and the Page Object Model.',
    overview:
      'Delivered during my first six months as an SDET at Wipro, combining automated regression suites in Java with manual end-to-end validation, Postman API checks, and sprint defect triage in Jira.',
    businessProblem:
      'Critical business workflows inside a large enterprise application needed repeatable smoke and regression validation prior to each release.',
    objectives: [
      'Automate core UI workflows using Java, Selenium WebDriver, and POM.',
      'Organize suites cleanly with TestNG and Cucumber BDD workflows.',
      'Verify API responses and track defects through full lifecycle in Jira.',
    ],
    solution:
      'Implemented and maintained a Page Object Model automation framework combining Java, Selenium WebDriver, TestNG, and Cucumber, complemented by Postman REST API validation.',
    responsibilities: [
      'Developed and maintained automation test scripts using Java and Selenium WebDriver.',
      'Used TestNG and Cucumber for test organization, execution, and automation workflows.',
      'Executed smoke and regression suites, end-to-end testing, and Postman REST API checks.',
      'Logged, tracked, and verified defects in Jira and participated in sprint defect triage and release validation.',
    ],
    features: [
      {
        title: 'Java + Selenium + POM Framework',
        detail: 'Maintainable Page Object Model scripts covering critical enterprise user flows.',
        verified: true,
      },
      {
        title: 'TestNG & Cucumber Suites',
        detail: 'Structured smoke and regression execution with readable BDD scenarios.',
        verified: true,
      },
      {
        title: 'REST API & Defect Lifecycle',
        detail: 'Validated backend API responses using Postman and managed full defect resolution in Jira.',
        verified: true,
      },
    ],
    techStack: ['Java', 'Selenium WebDriver', 'TestNG', 'Cucumber', 'Page Object Model', 'Postman', 'Jira', 'SQL', 'Agile'],
    challenges: [
      'Designing resilient locators and reusable page objects across dynamic enterprise UI screens.',
      'Prioritizing high-risk workflows during tight sprint release validation windows.',
    ],
    screenshots: {
      alt: 'HP Enterprise Application Testing Project 1 overview',
      caption: 'Confidential enterprise client project at Wipro — internal UI screenshots omitted.',
      isLiveCapture: false,
    },
    accentColor: '#7C5CFC',
  },
  {
    slug: 'kmc-medical-college',
    title: 'KMC Medical College & Hospital',
    shortTitle: 'KMC Medical College',
    category: 'Healthcare',
    tags: ['Medical Education', 'Hospital', 'Institutional', 'OIMS'],
    featured: true,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://kmcmedicalcollege.com/',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Trainee Developer (Team Project)',
    summary:
      'Official institutional website for KMC Medical College & Hospital, Maharajganj (UP) — operating under PPP mode with the State Govt. of Uttar Pradesh, offering 250 MBBS seats and 76 MD/MS seats across 19 departments.',
    overview:
      'A unit of Shanti Foundation with a 1,200-bed teaching hospital and 24×7 emergency services (Pharmacy, Blood Bank, CT/MRI, X-Ray), KMC Medical College & Hospital serves prospective medical students, regulators, and hospital patients. Footer credits: "Designed, Developed and Maintained by OIMS".',
    businessProblem:
      'Medical institutions under NMC regulations must publish detailed academic, departmental, regulatory (NMC-1.3 / MSR 2023), admission, result, and hospital information in an accessible public portal.',
    objectives: [
      'Organize 19 medical departments (Clinical, Para-Clinical, Non-Clinical) and regulatory disclosures cleanly.',
      'Provide fast entry points for MBBS enquiries, results, news/events, hospital services, and library/student portals.',
      'Maintain responsive Bootstrap layouts across desktop and mobile devices.',
    ],
    solution:
      'A PHP-backed institutional portal using Bootstrap, Animate.css, Swiper, Lightcase, Font Awesome, Toastr, and jQuery Fancybox — linking out directly to the Student Portal (kmcmedicalcollege.in) and Library/LMS (lms.oimsdoc.com).',
    responsibilities: [
      'Collaborated with the OIMS IT team to build and maintain college and hospital pages.',
      'Implemented backend functionality, UI enhancements, and responsive layouts with PHP, CodeIgniter, SQL, JavaScript, Bootstrap, and Ajax.',
      'Validated application functionality and database operations.',
    ],
    features: [
      {
        title: 'MBBS (250) & MD/MS (76) Programs',
        detail: 'Covers 19 departments across 11 Clinical, 5 Para-Clinical, and 3 Non-Clinical disciplines.',
        verified: true,
      },
      {
        title: 'Regulatory & Institutional Navigation',
        detail: 'Dedicated sections for Info NMC-1.3, Info MSR 2023, Admission, Result, Facilities, News & Events, and Contact.',
        verified: true,
      },
      {
        title: 'Hospital & Portal Integrations',
        detail: 'Highlights 1,200-bed teaching hospital, 24×7 emergency services, Student Portal, and Book & Library Facilities (lms.oimsdoc.com).',
        verified: true,
      },
    ],
    techStack: ['PHP', 'CodeIgniter', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery', 'Ajax', 'Swiper', 'Fancybox'],
    challenges: [
      'Structuring extensive NMC regulatory notices and 19 department pages without cluttering navigation.',
      'Keeping admission updates, event popups, and hospital disclosures maintainable for institutional staff.',
    ],
    screenshots: {
      desktop: '/images/projects/kmc-medical-college.png',
      alt: 'KMC Medical College & Hospital live desktop screenshot from kmcmedicalcollege.com',
      caption: 'Live desktop capture (1440×900) of kmcmedicalcollege.com.',
      isLiveCapture: true,
    },
    accentColor: '#7C5CFC',
  },
  {
    slug: 'kmc-lms',
    title: 'KMC Library & Learning Management System',
    shortTitle: 'KMC LMS Portal',
    category: 'Education',
    tags: ['LMS', 'Library', 'CodeIgniter', 'OIMS'],
    featured: true,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://kmcmedicalcollege.in/lms/login/index',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Trainee Developer (Team Project)',
    summary:
      'Authenticated Library Management System for KMC Medical College & Hospital featuring book issue/return management, barcode generation, report generation, and ID card management.',
    overview:
      'Built collaboratively at OIMS IT using PHP, CodeIgniter, SQL, JavaScript, HTML, CSS, Bootstrap, Ajax, and AdminLTE, this portal streamlines library operations behind a secure authentication screen.',
    businessProblem:
      'Managing institutional library books, member ID cards, issue/return tracking, and operational reports manually slows down staff and introduces record-keeping errors.',
    objectives: [
      'Digitize book issue/return workflows with accurate SQL tracking.',
      'Automate barcode generation, report generation, and member ID card management.',
      'Protect institutional records behind authenticated login, password reset, and member registration flows.',
    ],
    solution:
      'A PHP and CodeIgniter MVC application backed by SQL, AdminLTE, Bootstrap, iCheck, and Toastr, delivering both public authentication and internal operational modules.',
    responsibilities: [
      'Developed modules for book issue/return management, barcode generation, report generation, and ID card management.',
      'Implemented database operations and dynamic application workflows.',
      'Worked on backend functionality, UI enhancements, and validation of database operations.',
    ],
    features: [
      {
        title: 'Book Issue & Return Management',
        detail: 'Streamlined lending and return workflows tracked directly in the relational SQL database.',
        verified: true,
      },
      {
        title: 'Barcode & ID Card Generation',
        detail: 'Automated generation of library barcodes and student/member ID cards.',
        verified: true,
      },
      {
        title: 'Report Generation & Dynamic Workflows',
        detail: 'Database-driven operational reports supporting daily library administration.',
        verified: true,
      },
      {
        title: 'Authentication, Reset & Registration',
        detail: 'Protected login screen with password recovery and new member registration workflows.',
        verified: true,
      },
    ],
    techStack: ['PHP', 'CodeIgniter', 'SQL', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Ajax', 'AdminLTE', 'Toastr'],
    challenges: [
      'Maintaining accurate relational consistency between inventory, issued records, and generated reports.',
      'Ensuring strict access control so unauthenticated users remain restricted to login/recovery pages.',
    ],
    screenshots: {
      desktop: '/images/projects/kmc-lms.png',
      alt: 'KMC Medical College LMS public login screen from kmcmedicalcollege.in/lms/login/index',
      caption: 'Live desktop capture (1440×900) of the KMC LMS authentication portal.',
      isLiveCapture: true,
    },
    accentColor: '#38BDF8',
  },
  {
    slug: 'shifa-healthcare',
    title: 'Shifa Healthcare & Multi Business',
    shortTitle: 'Shifa Healthcare',
    category: 'Healthcare',
    tags: ['Healthcare', 'Consultancy', 'Business Website', 'OIMS'],
    featured: true,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://shifahealth.in/',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Trainee Developer',
    summary:
      'Corporate website for Shifa Healthcare & Multi Business Pvt. Ltd. (Tamil Nadu), presenting healthcare consultancy, hospital planning, medical equipment procurement, accreditations, and appointment booking.',
    overview:
      'Designed by OIMS IT, shifahealth.in presents Shifa Healthcare’s consultancy, clinic development, medical college advisory, accreditation guidance (NABL, NABH, JCI), staffing, and software implementation services across India.',
    businessProblem:
      'Healthcare founders and hospital administrators evaluating consultancy partners need clear service categorization, accreditation coverage, and a low-friction way to book consultations.',
    objectives: [
      'Communicate diverse consultancy, procurement, staffing, and software verticals cleanly.',
      'Provide straightforward appointment booking and consultation enquiry pathways.',
      'Maintain cohesive branding and smooth responsive presentation across devices.',
    ],
    solution:
      'A structured multi-page corporate website built with modular CSS (`design-system.css`, `components.css`, `main.css`), Bootstrap, AOS scroll animations, GLightbox, and Swiper.',
    responsibilities: [
      'Contributed within the OIMS IT team to responsive layouts, service presentation, and website maintenance.',
    ],
    features: [
      {
        title: 'Consultancy & Project Verticals',
        detail: 'Covers hospital development, ICU setup, medical college consultancy, equipment procurement, recruitment, software installation, and marketing.',
        verified: true,
      },
      {
        title: 'Accreditations & Specialized Services',
        detail: 'Dedicated pathways for NABL, NABH, JCI Accreditation, Tele-Medicine Services, Blood Bank Setup, and Ayurveda Hospital projects.',
        verified: true,
      },
      {
        title: 'Appointment & Consultation Flow',
        detail: 'Prominent Book Appointment and Free Consultation calls to action integrated into primary navigation.',
        verified: true,
      },
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AOS', 'Swiper', 'GLightbox'],
    challenges: [
      'Organizing a wide service catalog (11+ consultancy offerings plus accreditation tracks) into a calm, scannable layout.',
    ],
    screenshots: {
      desktop: '/images/projects/shifa-healthcare.png',
      alt: 'Shifa Healthcare & Multi Business live desktop screenshot from shifahealth.in',
      caption: 'Live desktop capture (1440×900) of shifahealth.in.',
      isLiveCapture: true,
    },
    accentColor: '#34D399',
  },
  {
    slug: 'vrims-medical-college',
    title: 'Viraat Ramayan Institute of Medical Sciences (VRIMS)',
    shortTitle: 'VRIMS Medical College',
    category: 'Institutional',
    tags: ['Medical Education', 'Institutional', 'PHP', 'OIMS'],
    featured: true,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://vrims.oims.co.in/',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Trainee Developer',
    summary:
      'Institutional medical college website for Viraat Ramayan Institute of Medical Sciences (East Champaran, Bihar) — showcasing its NMC-approved M.B.B.S. programme, 8 departments, connected hospital, and regulatory disclosures.',
    overview:
      'Built and maintained by OIMS IT (footer credits: "Design and Developed by OIMS IT"), vrims.oims.co.in combines public academic information, ambulance details, admissions guidance, anti-ragging/committee PDFs, and media galleries.',
    businessProblem:
      'Medical colleges must present admissions, regulatory notices (NMC-1.3, MSR 2023), anti-ragging helplines, and departmental information clearly to students and regulators.',
    objectives: [
      'Deliver structured institutional navigation covering academics, ambulance, departments, events, and compliance.',
      'Separate mobile and desktop navigation cleanly via dedicated modular CSS.',
      'Make anti-ragging helpline and admissions calls to action immediately visible.',
    ],
    solution:
      'A PHP-driven institutional portal using modular CSS stylesheets (`main.css`, `components.css`, `responsive.css`, `mobile-nav.css`, `vrims-redesign.css`).',
    responsibilities: [
      'Contributed within the OIMS IT team to PHP-backed institutional pages and responsive layout implementation.',
    ],
    features: [
      {
        title: 'Academic & Hospital Overview',
        detail: 'Highlights M.B.B.S. medical programme, 8 departments, connected hospital, and ambulance services.',
        verified: true,
      },
      {
        title: 'Compliance & Student Safety',
        detail: 'Top bar anti-ragging helpline (18002036647), Gender Harassment Committee PDFs, NMC-1.3, and MSR 2023 sections.',
        verified: true,
      },
      {
        title: 'Admissions, Media & Careers',
        detail: 'Includes Admissions navigation, counselling links, Image Gallery, Events, FAQs, and Current Openings.',
        verified: true,
      },
    ],
    techStack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Responsive CSS'],
    challenges: [
      'Maintaining readable editorial hierarchy across institutional compliance pages, news galleries, and admissions flows.',
    ],
    screenshots: {
      desktop: '/images/projects/vrims-medical-college.png',
      alt: 'VRIMS Medical College live desktop screenshot from vrims.oims.co.in',
      caption: 'Live desktop capture (1440×900) of vrims.oims.co.in.',
      isLiveCapture: true,
    },
    accentColor: '#A78BFA',
  },
  {
    slug: 'kmc-nursing-college',
    title: 'KMC College of Nursing',
    shortTitle: 'KMC Nursing College',
    category: 'Education',
    tags: ['Nursing', 'Medical Education', 'PHP', 'OIMS'],
    featured: true,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://nursing.kmcmedicalcollege.in/',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Trainee Developer',
    summary:
      'Institutional website for KMC College of Nursing (Maharajganj, UP) affiliated with Atal Bihari Vajpayee Medical University, presenting nursing programs, faculty leadership, laboratories, library, and campus facilities.',
    overview:
      'Operated under Shanti Foundation at the KMC Campus and credited to OIMS IT ("Design and Developed & Maintained by OIMS IT"), the site gives prospective nursing students clear access to courses, admissions, campus facilities, and leadership messages.',
    businessProblem:
      'Nursing applicants need distinct course, eligibility, facility, and hospital-exposure information separate from the main MBBS medical college portal.',
    objectives: [
      'Present academic affiliation, vision/mission, and leadership messages credibly.',
      'Highlight specialized nursing labs, e-library, hostel, transport, and clinical training.',
      'Keep course and admission routes accessible across mobile and desktop viewports.',
    ],
    solution:
      'A PHP-driven website built with Bootstrap 5.3.2, Font Awesome 6.4.0, and custom stylesheets.',
    responsibilities: [
      'Contributed within the OIMS IT team to responsive Bootstrap layouts, PHP pages, and institutional content updates.',
    ],
    features: [
      {
        title: 'Institutional Profile & Leadership',
        detail: 'Covers affiliation with Atal Bihari Vajpayee Medical University, Vision & Mission, and Chairman, CMD, and Principal messages.',
        verified: true,
      },
      {
        title: 'Specialized Labs & Student Facilities',
        detail: 'Highlights Nursing Foundation, Pre-clinical Science, OBG & Paediatrics, and Nutrition labs, Library & E-Library, Hostel & Mess, and Transport.',
        verified: true,
      },
      {
        title: 'Course, Admission & Gallery Pages',
        detail: 'Dedicated navigation for Home, About, Courses, Hospital, Gallery, Admission, Contact, and Eligibility.',
        verified: true,
      },
    ],
    techStack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Bootstrap 5', 'Font Awesome'],
    challenges: [
      'Presenting leadership profiles, lab details, and admission pathways clearly while staying visually aligned with the KMC campus identity.',
    ],
    screenshots: {
      desktop: '/images/projects/kmc-nursing-college.png',
      alt: 'KMC College of Nursing live desktop screenshot from nursing.kmcmedicalcollege.in',
      caption: 'Live desktop capture (1440×900) of nursing.kmcmedicalcollege.in.',
      isLiveCapture: true,
    },
    accentColor: '#F472B6',
  },
  {
    slug: 'oims-ongoing-lms',
    title: 'Learning Management System (OIMS)',
    shortTitle: 'OIMS LMS',
    category: 'Education',
    tags: ['LMS', 'CRUD', 'CodeIgniter', 'OIMS'],
    featured: false,
    isOims: true,
    status: 'Live',
    liveUrl: 'https://lms.oimsdoc.com/',
    organization: 'OIMS IT',
    period: 'Mar 2024 – Jun 2025',
    role: 'Developer',
    summary:
      'Learning Management System for medical institutions focusing on CRUD operations, user role management, and dynamic content display.',
    overview:
      'Linked directly from KMC Medical College’s Book & Library Facilities section, this LMS targets medical education workflows with dynamic content rendering and structured role separation.',
    businessProblem:
      'Medical colleges need flexible digital platforms to organize learning materials and manage different user permissions without relying on manual spreadsheets.',
    objectives: [
      'Implement reliable CRUD operations backed by relational SQL storage.',
      'Separate permissions cleanly using user role management.',
      'Render dynamic course and learning content using Ajax and PHP/CodeIgniter.',
    ],
    solution: 'Built using PHP, CodeIgniter, JavaScript, SQL, Bootstrap, and Ajax.',
    responsibilities: [
      'Implemented CRUD flows, user role management, REST APIs, and dynamic views independently.',
    ],
    features: [
      {
        title: 'CRUD Management Workflows',
        detail: 'Structured create, read, update, and delete workflows backed by SQL.',
        verified: true,
      },
      {
        title: 'User Role Management',
        detail: 'Role-based separation for institutional learners and staff.',
        verified: true,
      },
      {
        title: 'Dynamic Content Display',
        detail: 'Asynchronous UI updates using JavaScript and Ajax.',
        verified: true,
      },
    ],
    techStack: ['PHP', 'CodeIgniter', 'JavaScript', 'SQL', 'Bootstrap', 'Ajax'],
    challenges: [
      'Balancing rapid feature delivery with clean MVC separation and thorough validation rules.',
    ],
    screenshots: {
      alt: 'OIMS Learning Management System preview',
      caption: 'Live LMS portal hosted at lms.oimsdoc.com.',
      isLiveCapture: false,
    },
    accentColor: '#6366F1',
  },
  {
    slug: 'yatra-tour-travel',
    title: 'Yatra — Tour & Travel Website',
    shortTitle: 'Yatra Travel',
    category: 'Personal',
    tags: ['Frontend', 'Responsive', 'Personal'],
    featured: false,
    isOims: false,
    status: 'Live',
    liveUrl: 'https://aryanacharya2004.github.io/yatra-tour-and-travel-/',
    repoUrl: 'https://github.com/aryanacharya2004',
    organization: 'Independent Project',
    role: 'Solo Developer',
    summary:
      'Independently developed responsive tour and travel website enabling users to explore travel destinations across devices.',
    overview:
      'A clean frontend project demonstrating responsive layout design, destination presentation, and interactive client-side scripting.',
    businessProblem:
      'Travelers browsing destinations on mobile need fast-loading, visually organized pages to explore itineraries and locations easily.',
    objectives: [
      'Build a responsive travel showcase from scratch without heavy frontend frameworks.',
      'Ensure clean destination discovery across phone and desktop viewports.',
    ],
    solution: 'Crafted independently with semantic HTML, custom CSS, and vanilla JavaScript, deployed via GitHub Pages.',
    responsibilities: [
      'Designed layout structure, responsive styling, and client-side interactions.',
      'Deployed and hosted the site on GitHub Pages.',
    ],
    features: [
      {
        title: 'Responsive Destination Showcase',
        detail: 'Adapts cleanly across mobile, tablet, and desktop screens.',
        verified: true,
      },
      {
        title: 'Zero-Backend Deployment',
        detail: 'Fast static hosting through GitHub Pages.',
        verified: true,
      },
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    challenges: [
      'Keeping image layouts sharp and aligned across narrow and wide viewports using vanilla CSS.',
    ],
    screenshots: {
      alt: 'Yatra Tour and Travel website preview',
      caption: 'Live static site hosted on GitHub Pages.',
      isLiveCapture: false,
    },
    accentColor: '#F59E0B',
  },
  {
    slug: 'bcs-hospital-management',
    title: 'Hospital Management System (HMS)',
    shortTitle: 'Hospital Management System',
    category: 'Healthcare',
    tags: ['Healthcare', 'HMS', 'Internship', 'CodeIgniter'],
    featured: false,
    isOims: false,
    status: 'Completed',
    organization: 'BCS (Internship)',
    period: 'Jan 2024 – Feb 2024',
    role: 'Web Development Intern (Team Project)',
    summary:
      'Collaborative hospital operations management system developed during my internship at BCS using PHP, CodeIgniter, SQL, and Bootstrap.',
    overview:
      'Developed with a team during my Jan–Feb 2024 internship at BCS, this internal application focused on digitizing core hospital operational records and workflows.',
    businessProblem:
      'Paper-based hospital tracking slows down operational visibility and makes updating patient and administrative records error-prone.',
    objectives: [
      'Model hospital operational data in SQL.',
      'Deliver responsive MVC forms and tabular views for staff workflows.',
    ],
    solution: 'Built collaboratively with PHP, CodeIgniter, SQL, HTML, CSS, JavaScript, Bootstrap, and Ajax.',
    responsibilities: [
      'Implemented application modules and database-driven UI forms alongside the BCS team.',
    ],
    features: [
      {
        title: 'Operational Web Modules',
        detail: 'Database-backed forms and structured views supporting hospital operations.',
        verified: true,
      },
      {
        title: 'MVC & Ajax Architecture',
        detail: 'CodeIgniter backend paired with asynchronous frontend requests.',
        verified: true,
      },
    ],
    techStack: ['PHP', 'CodeIgniter', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Ajax'],
    challenges: [
      'Collaborating cleanly in a team MVC codebase during a focused two-month internship.',
    ],
    screenshots: {
      alt: 'Hospital Management System internship project',
      caption: 'Internal internship project built at BCS.',
      isLiveCapture: false,
    },
    accentColor: '#10B981',
  },
  {
    slug: 'bcs-multi-business',
    title: 'Multi-Business Web Platform',
    shortTitle: 'Multi-Business Platform',
    category: 'Web Platform',
    tags: ['CodeIgniter', 'Web Platform', 'Internship'],
    featured: false,
    isOims: false,
    status: 'Completed',
    organization: 'BCS (Internship)',
    period: 'Jan 2024 – Feb 2024',
    role: 'Web Development Intern (Team Project)',
    summary:
      'Collaborative web platform designed to support multiple business offerings under a unified CodeIgniter codebase.',
    overview:
      'Built during my BCS internship alongside the Hospital Management System, this platform provided reusable web modules supporting multiple business lines.',
    businessProblem:
      'Operating separate standalone sites for related business verticals increases maintenance overhead and splits content management.',
    objectives: [
      'Share responsive layouts and reusable PHP/CodeIgniter components across business pages.',
      'Keep frontend interactions smooth with Ajax and Bootstrap.',
    ],
    solution: 'Team-built CodeIgniter, PHP, JavaScript, Bootstrap, and Ajax web platform.',
    responsibilities: [
      'Contributed to frontend templates, backend integration, and ongoing maintenance tasks.',
    ],
    features: [
      {
        title: 'Unified Multi-Business Structure',
        detail: 'Shared MVC platform supporting multiple business presentations.',
        verified: true,
      },
      {
        title: 'Responsive Bootstrap UI',
        detail: 'Accessible layouts across desktop and mobile viewports.',
        verified: true,
      },
    ],
    techStack: ['CodeIgniter', 'PHP', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Ajax'],
    challenges: [
      'Keeping templates adaptable for distinct business sections while avoiding duplicated code.',
    ],
    screenshots: {
      alt: 'Multi-Business Web Platform internship project',
      caption: 'Internal internship project built at BCS.',
      isLiveCapture: false,
    },
    accentColor: '#8B5CF6',
  },
];

export const projectCategories = [
  'All',
  'OIMS Projects',
  'Testing & QA',
  'Telemedicine',
  'Healthcare',
  'Education',
  'Institutional',
  'Personal',
] as const;
