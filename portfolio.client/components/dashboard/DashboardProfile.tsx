import React, { useState } from 'react';
import { useOutletContext, useSearchParams, Link } from 'react-router-dom';
import {
  UserOutlined,
  SaveOutlined,
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  CheckCircleOutlined,
  PlusOutlined,
  DeleteOutlined,
  ApartmentOutlined,
  IdcardOutlined,
  LineChartOutlined,
  GithubOutlined,
  LinkedinOutlined,
} from '@ant-design/icons';
import {
  Button,
  Tag,
  Input,
  Switch,
  Tooltip,
} from 'antd';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';

const { TextArea } = Input;

interface OutletContextType {
  portfolioData: PortfolioData;
  refreshData: () => Promise<void>;
}

export const DashboardProfile: React.FC = () => {
  const { portfolioData, refreshData } = useOutletContext<OutletContextType>();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    aboutMe: {
      ...portfolioData.aboutMe,
      stats: {
        yearsExperience: portfolioData.aboutMe?.stats?.yearsExperience || '2.5+',
        projectsShipped: portfolioData.aboutMe?.stats?.projectsShipped || '8+',
        techStacks: portfolioData.aboutMe?.stats?.techStacks || '12+',
        curiosity: portfolioData.aboutMe?.stats?.curiosity || '∞',
      },
      typewriterPhrases: portfolioData.aboutMe?.typewriterPhrases || [
        'Full Stack Developer at Uranus Tech Nepal.',
        'I build scalable MERN architecture systems.',
        'I craft clean, performant Ant Design user experiences.',
        "Let's build something amazing together.",
      ],
    },
    contact: {
      name: portfolioData.contact?.name || 'Bijaya Kingring',
      role: portfolioData.contact?.role || 'Full Stack Developer',
      phone: portfolioData.contact?.phone || '+977 9841328533',
      email: portfolioData.contact?.email || '3ijayakingmagar@gmail.com',
      location: portfolioData.contact?.location || 'Kalanki, Kathmandu',
      githubUrl: portfolioData.contact?.githubUrl || 'https://github.com/R0b000',
      linkedinUrl: portfolioData.contact?.linkedinUrl || '',
      available: portfolioData.contact?.available ?? true,
    },
  });

  const [newPhrase, setNewPhrase] = useState('');

  const handleStatChange = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      aboutMe: {
        ...prev.aboutMe,
        stats: {
          ...prev.aboutMe.stats,
          [key]: value,
        },
      },
    }));
  };

  const handleAboutMeChange = (key: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      aboutMe: {
        ...prev.aboutMe,
        [key]: value,
      },
    }));
  };

  const handleContactChange = (key: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [key]: value,
      },
    }));
  };

  const handleAddPhrase = () => {
    if (newPhrase.trim()) {
      handleAboutMeChange('typewriterPhrases', [
        ...formData.aboutMe.typewriterPhrases,
        newPhrase.trim(),
      ]);
      setNewPhrase('');
    }
  };

  const handleRemovePhrase = (idx: number) => {
    const updated = formData.aboutMe.typewriterPhrases.filter((_, i) => i !== idx);
    handleAboutMeChange('typewriterPhrases', updated);
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    try {
      const response = await portfolioAPIService.updatePortfolioData({
        aboutMe: formData.aboutMe,
        contact: formData.contact,
      });

      if (response.success) {
        showToast('Profile credentials saved successfully!', 'success');
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to update profile', 'error');
      }
    } catch {
      showToast('A network error occurred while updating profile', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'identity';

  const profileTabs = [
    { key: 'identity', label: 'Professional Identity', icon: <IdcardOutlined /> },
    { key: 'stats', label: 'Milestones & Stats', icon: <LineChartOutlined /> },
    { key: 'typewriter', label: 'Hero Typewriter Phrases', icon: <ApartmentOutlined /> },
    { key: 'contact', label: 'Contact Coordinates', icon: <EnvironmentOutlined /> },
  ];

  const renderIdentityCard = () => (
    <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-5 max-w-4xl">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <IdcardOutlined className="text-[#0096C7]" /> Professional Identity
          </h3>
          <p className="text-[11px] text-slate-400">Headline roles, education details, and introductory statement</p>
        </div>
        <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2.5">
          <span className="text-xs font-bold text-slate-800">Available for Opportunities</span>
          <Switch
            checked={formData.contact.available}
            onChange={(checked) => handleContactChange('available', checked)}
            className="bg-slate-300"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Primary Engineering Role</label>
          <Input
            size="large"
            value={formData.aboutMe.role}
            onChange={(e) => handleAboutMeChange('role', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Degree Discipline</label>
          <Input
            size="large"
            value={formData.aboutMe.education}
            onChange={(e) => handleAboutMeChange('education', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Engineering College / Alma Mater</label>
          <Input
            size="large"
            value={formData.aboutMe.college}
            onChange={(e) => handleAboutMeChange('college', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Graduation Year</label>
          <Input
            size="large"
            value={formData.aboutMe.gradYear}
            onChange={(e) => handleAboutMeChange('gradYear', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>
      </div>

      <div className="space-y-1 pt-2">
        <label className="text-xs font-semibold text-slate-700">About Me Introductory Narrative</label>
        <TextArea
          rows={5}
          value={formData.aboutMe.intro}
          onChange={(e) => handleAboutMeChange('intro', e.target.value)}
          className="rounded-xl text-sm leading-relaxed"
        />
      </div>
    </div>
  );

  const renderStatsCard = () => (
    <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-4 max-w-2xl">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <LineChartOutlined className="text-[#0096C7]" /> Milestones & Stats
        </h3>
        <p className="text-[11px] text-slate-400">Counters highlighted in the About section</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Years Experience</label>
          <Input
            size="large"
            value={formData.aboutMe.stats.yearsExperience}
            onChange={(e) => handleStatChange('yearsExperience', e.target.value)}
            className="rounded-xl text-sm"
            placeholder="e.g. 2.5+"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Projects Shipped</label>
          <Input
            size="large"
            value={formData.aboutMe.stats.projectsShipped}
            onChange={(e) => handleStatChange('projectsShipped', e.target.value)}
            className="rounded-xl text-sm"
            placeholder="e.g. 8+"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Tech Stacks Mastered</label>
          <Input
            size="large"
            value={formData.aboutMe.stats.techStacks}
            onChange={(e) => handleStatChange('techStacks', e.target.value)}
            className="rounded-xl text-sm"
            placeholder="e.g. 12+"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Curiosity / Passion</label>
          <Input
            size="large"
            value={formData.aboutMe.stats.curiosity}
            onChange={(e) => handleStatChange('curiosity', e.target.value)}
            className="rounded-xl text-sm"
            placeholder="e.g. ∞"
          />
        </div>
      </div>
    </div>
  );

  const renderTypewriterCard = () => (
    <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-4 max-w-3xl">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ApartmentOutlined className="text-[#0096C7]" /> Hero Typewriter Phrases ({formData.aboutMe.typewriterPhrases.length})
          </h3>
          <p className="text-[11px] text-slate-400">Dynamic animated slogans cycling on the homepage hero banner</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="Add a phrase (e.g. Full Stack Developer at Uranus Tech)..."
          value={newPhrase}
          onChange={(e) => setNewPhrase(e.target.value)}
          onPressEnter={(e) => {
            e.preventDefault();
            handleAddPhrase();
          }}
          className="rounded-xl text-xs"
        />
        <Button
          onClick={handleAddPhrase}
          icon={<PlusOutlined />}
          className="rounded-xl text-xs font-semibold shrink-0"
        >
          Add Phrase
        </Button>
      </div>

      <div className="space-y-2">
        {formData.aboutMe.typewriterPhrases.map((phrase, pIdx) => (
          <div
            key={pIdx}
            className="flex items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl"
          >
            <span className="text-xs text-slate-700 font-mono flex-1">
              <strong className="text-[#0096C7] mr-2">&gt;</strong>
              {phrase}
            </span>
            <Button
              type="text"
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleRemovePhrase(pIdx)}
              className="h-6 w-6 p-0 text-slate-400 hover:text-rose-500"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderContactCard = () => (
    <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-4 max-w-2xl">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <EnvironmentOutlined className="text-[#0096C7]" /> Contact Coordinates
          </h3>
          <p className="text-[11px] text-slate-400">Direct reachable contact info</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Full Name</label>
          <Input
            size="large"
            prefix={<UserOutlined className="text-slate-400 mr-1" />}
            value={formData.contact.name}
            onChange={(e) => handleContactChange('name', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Email Address</label>
          <Input
            size="large"
            prefix={<MailOutlined className="text-slate-400 mr-1" />}
            value={formData.contact.email}
            onChange={(e) => handleContactChange('email', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Phone Number</label>
          <Input
            size="large"
            prefix={<PhoneOutlined className="text-slate-400 mr-1" />}
            value={formData.contact.phone}
            onChange={(e) => handleContactChange('phone', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">Location</label>
          <Input
            size="large"
            prefix={<EnvironmentOutlined className="text-slate-400 mr-1" />}
            value={formData.contact.location}
            onChange={(e) => handleContactChange('location', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">GitHub URL</label>
          <Input
            size="large"
            prefix={<GithubOutlined className="text-slate-400 mr-1" />}
            placeholder="https://github.com/R0b000"
            value={formData.contact.githubUrl}
            onChange={(e) => handleContactChange('githubUrl', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">LinkedIn URL</label>
          <Input
            size="large"
            prefix={<LinkedinOutlined className="text-slate-400 mr-1" />}
            placeholder="https://www.linkedin.com/in/your-handle"
            value={formData.contact.linkedinUrl}
            onChange={(e) => handleContactChange('linkedinUrl', e.target.value)}
            className="rounded-xl text-sm"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 font-['Poppins','Inter',sans-serif]">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#0096C7] transition-colors">Admin</Link>
        <span>/</span>
        <span>Profile</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">Bio & Identity</span>
      </div>

      {/* Top Header Row: Title on Left, Save Action on Right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0096C7] flex items-center justify-center text-lg border border-sky-100 shrink-0">
            <UserOutlined />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Developer Profile & Bio</h1>
            <p className="text-xs text-slate-400">Personal bio statements, typewriter phrases, metrics, and contact info</p>
          </div>
        </div>

        {/* Right Save Action Button */}
        <div>
          <Button
            type="primary"
            onClick={handleSubmit}
            loading={isSaving}
            icon={<SaveOutlined />}
            className="rounded-xl text-xs font-semibold shadow-sm h-9 px-4 shrink-0"
            style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
          >
            Save Profile Details
          </Button>
        </div>
      </div>

      {/* Tabs Row Bottom (Underneath Title and Actions) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-0 pt-1 overflow-x-auto">
        {profileTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSearchParams({ tab: tab.key })}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-[#0096C7] text-[#0096C7] font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Focused Submenu Content Views */}
      <div className="pt-1">
        {activeTab === 'identity' && renderIdentityCard()}
        {activeTab === 'stats' && renderStatsCard()}
        {activeTab === 'typewriter' && renderTypewriterCard()}
        {activeTab === 'contact' && renderContactCard()}
      </div>

      {/* Persistent Floating Save Action */}
      <div className="fixed bottom-6 right-8 z-50">
        <Button
          type="primary"
          size="large"
          onClick={handleSubmit}
          loading={isSaving}
          icon={<SaveOutlined className="text-base" />}
          className="h-12 px-6 rounded-2xl font-bold text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border-2 border-white/60"
          style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
        >
          <span>Save Profile Details</span>
        </Button>
      </div>
    </div>
  );
};

export default DashboardProfile;
