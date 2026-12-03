const { Portfolio } = require('../models/database/Portfolio');
const { Message } = require('../models/database/Message');
const { Response } = require('../../Shared/API/wrappers/Response');
const { config } = require('../../Shared/API/config/config');

const defaultPortfolioData = {
  aboutMe: {
    role: 'Full-Stack Software Engineer (.NET Core • React / Node.js • PHP / Laravel)',
    education: 'Computer Engineering',
    college: 'Kantipur Engineering College',
    gradYear: 2025,
    traits: ['enthusiastic', 'fast-learning', 'adaptable', 'solution-oriented'],
    focus: 'collaborative environments',
    intro: 'Computer Engineering graduate (NEC Registered) with 1+ year of production experience shipping enterprise ERP/HRM platforms, e-commerce storefronts, and cross-platform mobile POS apps. Specialized in .NET Core / Blazor, MERN (TypeScript), Laravel / CodeIgniter 4, and high-throughput MSSQL / MySQL stored-procedure architectures.',
    typewriterPhrases: [
      'I build scalable full-stack applications.',
      'I craft clean, performant user experiences.',
      'I turn ideas into production-ready code.',
      "Let's build something amazing together.",
    ],
    stats: {
      yearsExperience: '1+',
      projectsShipped: '8+',
      techStacks: '12+',
      curiosity: '∞',
    },
  },
  education: [
    {
      icon: '🎓',
      year: '2025',
      title: 'Computer Engineering',
      institution: 'Kantipur Engineering College, Dhapakhel, Lalitpur',
    },
    {
      icon: '📜',
      year: '2025',
      title: 'MERN Stack Certification',
      institution: 'Broadway InfoSys, Tinkune, Koteshwor',
    },
  ],
  skills: [
    { name: '.NET Core', level: '', icon: '/assets/icons/dotnet.svg' },
    { name: 'Blazor', level: '', icon: '/assets/icons/blazor.svg' },
    { name: 'React', level: '', icon: '/assets/icons/react.svg' },
    { name: 'TypeScript', level: '', icon: '/assets/icons/typescript.svg' },
    { name: 'Node.js', level: '', icon: '/assets/icons/nodejs.svg' },
    { name: 'Laravel', level: '', icon: '/assets/icons/laravel.svg' },
    { name: 'CodeIgniter 4', level: '', icon: '/assets/icons/codeigniter.svg' },
    { name: 'MSSQL', level: '', icon: '/assets/icons/ssms.svg' },
    { name: 'MySQL', level: '', icon: '/assets/icons/mysql.svg' },
    { name: 'MongoDB', level: '', icon: '/assets/icons/mongodb.svg' },
  ],
  tools: [
    'Docker',
    'CI/CD Pipeline',
    'IIS',
    'Git',
    'GitHub Actions',
    'GitLab',
    'JWT Auth',
    'RBAC',
    'SignalR',
    'Dapper',
    'Redis',
    'Laravel Sanctum',
    'React Native',
    'Angular',
    'Socket.IO',
    'Render',
    'Hugging Face',
    'Mistral-7B',
    'EmailJS',
    'Adobe Photoshop',
    'Claude',
    'ChatGPT',
    'Antigravity',
  ],
  languages: {
    programming: [
      { name: 'JavaScript (ES6+)', rating: '', icon: '/assets/icons/javascript.svg' },
      { name: 'TypeScript', rating: '', icon: '/assets/icons/typescript.svg' },
      { name: 'HTML5 / CSS', rating: '', icon: '/assets/icons/html5.svg' },
      { name: 'SQL', rating: '', icon: '/assets/icons/sql.svg' },
      { name: 'PHP', rating: '', icon: '/assets/icons/php.svg' },
      { name: 'C#', rating: '', icon: '/assets/icons/csharp.svg' },
      { name: 'Python', rating: '', icon: '/assets/icons/python.svg' },
    ],
    spoken: [
      { name: 'Nepali', rating: 'Native' },
      { name: 'English', rating: 'Fluent' },
      { name: 'Hindi', rating: 'Conversational' },
    ],
  },
  experience: [
    {
      company: 'Uranus Tech Nepal',
      period: '2025 — PRESENT',
      role: 'Jr. Full Stack Developer',
      bulletPoints: [
        'CTS (Cooler Tracking System): Architected and engineered industrial asset tracking and telemetry platform utilizing .NET Core, Angular, and Blazor.',
        'DMSLite (Distributor Management System): Developed high-throughput enterprise document ingestion, data management, and record governance services in .NET Core and Blazor.',
        'UraCare: Built comprehensive geriatric healthcare management system enabling elderly individuals to submit structured intake assessments, automatically routing tailored institutional care workflows (.NET Core / Blazor).',
        'PLM (Product Lifecycle Management): Developed enterprise-grade knitwear manufacturing platform in PHP (CodeIgniter 4 / CI4) managing complete lifecycle from PO Creation, Yarn Procurement, Fabric Dyeing, to Export Shipping.',
        'NKMIS: Engineered the .NET Core / Blazor planning & job continuation counterpart to PLM, architecting seamless REST API crosstalk between CI4 PHP and .NET systems.',
        'HRM (Human Resource Management System): Developed the mission-critical TADA Module (Travel Allowance & Daily Allowance automated expense calculations, claim submissions, and multi-tier approvals) for microfinance institutions (Laghubitta) in .NET Core & Blazor.',
        'EFlow: Executed critical production diagnostic and rapid bug-fixing sprints leveraging architectural patterns from CTS and DMS.',
        'Database Engineering (MSSQL & MySQL): Designed and optimized relational schemas, complex Stored Procedures, Views, Table/Scalar Functions, and automated SQL Server Agent Jobs in MSSQL, as well as Stored Procedures and query indexing in MySQL.',
      ],
    },
    {
      company: 'Flash Tech Pvt. Ltd.',
      period: '2025 — 2025',
      role: 'Jr. Full Stack Developer',
      bulletPoints: [
        'POS Mobile Application (React Native): Engineered and maintained a cross-platform mobile Point-of-Sale (POS) application using React Native for fast billing, product catalog management, receipt handling, and real-time order workflows on iOS and Android.',
        'Hokaidomart, Mirai Sekkai, Sisterhood & Nonabazar: Developed and customized production e-commerce websites—spanning general retail (Hokaidomart, Nonabazar), Japanese skincare & wellness (Mirai Sekkai), and clothing brand retail (Sisterhood)—with payment integration, authentication, and order tracking.',
        'AuSB (Auditing Standards Board, Nepal): Worked on the web platform for Nepal’s statutory auditing standards body established under the Nepal Chartered Accountants Act, supporting official standards and publications.',
        'Engineering Stack & Collaboration (GitLab, Laravel PHP, MySQL & React Native): Managed collaborative version control and deployments via GitLab alongside Laravel PHP, MySQL backends, and React Native mobile features.',
      ],
    },
    {
      company: 'Index Securities Ltd.',
      period: 'INTERNSHIP',
      role: 'PHP Web Development Intern',
      bulletPoints: [
        'Rebuilt the company website using PHP, focusing on responsiveness and usability.',
        'Developed admin features for dynamic notice and gallery management and integrated EmailJS for contact and notification.',
        'Contributed to UI/UX and logo design using Adobe Photoshop; liaising with senior leadership for design approval and deployment.',
      ],
    },
  ],
  projects: [
    {
      category: 'other',
      title: 'HRM & Restaurant Management Suite',
      description: 'Private .NET Core & Blazor suite with Passkey/OAuth auth, HRM (staff, attendance, leave, roster), and Restaurant POS (floor plan, KOT/BOT, inventory).',
      tags: ['.NET Core', 'Blazor', 'Dapper', 'SignalR', 'Private'],
      imageUrl: '/images/projects/hrm-restro-1.png',
      images: [
        '/images/projects/hrm-restro-1.png',
        '/images/projects/hrm-restro-2.png',
        '/images/projects/hrm-restro-3.png',
        '/images/projects/hrm-restro-4.png',
      ],
      githubUrl: '',
      liveUrl: 'https://bijayatestui.runasp.net',
      progress: 'Completed',
    },
    {
      category: 'other',
      title: 'Himalaya Online Shop',
      description: 'MERN e-commerce storefront and admin suite with catalog search, cart/checkout, real-time Socket.IO order tracking, Redis caching, and RBAC.',
      tags: ['MERN', 'TypeScript', 'Ant Design', 'Socket.IO', 'Redis'],
      imageUrl: '/images/projects/ecommerce-8.png',
      images: [
        '/images/projects/ecommerce-8.png',
        '/images/projects/ecommerce-7.png',
        '/images/projects/ecommerce-6.png',
        '/images/projects/ecommerce-5.png',
        '/images/projects/ecommerce-4.png',
        '/images/projects/ecommerce-3.png',
        '/images/projects/ecommerce-2.png',
        '/images/projects/ecommerce-1.png',
      ],
      githubUrl: '',
      liveUrl: 'https://e-commerce-fxmo.onrender.com',
      progress: 'In Progress',
    },
    {
      category: 'academic',
      title: 'IELTS Essay Evaluation Model',
      description: 'NLP pipeline for automated IELTS essay evaluation using LSTM and fine-tuned Mistral-7B. Generates structured feedback and band scores based on IELTS criteria.',
      tags: ['AI/ML', 'NLP', 'Mistral-7B', 'Python', 'MERN', 'LLM', 'Hugging Face', 'Fine-tuning'],
      imageUrl: 'https://image.qwenlm.ai/public_source/ba22625e-0968-44a4-849d-c6f1ee882c7e/10b6c4a30-d98b-4fb6-b75a-dbe0942f0d68.png',
      githubUrl: '',
      liveUrl: '',
    },
    {
      category: 'academic',
      title: 'Email Spam Detection',
      description: 'Spam-detection system using Hugging Face dataset and Random Forest classifier. MERN-based messaging system processes each message through the ML model.',
      tags: ['ML', 'Random Forest', 'MERN', 'Python', 'Hugging Face'],
      imageUrl: 'https://image.qwenlm.ai/public_source/ba22625e-0968-44a4-849d-c6f1ee882c7e/1658b3dbe-f09b-4a93-9319-5fb072ef5f00.png',
      githubUrl: '',
      liveUrl: '',
    },
    {
      category: 'other',
      title: 'Role-based Task Manager',
      description: 'Full-stack task management with Laravel REST API, React frontend, Sanctum auth, and role-based access control.',
      tags: ['Laravel', 'React', 'RBAC'],
      imageUrl: 'https://image.qwenlm.ai/public_source/ba22625e-0968-44a4-849d-c6f1ee882c7e/1c697ea64-5306-4603-9c79-28511b82e032.png',
      githubUrl: '#',
      liveUrl: '',
    },
    {
      category: 'other',
      title: 'Aurora — E-commerce',
      description: 'Functional e-commerce with product listing, search, auth, and real-time customer-seller chat via Socket.IO.',
      tags: ['MERN', 'Socket.IO'],
      imageUrl: 'https://image.qwenlm.ai/public_source/ba22625e-0968-44a4-849d-c6f1ee882c7e/16894d421-d03f-41c1-87f4-4694f8ca5ef0.png',
      githubUrl: '#',
      liveUrl: '#',
    },
    {
      category: 'other',
      title: 'Himalaya Production',
      description: 'Media-focused website showcasing production videos with clean UI, smooth playback, and efficient media handling.',
      tags: ['Digital Marketing', 'Video'],
      imageUrl: 'https://image.qwenlm.ai/public_source/ba22625e-0968-44a4-849d-c6f1ee882c7e/1c15fc734-349e-4033-a89a-b56c91e2b986.png',
      githubUrl: '#',
      liveUrl: '#',
    },
  ],
  marquee: ['REACT', 'NODE.JS', 'TYPESCRIPT', 'MONGODB', 'LARAVEL', '.NET', 'SOCKET.IO', 'REACT NATIVE', 'PYTHON', 'MYSQL', 'DOCKER', 'CI/CD', 'IIS'],
  contact: {
    name: 'Bijaya Kingring',
    role: 'Full-Stack Software Engineer (.NET Core • React / Node.js • PHP / Laravel)',
    phone: '+977 9841328533',
    email: '3ijayakingmagar@gmail.com',
    location: 'Kalanki, Kathmandu',
    githubUrl: 'https://github.com/R0b000',
    linkedinUrl: '',
    available: true,
  },
};

class PortfolioService {
  async getPortfolioData() {
    try {
      let portfolio = await Portfolio.findOne().exec();
      if (!portfolio) {
        console.log('[PortfolioService] No portfolio data found. Seeding database with defaults...');
        portfolio = await Portfolio.create(defaultPortfolioData);
      }
      return Response.success(portfolio, ['Portfolio data retrieved successfully']);
    } catch (error) {
      console.error('[PortfolioService.getPortfolioData] Error:', error);
      return Response.fail('Failed to fetch portfolio data', [error.message], 500);
    }
  }

  async updatePortfolioData(data) {
    try {
      let portfolio = await Portfolio.findOne().exec();
      if (!portfolio) {
        portfolio = await Portfolio.create({ ...defaultPortfolioData, ...data });
      } else {
        portfolio = await Portfolio.findByIdAndUpdate(portfolio._id, data, { new: true }).exec();
      }
      return Response.success(portfolio, ['Portfolio data updated successfully']);
    } catch (error) {
      console.error('[PortfolioService.updatePortfolioData] Error:', error);
      return Response.fail('Failed to update portfolio data', [error.message], 500);
    }
  }

  async saveMessage(data) {
    try {
      const { name, email, subject, message } = data;
      if (!name || !email || !subject || !message) {
        return Response.fail('Missing required fields', [], 400);
      }
      const newMessage = await Message.create({ name, email, subject, message });
      return Response.success(newMessage, ['Message sent successfully'], 201);
    } catch (error) {
      console.error('[PortfolioService.saveMessage] Error:', error);
      return Response.fail('Failed to send message', [error.message], 500);
    }
  }

  async getMessages() {
    try {
      const messages = await Message.find().sort({ createdAt: -1 }).exec();
      return Response.success(messages, ['Messages retrieved successfully']);
    } catch (error) {
      console.error('[PortfolioService.getMessages] Error:', error);
      return Response.fail('Failed to fetch messages', [error.message], 500);
    }
  }

  async incrementHireMeClicks() {
    try {
      const portfolio = await Portfolio.findOneAndUpdate({}, { $inc: { 'analytics.hireMeClicks': 1 } }, { new: true }).exec();
      return Response.success(portfolio, ['Incremented hire me count successfully']);
    } catch (error) {
      console.error('[PortfolioService.incrementHireMeClicks] Error:', error);
      return Response.fail('Failed to increment hire me count', [error.message], 500);
    }
  }

  async incrementProjectClicks() {
    try {
      const portfolio = await Portfolio.findOneAndUpdate({}, { $inc: { 'analytics.projectClicks': 1 } }, { new: true }).exec();
      return Response.success(portfolio, ['Incremented project count successfully']);
    } catch (error) {
      console.error('[PortfolioService.incrementProjectClicks] Error:', error);
      return Response.fail('Failed to increment project count', [error.message], 500);
    }
  }

  async markMessageAsRead(messageId) {
    try {
      const message = await Message.findByIdAndUpdate(messageId, { isRead: true }, { new: true }).exec();
      if (!message) {
        return Response.fail('Message not found', [], 404);
      }
      return Response.success(message, ['Message marked as read successfully']);
    } catch (error) {
      console.error('[PortfolioService.markMessageAsRead] Error:', error);
      return Response.fail('Failed to mark message as read', [error.message], 500);
    }
  }

  async incrementViews() {
    try {
      const portfolio = await Portfolio.findOneAndUpdate({}, { $inc: { 'analytics.views': 1 } }, { new: true }).exec();
      return Response.success(portfolio, ['Incremented page view count successfully']);
    } catch (error) {
      console.error('[PortfolioService.incrementViews] Error:', error);
      return Response.fail('Failed to increment views count', [error.message], 500);
    }
  }
}

module.exports = { PortfolioService };
