const { Portfolio } = require('../models/database/Portfolio');
const { Message } = require('../models/database/Message');
const { Response } = require('../../Shared/API/wrappers/Response');
const { config } = require('../../Shared/API/config/config');

const defaultPortfolioData = {
  aboutMe: {
    role: 'Full Stack Developer',
    education: 'Computer Engineering',
    college: 'Kantipur Engineering College',
    gradYear: 2025,
    traits: ['enthusiastic', 'fast-learning', 'adaptable', 'solution-oriented'],
    focus: 'collaborative environments',
    intro: 'Computer Engineering graduate crafting scalable web experiences. Specializing in MERN stack, Laravel, and .NET. Building fast, secure, and elegant systems.',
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
    { name: 'HTML5 / CSS / JS (ES6+)', level: '95%', icon: '/assets/icons/javascript.svg' },
    { name: 'TypeScript / React.js', level: '92%', icon: '/assets/icons/react.svg' },
    { name: 'Ant Design / TailwindCSS', level: '94%', icon: '/assets/icons/react.svg' },
    { name: 'Node.js / Express.js', level: '90%', icon: '/assets/icons/nodejs.svg' },
    { name: 'MongoDB / MySQL / MS SQL', level: '88%', icon: '/assets/icons/mysql.svg' },
    { name: 'Socket.IO / REST APIs', level: '88%', icon: '/assets/icons/socketio.svg' },
    { name: 'Docker / CI/CD / IIS', level: '80%', icon: '/assets/icons/docker.svg' },
    { name: 'PHP (Laravel / CodeIgniter)', level: '82%', icon: '/assets/icons/laravel.svg' },
    { name: 'C# (.NET)', level: '75%', icon: '/assets/icons/dotnet.svg' },
    { name: 'Python / ML (LSTM, RF)', level: '78%', icon: '/assets/icons/python.svg' },
  ],
  tools: [
    'Git',
    'Ant Design',
    'JWT Auth',
    'bcryptjs',
    'CORS',
    'Custom Middleware',
    'Custom Hooks',
    'React Native',
    'Laravel Sanctum',
    'RBAC',
    'Hugging Face',
    'Mistral-7B',
    'EmailJS',
    'Adobe Photoshop',
    'Render',
    'MySQL',
    'Docker',
    'CI/CD Pipeline',
    'IIS',
    'GitHub Actions',
    'GitLab',
    'Claude',
    'ChatGPT',
    'Antigravity',
  ],
  languages: {
    programming: [
      { name: 'JavaScript (ES6+)', rating: '★★★★★', icon: '/assets/icons/javascript.svg' },
      { name: 'TypeScript', rating: '★★★★☆', icon: '/assets/icons/typescript.svg' },
      { name: 'HTML5 / CSS', rating: '★★★★★', icon: '/assets/icons/html5.svg' },
      { name: 'SQL', rating: '★★★★☆', icon: '/assets/icons/sql.svg' },
      { name: 'PHP', rating: '★★★★☆', icon: '/assets/icons/php.svg' },
      { name: 'C#', rating: '★★★☆☆', icon: '/assets/icons/csharp.svg' },
      { name: 'Python', rating: '★★★★☆', icon: '/assets/icons/python.svg' },
    ],
    spoken: [
      { name: 'Nepali', rating: 'Native' },
      { name: 'English', rating: 'Fluent' },
      { name: 'Hindi', rating: 'Conversational' },
    ],
  },
  experience: [
    {
      company: 'URANUS TECH COMPANY',
      period: '2025 — PRESENT',
      role: 'Jr. Full Stack Developer',
      bulletPoints: [
        'Developing and architecting high-performance enterprise web applications and responsive client platforms using React, TypeScript, and Ant Design.',
        'Engineering scalable RESTful microservices, real-time socket communications, and optimized database pipelines with Node.js, Express, MongoDB, and SQL.',
        'Collaborating in cross-functional agile teams to deliver mission-critical software solutions, secure authentication flows, and automated CI/CD workflows.',
      ],
    },
    {
      company: 'FLASH TECH PVT. LTD.',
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
      company: 'INDEX SECURITIES LTD.',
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
    role: 'Full Stack Developer',
    phone: '+977 9841328533',
    email: '3ijayakingmagar@gmail.com',
    location: 'Kalanki, Kathmandu',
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
