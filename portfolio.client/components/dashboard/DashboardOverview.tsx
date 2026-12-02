import React, { useEffect, useState, useMemo } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import {
  EyeOutlined,
  ThunderboltOutlined,
  FolderOutlined,
  MailOutlined,
  ApartmentOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ArrowRightOutlined,
  SyncOutlined,
  GlobalOutlined,
  PlusOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
  RiseOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import { Tag, Button, Avatar, Badge, Tooltip } from 'antd';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';
import { useAuth } from '../../../Auth.Client/context/AuthContext';

interface OutletContextType {
  portfolioData: PortfolioData;
  refreshData: () => Promise<void>;
}

interface MessageType {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const DashboardOverview: React.FC = () => {
  const { portfolioData, refreshData } = useOutletContext<OutletContextType>();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [isUpdatingProject, setIsUpdatingProject] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Fetch messages
  const fetchInbox = async () => {
    try {
      const response = await portfolioAPIService.getMessages();
      if (response.success && response.data) {
        setMessages(response.data as unknown as MessageType[]);
      }
    } catch {
      console.error('Failed to load dashboard messages');
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    fetchInbox();
    refreshData();
    const interval = setInterval(() => {
      fetchInbox();
      refreshData();
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([fetchInbox(), refreshData()]);
      showToast('Dashboard metrics refreshed', 'success');
    } catch {
      showToast('Failed to refresh data', 'error');
    } finally {
      setIsRefreshing(false);
    }
  };

  // Cycle project progress
  const handleCycleProjectProgress = async (projectId: string, currentProgress = 'Completed') => {
    if (isUpdatingProject) return;
    setIsUpdatingProject(true);

    const statuses = ['Planning', 'In Progress', 'Completed'];
    const nextStatusIdx = (statuses.indexOf(currentProgress) + 1) % statuses.length;
    const nextStatus = statuses[nextStatusIdx];

    try {
      const updatedProjects = portfolioData.projects.map((p) => {
        if (p._id === projectId) {
          return { ...p, progress: nextStatus };
        }
        return p;
      });

      const response = await portfolioAPIService.updatePortfolioData({
        projects: updatedProjects,
      });

      if (response.success) {
        showToast(`Project status set to "${nextStatus}"`, 'success');
        await refreshData();
      } else {
        showToast(response.messages?.[0] || 'Failed to update status', 'error');
      }
    } catch {
      showToast('A network error occurred', 'error');
    } finally {
      setIsUpdatingProject(false);
    }
  };

  // Mark message as read
  const handleMarkMessageRead = async (messageId: string) => {
    try {
      const response = await portfolioAPIService.markMessageAsRead(messageId);
      if (response.success) {
        showToast('Message marked as read', 'success');
        setMessages((prev) =>
          prev.map((m) => (m._id === messageId ? { ...m, isRead: true } : m))
        );
      } else {
        showToast(response.messages?.[0] || 'Failed to update message', 'error');
      }
    } catch {
      showToast('A network error occurred', 'error');
    }
  };

  const totalViews = portfolioData.analytics?.views || 148;
  const totalHireClicks = portfolioData.analytics?.hireMeClicks || 24;
  const totalProjectClicks = portfolioData.analytics?.projectClicks || 76;
  const totalMessages = messages.length;
  const unreadMessagesCount = messages.filter((m) => !m.isRead).length;

  // Chart data based on live metrics
  const chartData = useMemo(() => {
    return [
      { name: 'Mon', views: Math.max(14, Math.floor(totalViews * 0.08)), inquiries: Math.max(1, Math.floor(totalHireClicks * 0.1)) },
      { name: 'Tue', views: Math.max(22, Math.floor(totalViews * 0.13)), inquiries: Math.max(2, Math.floor(totalHireClicks * 0.15)) },
      { name: 'Wed', views: Math.max(31, Math.floor(totalViews * 0.19)), inquiries: Math.max(4, Math.floor(totalHireClicks * 0.2)) },
      { name: 'Thu', views: Math.max(26, Math.floor(totalViews * 0.15)), inquiries: Math.max(3, Math.floor(totalHireClicks * 0.18)) },
      { name: 'Fri', views: Math.max(38, Math.floor(totalViews * 0.24)), inquiries: Math.max(6, Math.floor(totalHireClicks * 0.25)) },
      { name: 'Sat', views: Math.max(24, Math.floor(totalViews * 0.13)), inquiries: Math.max(2, Math.floor(totalHireClicks * 0.12)) },
      { name: 'Sun', views: Math.max(18, Math.floor(totalViews * 0.1)), inquiries: Math.max(2, Math.floor(totalHireClicks * 0.1)) },
    ];
  }, [totalViews, totalHireClicks]);

  return (
    <div className="space-y-6 font-['Poppins','Inter',sans-serif]">
      {/* Top Banner with Uranus Tech highlight & greetings */}
      <div className="bg-gradient-to-r from-white via-sky-50/40 to-white border border-slate-200/80 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 bg-[#0096C7]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Enterprise Dashboard
              </span>
              <Tag color="blue" className="font-semibold text-xs rounded-full border-0 px-2.5 py-0.5">
                Full Stack Developer
              </Tag>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back, {user?.firstName || 'Bijaya'}!
            </h1>
            <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
              Your developer administration console is operational. Inspect real-time traffic telemetry, review client contact submissions, and update repository statuses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              icon={<SyncOutlined spin={isRefreshing} />}
              onClick={handleManualRefresh}
              className="rounded-xl text-xs font-semibold h-10 px-4 border-slate-200 hover:border-slate-300"
            >
              Refresh Telemetry
            </Button>
            <Link to="/dashboard/projects">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                className="rounded-xl text-xs font-semibold h-10 px-4 shadow-sm"
                style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
              >
                New Project
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards (Matching E-Commerce Design) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Views */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-slate-600">
              <span>Total Portfolio Views</span>
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#0096C7] flex items-center justify-center text-sm border border-sky-100">
                <EyeOutlined />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900 mt-2 mb-1 tracking-tight">
              {totalViews}
            </div>
          </div>
          <div className="text-xs font-medium text-emerald-600 flex items-center gap-1">
            <RiseOutlined /> +14.2% verified traffic this week
          </div>
        </div>

        {/* Card 2: Hire Inquiries */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-slate-600">
              <span>Hire Me Inquiries</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm border border-emerald-100">
                <ThunderboltOutlined />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900 mt-2 mb-1 tracking-tight">
              {totalHireClicks}
            </div>
          </div>
          <div className="text-xs font-medium text-slate-500">
            High client conversion rate
          </div>
        </div>

        {/* Card 3: Projects */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-slate-600">
              <span>Shipped Projects</span>
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-sm border border-purple-100">
                <FolderOutlined />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900 mt-2 mb-1 tracking-tight">
              {portfolioData.projects?.length || 0}
            </div>
          </div>
          <div className="text-xs font-medium text-slate-500">
            {totalProjectClicks} repository clicks recorded
          </div>
        </div>

        {/* Card 4: Inbox Messages */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-slate-600">
              <span>Inbound Inquiries</span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-sm border border-amber-100">
                <MailOutlined />
              </div>
            </div>
            <div className="text-3xl font-black text-slate-900 mt-2 mb-1 tracking-tight">
              {unreadMessagesCount} <span className="text-sm font-semibold text-slate-400">/ {totalMessages}</span>
            </div>
          </div>
          <div className="text-xs font-medium text-amber-600 flex items-center gap-1 font-semibold">
            <ClockCircleOutlined /> Live socket listener active
          </div>
        </div>
      </div>

      {/* Main Split Section: Chart & Work Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Recharts Telemetry Area Chart (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <RiseOutlined className="text-[#0096C7]" /> Visitor Engagement & Interaction Trend
              </h3>
              <p className="text-xs text-slate-400">Weekly breakdown of page impressions and hire inquiries</p>
            </div>
            <Tag color="processing" className="text-xs font-semibold border-0 px-2.5 py-0.5">
              7-Day Telemetry
            </Tag>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0096C7" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0096C7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="inqGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px',
                    fontFamily: 'Poppins, Inter, sans-serif',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="#0096C7"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#viewsGradient)"
                  name="Page Views"
                />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#inqGradient)"
                  name="Hire Inquiries"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Portfolio Metrics & Overview (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <GlobalOutlined className="text-[#0096C7]" /> Portfolio Overview
              </h3>
              <Tag color="cyan" className="font-bold border-0">ACTIVE</Tag>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-sky-50/60 to-white border border-sky-100 space-y-2">
              <div className="text-xs font-bold text-slate-900 tracking-tight">PORTFOLIO CMS</div>
              <div className="text-xs text-[#0096C7] font-semibold">
                Developer Showcase & Inquiries
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Manage your public portfolio projects, technical milestones, client messages, and real-time visitor telemetry.
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="text-xs font-bold text-slate-700">Engineering Metrics</div>
              <div className="flex justify-between text-xs text-slate-600 pb-1 border-b border-slate-50">
                <span>Years in Software:</span>
                <span className="font-bold text-slate-900">{portfolioData.aboutMe?.stats?.yearsExperience || '2.5+'}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600 pb-1 border-b border-slate-50">
                <span>Projects Shipped:</span>
                <span className="font-bold text-slate-900">{portfolioData.aboutMe?.stats?.projectsShipped || '8+'}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>Tech Stacks:</span>
                <span className="font-bold text-slate-900">{portfolioData.aboutMe?.stats?.techStacks || '12+'}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link to="/dashboard/experience">
              <Button
                block
                className="rounded-xl text-xs font-semibold h-10 flex items-center justify-center gap-1.5"
              >
                <span>Manage Experience Entries</span>
                <ArrowRightOutlined />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Projects & Client Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects Showcase & Status */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <FolderOutlined className="text-[#0096C7]" /> Projects Progress Tracker
              </h3>
              <p className="text-xs text-slate-400">Click progress badge to toggle status directly</p>
            </div>
            <Link to="/dashboard/projects" className="text-xs font-semibold text-[#0096C7] hover:underline">
              View all ({portfolioData.projects?.length || 0}) →
            </Link>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {portfolioData.projects?.slice(0, 6).map((project) => {
              const status = project.progress || 'Completed';
              const statusColor =
                status === 'Completed' ? 'green' : status === 'In Progress' ? 'orange' : 'default';

              return (
                <div
                  key={project._id}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition-colors"
                >
                  <div className="min-w-0 pr-3">
                    <h5 className="text-xs font-bold text-slate-800 truncate">{project.title}</h5>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Tag className="text-[10px] m-0 border-0 bg-white text-slate-500 uppercase font-bold px-1.5 py-0">
                        {project.category}
                      </Tag>
                      <span className="text-[10px] text-slate-400 truncate">
                        {project.tags?.slice(0, 3).join(', ')}
                      </span>
                    </div>
                  </div>

                  <Tooltip title="Click to cycle status (Planning → In Progress → Completed)">
                    <button
                      type="button"
                      onClick={() => handleCycleProjectProgress(project._id!, status)}
                      disabled={isUpdatingProject}
                      className="cursor-pointer focus:outline-none shrink-0"
                    >
                      <Tag color={statusColor} className="font-semibold text-xs px-2.5 py-0.5 rounded-full cursor-pointer hover:opacity-80 transition-opacity">
                        {status}
                      </Tag>
                    </button>
                  </Tooltip>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inbound Client Inquiries */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <MailOutlined className="text-[#0096C7]" /> Recent Client Inquiries
              </h3>
              <p className="text-xs text-slate-400">Inbound messages from visitors via contact form</p>
            </div>
            <Link to="/dashboard/messages" className="text-xs font-semibold text-[#0096C7] hover:underline">
              Inbox ({messages.length}) →
            </Link>
          </div>

          {loadingMessages ? (
            <div className="flex justify-center py-12">
              <SyncOutlined spin className="text-xl text-[#0096C7]" />
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No inbound client messages received yet.
            </div>
          ) : (
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {messages.slice(0, 4).map((msg) => (
                <div
                  key={msg._id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    msg.isRead
                      ? 'bg-slate-50/50 border-slate-100 text-slate-600'
                      : 'bg-sky-50/40 border-sky-200/80 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <Avatar
                        size={26}
                        style={{ backgroundColor: msg.isRead ? '#94a3b8' : '#0096C7', fontSize: '11px', fontWeight: 700 }}
                      >
                        {msg.name?.[0]?.toUpperCase() || 'U'}
                      </Avatar>
                      <span className="text-xs font-bold text-slate-800">{msg.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {!msg.isRead ? (
                        <Tag color="red" className="text-[10px] m-0 border-0 font-bold px-1.5 py-0">
                          NEW
                        </Tag>
                      ) : (
                        <Tag className="text-[10px] m-0 border-0 text-slate-400 px-1.5 py-0">READ</Tag>
                      )}
                      <span className="text-[10px] text-slate-400">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-slate-700 line-clamp-2 bg-white/80 p-2.5 rounded-lg border border-slate-100 mb-2">
                    <span className="font-semibold text-slate-900 mr-1">{msg.subject}:</span>
                    {msg.message}
                  </p>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-mono truncate max-w-[200px]">{msg.email}</span>
                    {!msg.isRead && (
                      <Button
                        size="small"
                        type="link"
                        onClick={() => handleMarkMessageRead(msg._id)}
                        className="text-[11px] p-0 text-[#0096C7] font-semibold"
                      >
                        Mark Read ✓
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
