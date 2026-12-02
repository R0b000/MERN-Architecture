import React, { useState } from 'react';
import { useOutletContext, useSearchParams, Link } from 'react-router-dom';
import {
  ThunderboltOutlined,
  ToolOutlined,
  PlusOutlined,
  DeleteOutlined,
  SaveOutlined,
  CheckCircleOutlined,
  CodeOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import {
  Button,
  Tag,
  Input,
  Progress,
  Slider,
  Popconfirm,
  Select,
} from 'antd';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';
import { TECH_ICONS, resolveTechIcon } from '../../config/techIcons';

interface OutletContextType {
  portfolioData: PortfolioData;
  refreshData: () => Promise<void>;
}

interface SkillType {
  _id?: string;
  name: string;
  level: string;
  icon?: string;
}

const ICON_SELECT_OPTIONS = [
  {
    value: '',
    label: (
      <span className="inline-flex items-center gap-2 text-xs text-slate-500">
        <span>Auto-match by name</span>
      </span>
    ),
    searchText: 'auto match none',
  },
  ...TECH_ICONS.map((ic) => ({
    value: ic.path,
    label: (
      <span className="inline-flex items-center gap-2 text-xs">
        <img src={ic.path} alt={ic.label} className="w-4 h-4 object-contain bg-slate-900 rounded p-0.5 shrink-0" />
        <span>{ic.label}</span>
      </span>
    ),
    searchText: `${ic.key} ${ic.label}`,
  })),
];

export const DashboardSkills: React.FC = () => {
  const { portfolioData, refreshData } = useOutletContext<OutletContextType>();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const [skills, setSkills] = useState<SkillType[]>([...portfolioData.skills]);
  const [tools, setTools] = useState<string[]>([...portfolioData.tools]);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(85);
  const [newSkillIcon, setNewSkillIcon] = useState<string>('');
  const [newTool, setNewTool] = useState('');

  const handleAddSkill = () => {
    if (newSkillName.trim()) {
      const chosenIcon = newSkillIcon || resolveTechIcon(newSkillName.trim()) || '';
      setSkills((prev) => [
        ...prev,
        { name: newSkillName.trim(), level: `${newSkillLevel}%`, icon: chosenIcon },
      ]);
      setNewSkillName('');
      setNewSkillLevel(85);
      setNewSkillIcon('');
      showToast(`Added "${newSkillName.trim()}" (remember to save changes)`, 'info');
    }
  };

  const handleRemoveSkill = (idx: number) => {
    const removed = skills[idx];
    setSkills((prev) => prev.filter((_, i) => i !== idx));
    showToast(`Removed "${removed.name}"`, 'info');
  };

  const handleLevelChange = (idx: number, val: number) => {
    setSkills((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, level: `${val}%` } : s))
    );
  };

  const handleIconChange = (idx: number, iconPath: string) => {
    setSkills((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, icon: iconPath } : s))
    );
  };

  const handleAddTool = () => {
    if (newTool.trim() && !tools.includes(newTool.trim())) {
      setTools((prev) => [...prev, newTool.trim()]);
      showToast(`Added tool "${newTool.trim()}"`, 'info');
      setNewTool('');
    }
  };

  const handleRemoveTool = (tool: string) => {
    setTools((prev) => prev.filter((t) => t !== tool));
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    try {
      const response = await portfolioAPIService.updatePortfolioData({
        skills,
        tools,
      });

      if (response.success) {
        showToast('Skills and tools successfully persisted to database!', 'success');
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to save changes', 'error');
      }
    } catch {
      showToast('A network error occurred', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'proficiency';

  const skillTabs = [
    { key: 'proficiency', label: 'Proficiency Index', icon: <CodeOutlined /> },
    { key: 'tools', label: 'Ecosystem Tools', icon: <ToolOutlined /> },
  ];

  return (
    <div className="space-y-4 font-['Poppins','Inter',sans-serif]">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#0096C7] transition-colors">Admin</Link>
        <span>/</span>
        <span>Engineering</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">Skills & Tooling</span>
      </div>

      {/* Top Header Row: Title on Left, Save Action on Right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0096C7] flex items-center justify-center text-lg border border-sky-100 shrink-0">
            <ThunderboltOutlined />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Technical Skills & Tooling</h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100/80 text-[#0077B6]">
                {skills.length} Core • {tools.length} Tools
              </span>
            </div>
            <p className="text-xs text-slate-400">Proficiency index ratings & ecosystem stacks</p>
          </div>
        </div>

        {/* Right Save Action Button */}
        <div>
          <Button
            type="primary"
            onClick={handleSaveAll}
            loading={isSaving}
            icon={<SaveOutlined />}
            className="rounded-xl text-xs font-semibold shadow-sm h-9 px-4 shrink-0"
            style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
          >
            Save Skills & Tools
          </Button>
        </div>
      </div>

      {/* Tabs Row Bottom (Underneath Title and Actions) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-0 pt-1">
        {skillTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSearchParams({ tab: tab.key })}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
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

      <div className="max-w-3xl space-y-6">
        {/* Left: Core Technical Skills (Ant Design Progress Bars) */}
        {activeTab === 'proficiency' && (
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <CodeOutlined className="text-[#0096C7]" /> Proficiency Index ({skills.length})
            </h3>
            <span className="text-[11px] text-slate-400">Drag sliders to adjust percentage</span>
          </div>

          {/* Quick Add Skill Form */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
            <div className="text-xs font-bold text-slate-700">Add New Technology</div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                placeholder="Skill name (e.g. Docker / CI/CD / SSMS)"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="rounded-xl text-xs flex-1"
              />
              <Select
                showSearch
                placeholder="Select icon"
                value={newSkillIcon}
                onChange={(val) => setNewSkillIcon(val)}
                options={ICON_SELECT_OPTIONS}
                filterOption={(input, option) =>
                  (option?.searchText ?? '').toLowerCase().includes(input.toLowerCase())
                }
                className="sm:w-48 text-xs"
              />
              <Button
                type="primary"
                onClick={handleAddSkill}
                icon={<PlusOutlined />}
                className="rounded-xl text-xs font-semibold shrink-0"
                style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
              >
                Add ({newSkillLevel}%)
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-slate-500 font-medium">Rating:</span>
              <Slider
                min={30}
                max={100}
                value={newSkillLevel}
                onChange={(val) => setNewSkillLevel(val)}
                className="flex-1 m-0"
              />
              <span className="text-xs font-mono font-bold text-[#0096C7] w-10 text-right">
                {newSkillLevel}%
              </span>
            </div>
          </div>

          {/* Skills List with Live Slider */}
          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {skills.map((skill, idx) => {
              const numVal = parseInt(skill.level.replace('%', '')) || 80;
              const resolvedIcon = resolveTechIcon(skill.name, skill.icon);

              return (
                <div key={idx} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 inline-flex items-center gap-2">
                      {resolvedIcon && (
                        <img
                          src={resolvedIcon}
                          alt={skill.name}
                          className="w-4 h-4 object-contain bg-slate-900 rounded p-0.5 shrink-0"
                        />
                      )}
                      <span>{skill.name}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#0096C7]">{skill.level}</span>
                      <Popconfirm
                        title="Remove Skill"
                        description={`Remove "${skill.name}"?`}
                        onConfirm={() => handleRemoveSkill(idx)}
                        okText="Remove"
                        cancelText="Cancel"
                        okButtonProps={{ danger: true, size: 'small' }}
                      >
                        <Button
                          type="text"
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          className="h-6 w-6 p-0 text-slate-400 hover:text-rose-500"
                        />
                      </Popconfirm>
                    </div>
                  </div>

                  <Progress
                    percent={numVal}
                    strokeColor={{ '0%': '#0096C7', '100%': '#0284c7' }}
                    showInfo={false}
                    size="small"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-[10px] text-slate-400">Adjust:</span>
                      <Slider
                        min={40}
                        max={100}
                        value={numVal}
                        onChange={(val) => handleLevelChange(idx, val)}
                        className="flex-1 m-0"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">Icons:</span>
                      <Select
                        showSearch
                        size="small"
                        value={skill.icon || ''}
                        onChange={(val) => handleIconChange(idx, val)}
                        options={ICON_SELECT_OPTIONS}
                        filterOption={(input, option) =>
                          (option?.searchText ?? '').toLowerCase().includes(input.toLowerCase())
                        }
                        className="w-44 text-xs"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        )}

        {/* Right: Tooling, Libraries, and Ecosystem Badges */}
        {activeTab === 'tools' && (
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <ToolOutlined className="text-[#0096C7]" /> Ecosystem Tools & Libraries ({tools.length})
              </h3>
              <Tag color="cyan" className="text-[11px] font-semibold border-0">
                Pill Cloud
              </Tag>
            </div>

            {/* Quick Add Tool Input */}
            <div className="flex gap-2">
              <Input
                placeholder="Add tool or library (e.g. Ant Design, Docker, Socket.IO)..."
                value={newTool}
                onChange={(e) => setNewTool(e.target.value)}
                onPressEnter={(e) => {
                  e.preventDefault();
                  handleAddTool();
                }}
                className="rounded-xl text-xs"
              />
              <Button
                onClick={handleAddTool}
                icon={<PlusOutlined />}
                className="rounded-xl text-xs font-semibold shrink-0"
              >
                Add
              </Button>
            </div>

            {/* Tag Cloud */}
            <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-100 flex flex-wrap gap-2 max-h-[380px] overflow-y-auto">
              {tools.map((t, idx) => (
                <Tag
                  key={idx}
                  closable
                  onClose={() => handleRemoveTool(t)}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg border-slate-200 bg-white text-slate-700 shadow-2xs hover:border-[#0096C7] transition-colors"
                >
                  {t}
                </Tag>
              ))}
            </div>

            {/* Current Stack Highlights */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-sky-50/60 to-cyan-50/40 border border-sky-100 space-y-1.5">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <CheckCircleOutlined className="text-emerald-500" /> Production Core Stack
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Featured actively across portfolio projects: React 18, TypeScript 5, Ant Design, Node.js, Express, MongoDB Atlas, Recharts telemetry, and JWT secure auth.
              </p>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Persistent Floating Save Action */}
      <div className="fixed bottom-6 right-8 z-50">
        <Button
          type="primary"
          size="large"
          onClick={handleSaveAll}
          loading={isSaving}
          icon={<SaveOutlined className="text-base" />}
          className="h-12 px-6 rounded-2xl font-bold text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border-2 border-white/60"
          style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
        >
          <span>Save All Changes</span>
        </Button>
      </div>
    </div>
  );
};

export default DashboardSkills;
