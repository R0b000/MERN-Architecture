import React, { useState, useMemo } from 'react';
import { useOutletContext, useSearchParams, Link } from 'react-router-dom';
import {
  FolderOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  GithubOutlined,
  GlobalOutlined,
  SearchOutlined,
  TagOutlined,
  PictureOutlined,
  CheckCircleOutlined,
  SyncOutlined,
  CloseCircleOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import {
  Button,
  Tag,
  Modal,
  Input,
  Select,
  Popconfirm,
  Tooltip,
  Radio,
  Empty,
  Breadcrumb,
} from 'antd';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';

const { TextArea } = Input;

interface OutletContextType {
  portfolioData: PortfolioData;
  refreshData: () => Promise<void>;
}

interface ProjectType {
  _id?: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  images?: string[];
  githubUrl: string;
  liveUrl: string;
  progress?: string;
}

export const DashboardProjects: React.FC = () => {
  const { portfolioData, refreshData } = useOutletContext<OutletContextType>();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [editingProject, setEditingProject] = useState<ProjectType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNew, setIsNew] = useState(false);

  const handleStartAdd = () => {
    setEditingProject({
      category: 'production',
      title: '',
      description: '',
      tags: ['React', 'TypeScript', 'Node.js', 'Ant Design'],
      imageUrl: '',
      images: [],
      githubUrl: '',
      liveUrl: '',
      progress: 'Completed',
    });
    setIsNew(true);
    setTagInput('');
    setImageUrlInput('');
    setIsModalOpen(true);
  };

  const handleStartEdit = (project: ProjectType) => {
    const existingImages =
      Array.isArray(project.images) && project.images.length > 0
        ? [...project.images]
        : project.imageUrl
        ? [project.imageUrl]
        : [];
    setEditingProject({
      ...project,
      tags: [...(project.tags || [])],
      images: existingImages,
      imageUrl: existingImages[0] || project.imageUrl || '',
      progress: project.progress || 'Completed',
    });
    setIsNew(false);
    setTagInput('');
    setImageUrlInput('');
    setIsModalOpen(true);
  };

  const updateProjectImages = (nextImages: string[]) => {
    if (!editingProject) return;
    setEditingProject({
      ...editingProject,
      images: nextImages,
      imageUrl: nextImages[0] || '',
    });
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed || !editingProject) return;
    const current = editingProject.images || [];
    if (!current.includes(trimmed)) {
      updateProjectImages([...current, trimmed]);
    }
    setImageUrlInput('');
  };

  const handleUploadFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !editingProject) return;
    setIsUploadingImage(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const res = await portfolioAPIService.uploadProjectImage(file);
        if (res.success && res.data?.url) {
          uploadedUrls.push(res.data.url);
        } else {
          showToast(res.messages?.[0] || `Failed to upload ${file.name}`, 'error');
        }
      }
      if (uploadedUrls.length > 0) {
        const current = editingProject.images || [];
        updateProjectImages([...current, ...uploadedUrls]);
        showToast(`Uploaded ${uploadedUrls.length} image(s)`, 'success');
      }
    } catch {
      showToast('Failed to upload image(s)', 'error');
    } finally {
      setIsUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleMoveImage = (idx: number, direction: -1 | 1) => {
    if (!editingProject?.images) return;
    const target = idx + direction;
    if (target < 0 || target >= editingProject.images.length) return;
    const next = [...editingProject.images];
    [next[idx], next[target]] = [next[target], next[idx]];
    updateProjectImages(next);
  };

  const handleRemoveImage = (idx: number) => {
    if (!editingProject?.images) return;
    updateProjectImages(editingProject.images.filter((_, i) => i !== idx));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && editingProject) {
      if (!editingProject.tags.includes(tagInput.trim())) {
        setEditingProject({
          ...editingProject,
          tags: [...editingProject.tags, tagInput.trim()],
        });
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    if (!editingProject) return;
    setEditingProject({
      ...editingProject,
      tags: editingProject.tags.filter((t) => t !== tagToRemove),
    });
  };

  const handleDelete = async (projectId: string) => {
    setIsSaving(true);
    try {
      const updatedProjects = portfolioData.projects.filter((p) => p._id !== projectId);
      const response = await portfolioAPIService.updatePortfolioData({
        projects: updatedProjects,
      });

      if (response.success) {
        showToast('Project deleted successfully', 'success');
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to delete project', 'error');
      }
    } catch {
      showToast('A network error occurred', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveModal = async () => {
    if (!editingProject || !editingProject.title.trim()) {
      showToast('Please enter a Project Title', 'error');
      return;
    }

    setIsSaving(true);
    try {
      let updatedProjects = [...(portfolioData.projects || [])];

      if (isNew) {
        updatedProjects.unshift(editingProject);
      } else {
        updatedProjects = updatedProjects.map((p) =>
          p._id === editingProject._id ? editingProject : p
        );
      }

      const response = await portfolioAPIService.updatePortfolioData({
        projects: updatedProjects,
      });

      if (response.success) {
        showToast(isNew ? 'New project created!' : 'Project updated successfully!', 'success');
        setIsModalOpen(false);
        setEditingProject(null);
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to save project', 'error');
      }
    } catch {
      showToast('A network error occurred while saving', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Filter projects by search query and category
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'production';

  const projectTabs = [
    { key: 'production', label: 'Production Builds', icon: <GlobalOutlined /> },
    { key: 'academic', label: 'Academic & AI', icon: <GithubOutlined /> },
  ];

  const filteredProjects = useMemo(() => {
    return (portfolioData.projects || []).filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const effectiveCategory = activeTab;
      const matchesCategory =
        effectiveCategory === 'production'
          ? p.category.toLowerCase() === 'production' || p.category.toLowerCase() === 'other'
          : p.category.toLowerCase() === effectiveCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [portfolioData.projects, searchQuery, activeTab]);

  const projectsList = portfolioData.projects || [];

  return (
    <div className="space-y-4 font-['Poppins','Inter',sans-serif]">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#0096C7] transition-colors">Admin</Link>
        <span>/</span>
        <span>Showcase</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">Projects</span>
      </div>

      {/* Top Header Row: Title on Left, Search & Actions on Right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0096C7] flex items-center justify-center text-lg border border-sky-100 shrink-0">
            <FolderOutlined />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Projects Showcase</h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100/80 text-[#0077B6]">
                {filteredProjects.length} of {projectsList.length}
              </span>
            </div>
            <p className="text-xs text-slate-400">Production builds & software repositories</p>
          </div>
        </div>

        {/* Right Controls: Search + Add New Project */}
        <div className="flex items-center gap-2.5">
          <Input
            placeholder="Search projects..."
            prefix={<SearchOutlined className="text-slate-400 mr-1" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            allowClear
            className="rounded-xl text-xs w-48 sm:w-60 h-9"
          />

          <Button
            type="primary"
            onClick={handleStartAdd}
            icon={<PlusOutlined />}
            className="rounded-xl text-xs font-semibold shadow-sm h-9 px-4 shrink-0"
            style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
          >
            Add New Project
          </Button>
        </div>
      </div>

      {/* Tabs Row Bottom (Underneath Title and Actions) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-0 pt-1">
        {projectTabs.map((tab) => {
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

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center">
          <Empty description="No projects match your filter criteria." />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, idx) => {
            const status = project.progress || 'Completed';
            const statusColor =
              status === 'Completed' ? 'green' : status === 'In Progress' ? 'orange' : 'default';
            const projectSlides =
              Array.isArray(project.images) && project.images.length > 0
                ? project.images
                : project.imageUrl
                ? [project.imageUrl]
                : [];
            const coverImage = projectSlides[0] || '';

            return (
              <div
                key={project._id || idx}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image or Banner Fallback */}
                  <div className="h-44 bg-slate-100 relative overflow-hidden border-b border-slate-100">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 space-y-1">
                        <PictureOutlined className="text-3xl text-slate-300" />
                        <span className="text-[10px] uppercase font-bold tracking-wider">No Preview Image</span>
                      </div>
                    )}

                    {/* Category & Status Overlay */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <Tag color="blue" className="text-[10px] font-bold border-0 uppercase m-0 shadow-xs">
                        {project.category}
                      </Tag>
                      {projectSlides.length > 1 && (
                        <Tag color="cyan" className="text-[10px] font-bold border-0 m-0 shadow-xs">
                          {projectSlides.length} slides
                        </Tag>
                      )}
                    </div>

                    <div className="absolute top-3 right-3">
                      <Tag color={statusColor} className="text-[10px] font-bold border-0 m-0 shadow-xs">
                        {status}
                      </Tag>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0096C7] transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {project.tags?.slice(0, 5).map((t, tIdx) => (
                        <Tag
                          key={tIdx}
                          className="text-[10px] font-medium text-slate-600 bg-slate-50 border-slate-200/80 m-0 px-2 py-0.5 rounded-md"
                        >
                          {t}
                        </Tag>
                      ))}
                      {project.tags?.length > 5 && (
                        <span className="text-[10px] text-slate-400 self-center">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <Tooltip title="View Source on GitHub">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-500 hover:text-slate-900 text-sm p-1"
                        >
                          <GithubOutlined />
                        </a>
                      </Tooltip>
                    )}
                    {project.liveUrl && (
                      <Tooltip title="View Live Deployment">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#0096C7] hover:text-[#007ea7] text-sm p-1"
                        >
                          <GlobalOutlined />
                        </a>
                      </Tooltip>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      size="small"
                      icon={<EditOutlined />}
                      onClick={() => handleStartEdit(project)}
                      className="rounded-lg text-xs"
                    >
                      Edit
                    </Button>

                    <Popconfirm
                      title="Delete Project"
                      description="Are you sure you want to delete this project?"
                      onConfirm={() => project._id && handleDelete(project._id)}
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
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Project Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FolderOutlined className="text-[#0096C7]" />
            <span>{isNew ? 'Create New Project Showcase' : 'Edit Project Showcase'}</span>
          </div>
        }
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        onOk={handleSaveModal}
        confirmLoading={isSaving}
        okText={isNew ? 'Publish Project' : 'Save Changes'}
        okButtonProps={{
          style: { backgroundColor: '#0096C7', borderColor: '#0096C7' },
          className: 'rounded-xl font-semibold',
        }}
        cancelButtonProps={{ className: 'rounded-xl' }}
        width={680}
        className="rounded-2xl"
      >
        {editingProject && (
          <div className="space-y-4 py-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Project Title</label>
              <Input
                size="large"
                placeholder="e.g. MERN E-Commerce Architecture"
                value={editingProject.title}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, title: e.target.value })
                }
                className="rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Category</label>
                <Select
                  size="large"
                  value={editingProject.category}
                  onChange={(val) =>
                    setEditingProject({ ...editingProject, category: val })
                  }
                  options={[
                    { value: 'production', label: 'Production Enterprise' },
                    { value: 'academic', label: 'Academic & AI/ML' },
                    { value: 'open-source', label: 'Open Source' },
                    { value: 'other', label: 'Prototype / Other' },
                  ]}
                  className="w-full rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Progress Status</label>
                <Select
                  size="large"
                  value={editingProject.progress || 'Completed'}
                  onChange={(val) =>
                    setEditingProject({ ...editingProject, progress: val })
                  }
                  options={[
                    { value: 'Completed', label: 'Completed' },
                    { value: 'In Progress', label: 'In Progress' },
                    { value: 'Planning', label: 'Planning' },
                  ]}
                  className="w-full rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Description</label>
              <TextArea
                rows={3}
                placeholder="Brief summary of architecture, features, and business value..."
                value={editingProject.description}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, description: e.target.value })
                }
                className="rounded-xl text-xs"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Project Banner Images ({editingProject.images?.length || 0})
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0096C7] hover:text-[#007ea7] cursor-pointer">
                  <PlusOutlined />
                  <span>{isUploadingImage ? 'Uploading...' : 'Upload Images'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={isUploadingImage}
                    onChange={handleUploadFiles}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Paste image URL (https://... or /images/...) and press Add"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  onPressEnter={(e) => {
                    e.preventDefault();
                    handleAddImageUrl();
                  }}
                  className="rounded-xl text-xs"
                />
                <Button
                  onClick={handleAddImageUrl}
                  icon={<PlusOutlined />}
                  className="rounded-xl text-xs font-semibold shrink-0"
                >
                  Add URL
                </Button>
              </div>

              {editingProject.images && editingProject.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 max-h-48 overflow-y-auto">
                  {editingProject.images.map((imgSrc, imgIdx) => (
                    <div
                      key={`${imgSrc}-${imgIdx}`}
                      className="relative border border-slate-200 rounded-xl overflow-hidden bg-slate-50"
                    >
                      <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                        <img
                          src={imgSrc}
                          alt={`Slide ${imgIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="px-2 py-1 flex items-center justify-between bg-white border-t border-slate-100 text-[10px] text-slate-600">
                        <span className="font-semibold">
                          {imgIdx === 0 ? '#1 Cover' : `#${imgIdx + 1}`}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImage(imgIdx, -1)}
                            disabled={imgIdx === 0}
                            className="px-1 hover:text-[#0096C7] disabled:opacity-30"
                            title="Move left"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImage(imgIdx, 1)}
                            disabled={imgIdx === editingProject.images!.length - 1}
                            className="px-1 hover:text-[#0096C7] disabled:opacity-30"
                            title="Move right"
                          >
                            →
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(imgIdx)}
                            className="px-1 text-rose-500 hover:text-rose-700 font-bold"
                            title="Remove image"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">GitHub Repository URL</label>
                <Input
                  prefix={<GithubOutlined className="text-slate-400 mr-1" />}
                  placeholder="https://github.com/..."
                  value={editingProject.githubUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, githubUrl: e.target.value })
                  }
                  className="rounded-xl text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Live Production URL</label>
                <Input
                  prefix={<GlobalOutlined className="text-slate-400 mr-1" />}
                  placeholder="https://example.com"
                  value={editingProject.liveUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, liveUrl: e.target.value })
                  }
                  className="rounded-xl text-xs"
                />
              </div>
            </div>

            {/* Tags Manager */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                <span>Tech Stack Tags ({editingProject.tags?.length || 0})</span>
                <span className="text-[11px] text-slate-400 font-normal">e.g. React, Node.js, Ant Design</span>
              </label>

              <div className="flex gap-2">
                <Input
                  placeholder="Type technology name and press Add..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onPressEnter={(e) => {
                    e.preventDefault();
                    handleAddTag();
                  }}
                  className="rounded-xl text-xs"
                />
                <Button
                  onClick={handleAddTag}
                  icon={<PlusOutlined />}
                  className="rounded-xl text-xs font-semibold shrink-0"
                >
                  Add Tag
                </Button>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {editingProject.tags?.map((t, tIdx) => (
                  <Tag
                    key={tIdx}
                    closable
                    onClose={() => handleRemoveTag(t)}
                    className="text-xs px-2.5 py-1 rounded-lg border-slate-200 bg-slate-50 text-slate-700"
                  >
                    {t}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default DashboardProjects;
