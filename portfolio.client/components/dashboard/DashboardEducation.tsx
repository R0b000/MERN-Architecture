import React, { useState } from 'react';
import { useOutletContext, useSearchParams, Link } from 'react-router-dom';
import {
  ReadOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SafetyCertificateOutlined,
  BookOutlined,
  ClockCircleOutlined,
  SaveOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { Button, Tag, Modal, Input, Popconfirm, Select, Tooltip } from 'antd';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';

interface OutletContextType {
  portfolioData: PortfolioData;
  refreshData: () => Promise<void>;
}

interface EducationType {
  _id?: string;
  icon: string;
  year: string;
  title: string;
  institution: string;
}

export const DashboardEducation: React.FC = () => {
  const { portfolioData, refreshData } = useOutletContext<OutletContextType>();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const [editingEducation, setEditingEducation] = useState<EducationType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNew, setIsNew] = useState(false);

  const handleStartAdd = () => {
    setEditingEducation({
      icon: '🎓',
      year: '2025',
      title: '',
      institution: '',
    });
    setIsNew(true);
    setIsModalOpen(true);
  };

  const handleStartEdit = (edu: EducationType) => {
    setEditingEducation({ ...edu });
    setIsNew(false);
    setIsModalOpen(true);
  };

  const handleDelete = async (eduId: string) => {
    setIsSaving(true);
    try {
      const updatedEducation = portfolioData.education.filter((e) => e._id !== eduId);
      const response = await portfolioAPIService.updatePortfolioData({
        education: updatedEducation,
      });

      if (response.success) {
        showToast('Education credential deleted successfully', 'success');
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to delete credential', 'error');
      }
    } catch {
      showToast('A network error occurred', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveModal = async () => {
    if (!editingEducation || !editingEducation.title.trim() || !editingEducation.institution.trim()) {
      showToast('Please provide Degree / Certificate Title and Institution', 'error');
      return;
    }

    setIsSaving(true);
    try {
      let updatedEducation = [...(portfolioData.education || [])];

      if (isNew) {
        updatedEducation.push(editingEducation);
      } else {
        updatedEducation = updatedEducation.map((e) =>
          e._id === editingEducation._id ? editingEducation : e
        );
      }

      const response = await portfolioAPIService.updatePortfolioData({
        education: updatedEducation,
      });

      if (response.success) {
        showToast(isNew ? 'New credential added!' : 'Credential updated successfully!', 'success');
        setIsModalOpen(false);
        setEditingEducation(null);
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to save credential', 'error');
      }
    } catch {
      showToast('A network error occurred while saving', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const [isSavingAll, setIsSavingAll] = useState(false);
  const eduList = portfolioData.education || [];

  const handleSaveAll = async () => {
    setIsSavingAll(true);
    try {
      const response = await portfolioAPIService.updatePortfolioData({
        education: eduList,
      });
      if (response.success) {
        await refreshData();
        showToast('All academic & certification credentials synced successfully!', 'success');
      } else {
        showToast(response.messages?.[0] || 'Failed to save credentials', 'error');
      }
    } catch {
      showToast('A network error occurred while saving', 'error');
    } finally {
      setIsSavingAll(false);
    }
  };

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'degrees';

  const eduTabs = [
    {
      key: 'degrees',
      label: 'Academic Degrees',
      count: eduList.filter((e) =>
        /degree|bachelor|master|engineering|college|school|diploma/i.test(e.title + ' ' + e.institution) || e.icon === '🎓' || e.icon === '🏛️'
      ).length,
    },
    {
      key: 'certs',
      label: 'Certifications',
      count: eduList.filter(
        (e) =>
          /cert|license|aws|meta|google|cisco|coursera|badge|training/i.test(e.title + ' ' + e.institution) ||
          e.icon === '📜' ||
          e.icon === '🏅'
      ).length,
    },
  ];

  const filteredEduList = eduList.filter((edu) => {
    if (activeTab === 'degrees') {
      return (
        /degree|bachelor|master|engineering|college|school|diploma/i.test(edu.title + ' ' + edu.institution) ||
        edu.icon === '🎓' ||
        edu.icon === '🏛️'
      );
    }
    if (activeTab === 'certs') {
      return (
        /cert|license|aws|meta|google|cisco|coursera|badge|training/i.test(edu.title + ' ' + edu.institution) ||
        edu.icon === '📜' ||
        edu.icon === '🏅'
      );
    }
    return true;
  });

  return (
    <div className="space-y-4 font-['Poppins','Inter',sans-serif]">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#0096C7] transition-colors">Admin</Link>
        <span>/</span>
        <span>Qualifications</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">Education & Degrees</span>
      </div>

      {/* Top Header Row: Title on Left, Add Action on Right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0096C7] flex items-center justify-center text-lg border border-sky-100 shrink-0">
            <ReadOutlined />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Education & Qualifications</h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100/80 text-[#0077B6]">
                {eduList.length} Credentials
              </span>
            </div>
            <p className="text-xs text-slate-400">Academic degrees, qualifications, and engineering certifications</p>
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
            Add Credential
          </Button>
        </div>
      </div>

      {/* Tabs Row Bottom (Underneath Title and Actions) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-0 pt-1">
        {eduTabs.map((tab) => {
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
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive ? 'bg-sky-100 text-[#0077B6]' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Credentials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEduList.map((edu, idx) => (
          <div
            key={edu._id || idx}
            className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-2xl flex items-center justify-center shrink-0 border border-sky-100">
                {edu.icon || '🎓'}
              </div>

              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 truncate">{edu.title}</h4>
                  <Tag color="blue" className="text-[10px] font-mono font-bold border-0 m-0">
                    {edu.year}
                  </Tag>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2">{edu.institution}</p>
                <div className="text-[11px] text-[#0096C7] font-semibold flex items-center gap-1 pt-1">
                  <SafetyCertificateOutlined /> Verified Credential
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                size="small"
                icon={<EditOutlined />}
                onClick={() => handleStartEdit(edu)}
                className="rounded-lg text-xs"
              />
              <Popconfirm
                title="Delete Credential"
                description="Are you sure you want to delete this educational entry?"
                onConfirm={() => edu._id && handleDelete(edu._id)}
                okText="Delete"
                cancelText="Cancel"
                okButtonProps={{ danger: true, size: 'small' }}
              >
                <Button
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  className="rounded-lg text-xs"
                />
              </Popconfirm>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <ReadOutlined className="text-[#0096C7]" />
            <span>{isNew ? 'Add Education Credential' : 'Edit Education Credential'}</span>
          </div>
        }
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingEducation(null);
        }}
        onOk={handleSaveModal}
        confirmLoading={isSaving}
        okText={isNew ? 'Create Credential' : 'Save Changes'}
        okButtonProps={{
          style: { backgroundColor: '#0096C7', borderColor: '#0096C7' },
          className: 'rounded-xl font-semibold',
        }}
        cancelButtonProps={{ className: 'rounded-xl' }}
        width={560}
        className="rounded-2xl"
      >
        {editingEducation && (
          <div className="space-y-4 py-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Icon Emoji</label>
                <Select
                  size="large"
                  value={editingEducation.icon}
                  onChange={(val) =>
                    setEditingEducation({ ...editingEducation, icon: val })
                  }
                  options={[
                    { value: '🎓', label: '🎓 Degree' },
                    { value: '📜', label: '📜 Certification' },
                    { value: '🏛️', label: '🏛️ University' },
                    { value: '💻', label: '💻 Tech Bootcamp' },
                  ]}
                  className="w-full rounded-xl"
                />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700">Year / Period</label>
                <Input
                  size="large"
                  placeholder="e.g. 2025 or 2021 — 2025"
                  value={editingEducation.year}
                  onChange={(e) =>
                    setEditingEducation({ ...editingEducation, year: e.target.value })
                  }
                  className="rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Credential / Degree Title</label>
              <Input
                size="large"
                placeholder="e.g. Computer Engineering or MERN Stack Certification"
                value={editingEducation.title}
                onChange={(e) =>
                  setEditingEducation({ ...editingEducation, title: e.target.value })
                }
                className="rounded-xl text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Institution & Location</label>
              <Input
                size="large"
                placeholder="e.g. Kantipur Engineering College, Dhapakhel, Lalitpur"
                value={editingEducation.institution}
                onChange={(e) =>
                  setEditingEducation({ ...editingEducation, institution: e.target.value })
                }
                className="rounded-xl text-sm"
              />
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default DashboardEducation;
