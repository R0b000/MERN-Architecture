import React, { useState } from 'react';
import { useOutletContext, useSearchParams, Link } from 'react-router-dom';
import {
  BankOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ApartmentOutlined,
  ThunderboltOutlined,
  CloseCircleOutlined,
  SaveOutlined,
  ProjectOutlined,
  DatabaseOutlined,
} from '@ant-design/icons';
import {
  Button,
  Tag,
  Modal,
  Input,
  Popconfirm,
  Timeline,
  Card,
  Tooltip,
} from 'antd';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';

interface OutletContextType {
  portfolioData: PortfolioData;
  refreshData: () => Promise<void>;
}

interface ExperienceType {
  _id?: string;
  company: string;
  period: string;
  role: string;
  bulletPoints: string[];
}

export const DashboardExperience: React.FC = () => {
  const { portfolioData, refreshData } = useOutletContext<OutletContextType>();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [bulletInput, setBulletInput] = useState('');

  const [editingExperience, setEditingExperience] = useState<ExperienceType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNew, setIsNew] = useState(false);

  const handleStartAdd = () => {
    setEditingExperience({
      company: '',
      period: '2024 — PRESENT (8+ Mos)',
      role: 'Full Stack Developer',
      bulletPoints: [],
    });
    setIsNew(true);
    setBulletInput('');
    setIsModalOpen(true);
  };

  const handleStartEdit = (exp: ExperienceType) => {
    setEditingExperience({ ...exp, bulletPoints: [...(exp.bulletPoints || [])] });
    setIsNew(false);
    setBulletInput('');
    setIsModalOpen(true);
  };

  const handleAddBullet = () => {
    if (bulletInput.trim() && editingExperience) {
      setEditingExperience({
        ...editingExperience,
        bulletPoints: [...editingExperience.bulletPoints, bulletInput.trim()],
      });
      setBulletInput('');
    }
  };

  const handleRemoveBullet = (idxToRemove: number) => {
    if (!editingExperience) return;
    setEditingExperience({
      ...editingExperience,
      bulletPoints: editingExperience.bulletPoints.filter((_, i) => i !== idxToRemove),
    });
  };

  const handleDelete = async (expId: string) => {
    setIsSaving(true);
    try {
      const updatedExperience = portfolioData.experience.filter((e) => e._id !== expId);
      const response = await portfolioAPIService.updatePortfolioData({
        experience: updatedExperience,
      });

      if (response.success) {
        showToast('Experience entry deleted successfully', 'success');
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to delete entry', 'error');
      }
    } catch {
      showToast('A network error occurred', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveModal = async () => {
    if (!editingExperience || !editingExperience.company.trim() || !editingExperience.role.trim()) {
      showToast('Please provide Company Name and Role', 'error');
      return;
    }

    setIsSaving(true);
    try {
      let updatedExperience = [...(portfolioData.experience || [])];

      if (isNew) {
        // If adding Uranus Tech or a present position, put it at the beginning
        if (editingExperience.period.toLowerCase().includes('present')) {
          updatedExperience.unshift(editingExperience);
        } else {
          updatedExperience.push(editingExperience);
        }
      } else {
        updatedExperience = updatedExperience.map((e) =>
          e._id === editingExperience._id ? editingExperience : e
        );
      }

      const response = await portfolioAPIService.updatePortfolioData({
        experience: updatedExperience,
      });

      if (response.success) {
        showToast(isNew ? 'New experience added!' : 'Experience updated successfully!', 'success');
        setIsModalOpen(false);
        setEditingExperience(null);
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to save experience', 'error');
      }
    } catch {
      showToast('A network error occurred while saving', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Quick preset to guarantee Uranus Tech is added if missing
  const handleEnsureUranusTech = async () => {
    const hasUranus = portfolioData.experience?.some((e) =>
      e.company.toUpperCase().includes('URANUS')
    );
    if (hasUranus) {
      showToast('Uranus Tech Nepal is already in your experience record!', 'info');
      return;
    }

    setIsSaving(true);
    try {
      const uranusEntry: ExperienceType = {
        company: 'Uranus Tech Nepal',
        period: '2025 — PRESENT',
        role: 'Jr. Full Stack Developer',
        bulletPoints: [
          'Developing high-performance enterprise web solutions and responsive client dashboards with .NET Core, Blazor, React, TypeScript, and Ant Design.',
          'Architecting scalable microservices, secure authentication flows, and real-time socket communications using Node.js, Express, and MongoDB.',
          'Collaborating in agile sprints to optimize frontend rendering, API payloads, and automated CI/CD pipelines.',
        ],
      };

      const updated = [uranusEntry, ...(portfolioData.experience || [])];
      const response = await portfolioAPIService.updatePortfolioData({
        experience: updated,
      });

      if (response.success) {
        showToast('Uranus Tech Nepal milestone added successfully!', 'success');
        await refreshData();
      }
    } catch {
      showToast('Failed to add milestone', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const [isSavingAll, setIsSavingAll] = useState(false);
  const handleSaveAll = async () => {
    setIsSavingAll(true);
    try {
      const response = await portfolioAPIService.updatePortfolioData({
        experience: experienceList,
      });
      if (response.success) {
        await refreshData();
        showToast('All work experience milestones synced successfully!', 'success');
      } else {
        showToast(response.messages?.[0] || 'Failed to save experience', 'error');
      }
    } catch {
      showToast('An error occurred while saving experience', 'error');
    } finally {
      setIsSavingAll(false);
    }
  };

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'timeline';

  const expTabs = [
    { key: 'timeline', label: 'Milestone Timeline', icon: <ClockCircleOutlined /> },
    { key: 'active', label: 'Active Position', icon: <ApartmentOutlined /> },
  ];

  const experienceList = portfolioData.experience || [];

  return (
    <div className="space-y-4 font-['Poppins','Inter',sans-serif]">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#0096C7] transition-colors">Admin</Link>
        <span>/</span>
        <span>Career</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">Experience</span>
      </div>

      {/* Top Header Row: Title on Left, Add Action on Right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0096C7] flex items-center justify-center text-lg border border-sky-100 shrink-0">
            <BankOutlined />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Work Experience</h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100/80 text-[#0077B6]">
                {experienceList.length} Milestones
              </span>
            </div>
            <p className="text-xs text-slate-400">Employment history, career trajectory, and technical accomplishments</p>
          </div>
        </div>

        {/* Right Action Button */}
        <div>
          <Button
            type="primary"
            onClick={handleStartAdd}
            icon={<PlusOutlined />}
            className="rounded-xl text-xs font-semibold shadow-sm h-9 px-4 shrink-0"
            style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
          >
            Add Experience
          </Button>
        </div>
      </div>

      {/* Tabs Row Bottom (Underneath Title and Actions) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-0 pt-1">
        {expTabs.map((tab) => {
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

      {/* Featured Current Role Banner & Projects Grid (Uranus Tech Company) */}
      {activeTab === 'active' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-sky-50 via-cyan-50/50 to-white border border-sky-200/70 p-6 rounded-2xl shadow-xs relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <Tag color="cyan" className="font-bold text-xs uppercase px-2 py-0.5 rounded-full border-0">
                    Current Employer • Active Role
                  </Tag>
                  <Tag color="blue" className="text-xs font-semibold rounded-full border-0">
                    8+ Months Duration
                  </Tag>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Uranus Tech Nepal
                </h3>
                <div className="text-xs font-semibold text-[#0096C7] flex items-center gap-1.5">
                  <span>Full Stack Developer</span>
                  <span>•</span>
                  <span className="font-mono text-slate-600">2024 — PRESENT (8+ Mos)</span>
                </div>
                <p className="text-xs text-slate-600 max-w-3xl leading-relaxed mt-1">
                  Driving full-stack engineering across industrial telemetry, knitwear manufacturing ERPs, microfinance HRMS, and healthcare intake systems using .NET Core, Blazor, Angular, CodeIgniter 4, MSSQL, and MySQL.
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <Tag color="green" className="text-xs font-bold px-3 py-1 rounded-xl">
                  <CheckCircleOutlined /> Ongoing Position
                </Tag>
              </div>
            </div>
          </div>

          {/* 8 Enterprise Projects Delivered */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ProjectOutlined className="text-[#0096C7]" /> Key Projects & Modules Delivered (8 Systems)
                </h4>
                <p className="text-xs text-slate-500">
                  Real-world enterprise systems architected and maintained during this interval at Uranus Tech Nepal.
                </p>
              </div>
              <Tag color="cyan" className="font-bold text-xs border-0 rounded-full">
                8 Production Systems
              </Tag>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'CTS (Cooler Tracking System)',
                  desc: 'Industrial asset tracking and telemetry platform for cold-chain refrigeration units with live sensor reporting and remote equipment monitoring.',
                  stack: ['.NET Core', 'Angular', 'Blazor', 'MSSQL', 'Telemetry'],
                },
                {
                  title: 'DMSLite (Distributed Management System)',
                  desc: 'High-throughput enterprise document governance and records management system with fast indexed searching, access control, and structured data ingestion.',
                  stack: ['.NET Core', 'Blazor', 'MSSQL', 'Document Control'],
                },
                {
                  title: 'UraCare',
                  desc: 'Geriatric healthcare intake platform where elderly clients submit health assessments and medical needs to receive targeted, individualized care programs.',
                  stack: ['.NET Core', 'Blazor', 'Healthcare Intake', 'MSSQL'],
                },
                {
                  title: 'PLM (Product Lifecycle Management)',
                  desc: 'End-to-end knitwear apparel manufacturing ERP managing PO creation, yarn procurement, fabric dyeing, quality checks, through to international export shipping.',
                  stack: ['PHP', 'CodeIgniter 4 (CI4)', 'MySQL', 'Manufacturing ERP'],
                },
                {
                  title: 'NKMIS',
                  desc: 'Production planning and job scheduling system complementing PLM, utilizing bidirectional REST API crosstalk between PHP (CI4) and .NET Core/Blazor architectures.',
                  stack: ['.NET Core', 'Blazor', 'REST API', 'MSSQL', 'API Crosstalk'],
                },
                {
                  title: 'HRM — TADA Module (Laghubitta)',
                  desc: 'Human Resource Management system deployed for microfinance institutions (Laghubitta); engineered the core TADA Module for automated travel & daily allowance expense calculations and approvals.',
                  stack: ['.NET Core', 'Blazor', 'HRMS', 'Laghubitta', 'MSSQL'],
                },
                {
                  title: 'EFlow',
                  desc: 'High-priority production diagnostics and critical bug resolution across shared enterprise services and state management.',
                  stack: ['.NET Core', 'Blazor', 'Bug Fixing', 'MSSQL'],
                },
                {
                  title: 'Database Architecture (MSSQL & MySQL)',
                  desc: 'Engineered complex database layers: Table & Scalar Functions, complex Stored Procedures, Views, and automated SQL Server Agent Jobs in MSSQL, and advanced Stored Procedures in MySQL.',
                  stack: ['MSSQL', 'MySQL', 'Stored Procedures', 'Views & Functions', 'SQL Agent Jobs'],
                },
              ].map((p, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-sky-50 text-[#0096C7] border border-sky-100">
                          #{idx + 1}
                        </span>
                        <h5 className="text-sm font-bold text-slate-900">{p.title}</h5>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100">
                    {p.stack.map((s, sIdx) => (
                      <Tag key={sIdx} color="geekblue" className="text-[10px] font-semibold border-0 rounded-md">
                        {s}
                      </Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Experience List Cards */}
      {activeTab === 'timeline' && (
        <div className="space-y-4">
        {experienceList.map((exp, idx) => {
          const isCurrent = exp.period.toLowerCase().includes('present');
          const isUranus = exp.company.toUpperCase().includes('URANUS');

          return (
            <div
              key={exp._id || idx}
              className={`bg-white border rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow relative ${
                isUranus
                  ? 'border-sky-300 ring-2 ring-sky-100/80'
                  : isCurrent
                  ? 'border-emerald-200'
                  : 'border-slate-200/80'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="text-base font-bold text-slate-900">{exp.company}</h4>
                    {isUranus && (
                      <Tag color="cyan" className="text-[10px] font-bold border-0">
                        <ApartmentOutlined /> URANUS TECH
                      </Tag>
                    )}
                    {isCurrent && (
                      <Tag color="green" className="text-[10px] font-bold border-0">
                        PRESENT
                      </Tag>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#0096C7]">{exp.role}</span>
                    <span>•</span>
                    <span className="font-mono text-slate-400 flex items-center gap-1">
                      <ClockCircleOutlined /> {exp.period}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Tooltip title="Edit Experience">
                    <Button
                      size="small"
                      icon={<EditOutlined />}
                      onClick={() => handleStartEdit(exp)}
                      className="rounded-lg text-xs"
                    >
                      Edit
                    </Button>
                  </Tooltip>

                  <Popconfirm
                    title="Delete Experience Entry"
                    description="Are you sure you want to remove this milestone from your portfolio?"
                    onConfirm={() => exp._id && handleDelete(exp._id)}
                    okText="Yes, delete"
                    cancelText="Cancel"
                    okButtonProps={{ danger: true, size: 'small' }}
                  >
                    <Tooltip title="Delete Entry">
                      <Button
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        className="rounded-lg text-xs"
                      />
                    </Tooltip>
                  </Popconfirm>
                </div>
              </div>

              {/* Bullet Points */}
              <div className="mt-4 space-y-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Key Accomplishments & Responsibilities:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {exp.bulletPoints?.map((bp, bpIdx) => (
                    <li key={bpIdx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[#0096C7] font-bold shrink-0 mt-0.5">▸</span>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Add / Edit Experience Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <BankOutlined className="text-[#0096C7]" />
            <span>{isNew ? 'Add Work Experience Milestone' : 'Edit Work Experience Milestone'}</span>
          </div>
        }
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingExperience(null);
        }}
        onOk={handleSaveModal}
        confirmLoading={isSaving}
        okText={isNew ? 'Create Milestone' : 'Update Milestone'}
        okButtonProps={{
          style: { backgroundColor: '#0096C7', borderColor: '#0096C7' },
          className: 'rounded-xl font-semibold',
        }}
        cancelButtonProps={{ className: 'rounded-xl' }}
        width={640}
        className="rounded-2xl"
      >
        {editingExperience && (
          <div className="space-y-4 py-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Company Name</label>
              <Input
                size="large"
                placeholder="e.g. Uranus Tech Nepal"
                value={editingExperience.company}
                onChange={(e) =>
                  setEditingExperience({ ...editingExperience, company: e.target.value })
                }
                className="rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Job Title / Role</label>
                <Input
                  size="large"
                  placeholder="e.g. Full Stack Developer"
                  value={editingExperience.role}
                  onChange={(e) =>
                    setEditingExperience({ ...editingExperience, role: e.target.value })
                  }
                  className="rounded-xl text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Period / Timeline</label>
                <Input
                  size="large"
                  placeholder="e.g. 2024 — PRESENT (8+ Mos)"
                  value={editingExperience.period}
                  onChange={(e) =>
                    setEditingExperience({ ...editingExperience, period: e.target.value })
                  }
                  className="rounded-xl text-sm"
                />
              </div>
            </div>

            {/* Bullet Points Builder */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                <span>Key Bullet Points ({editingExperience.bulletPoints.length})</span>
                <span className="text-[11px] text-slate-400 font-normal">Add deliverables & impacts</span>
              </label>

              <div className="flex gap-2">
                <Input
                  placeholder="Type an accomplishment and press Add..."
                  value={bulletInput}
                  onChange={(e) => setBulletInput(e.target.value)}
                  onPressEnter={(e) => {
                    e.preventDefault();
                    handleAddBullet();
                  }}
                  className="rounded-xl text-xs"
                />
                <Button
                  onClick={handleAddBullet}
                  icon={<PlusOutlined />}
                  className="rounded-xl text-xs font-semibold shrink-0"
                >
                  Add Point
                </Button>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1 pt-1">
                {editingExperience.bulletPoints.map((bp, bpIdx) => (
                  <div
                    key={bpIdx}
                    className="flex items-start justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700"
                  >
                    <span className="leading-relaxed">
                      <strong className="text-[#0096C7] mr-1.5">•</strong>
                      {bp}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveBullet(bpIdx)}
                      className="text-rose-400 hover:text-rose-600 cursor-pointer shrink-0 p-1"
                    >
                      <CloseCircleOutlined />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default DashboardExperience;
