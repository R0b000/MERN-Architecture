const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  icon: { type: String, default: '' },
  year: { type: String, required: true },
  title: { type: String, required: true },
  institution: { type: String, required: true },
});

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, default: '' },
  icon: { type: String, default: '' },
});

const LanguageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: String, default: '' },
  icon: { type: String, default: '' },
});

const ExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  period: { type: String, required: true },
  role: { type: String, required: true },
  bulletPoints: [{ type: String }],
});

const ProjectSchema = new mongoose.Schema({
  category: { type: String, required: true }, // "academic" or "other"
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: [{ type: String }],
  imageUrl: { type: String, default: '' },
  images: [{ type: String }],
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  progress: { type: String, default: 'Completed' }, // "Planning", "In Progress", "Completed"
});

const PortfolioSchema = new mongoose.Schema(
  {
    aboutMe: {
      role: { type: String, default: 'Full-Stack Software Engineer (.NET Core • React / Node.js • PHP / Laravel)' },
      education: { type: String, default: 'Computer Engineering' },
      college: { type: String, default: 'Kantipur Engineering College' },
      gradYear: { type: Number, default: 2025 },
      traits: [{ type: String }],
      focus: { type: String, default: 'collaborative environments' },
      intro: { type: String, default: '' },
      typewriterPhrases: [{ type: String }],
      stats: {
        yearsExperience: { type: String, default: '1+' },
        projectsShipped: { type: String, default: '7+' },
        techStacks: { type: String, default: '10+' },
        curiosity: { type: String, default: '∞' },
      },
    },
    education: [EducationSchema],
    skills: [SkillSchema],
    tools: [{ type: String }],
    languages: {
      programming: [LanguageSchema],
      spoken: [LanguageSchema],
    },
    experience: [ExperienceSchema],
    projects: [ProjectSchema],
    marquee: [{ type: String }],
    analytics: {
      views: { type: Number, default: 0 },
      hireMeClicks: { type: Number, default: 0 },
      projectClicks: { type: Number, default: 0 }
    },
    contact: {
      name: { type: String, default: 'Bijaya Kingring' },
      role: { type: String, default: 'Full-Stack Software Engineer (.NET Core • React / Node.js • PHP / Laravel)' },
      phone: { type: String, default: '+977 9841328533' },
      email: { type: String, default: '3ijayakingmagar@gmail.com' },
      location: { type: String, default: 'Kalanki, Kathmandu' },
      githubUrl: { type: String, default: 'https://github.com/R0b000' },
      linkedinUrl: { type: String, default: '' },
      available: { type: Boolean, default: true },
    },
  },
  {
    timestamps: true,
  }
);

const Portfolio = mongoose.model('Portfolio', PortfolioSchema);

module.exports = { Portfolio };
