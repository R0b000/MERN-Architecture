import React, { useEffect, useState, Suspense, useRef } from 'react';
import { Outlet, Link, NavLink, useNavigate, Navigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  UserOutlined,
  FolderOutlined,
  ReadOutlined,
  BankOutlined,
  ThunderboltOutlined,
  MailOutlined,
  LogoutOutlined,
  ClockCircleOutlined,
  GlobalOutlined,
  MenuOutlined,
  CloseOutlined,
  ApartmentOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  BellOutlined,
  DownOutlined,
} from '@ant-design/icons';
import { Avatar, Dropdown, Tag, Badge, Tooltip, Spin, Popover, type MenuProps } from 'antd';
import { useAuth } from '../../../Auth.Client/context/AuthContext';
import { portfolioAPIService, PortfolioData } from '../../services/PortfolioAPIService';
import { DashboardSkeleton } from 'shared-components';

export const PortfolioLayout = () => {
  const { user, logout, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [clockTime, setClockTime] = useState('--:--:--');
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [unreadMessagesCount, setUnreadMessagesCount] = useState<number>(0);

  // Fetch portfolio data
  const fetchPortfolioData = async () => {
    try {
      const response = await portfolioAPIService.getPortfolioData();
      if (response.success && response.data) {
        setPortfolioData(response.data);
      } else {
        setErrorMsg(response.messages?.[0] || 'Failed to load portfolio data');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to connect to portfolio API');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch unread messages
  const fetchUnreadCount = async () => {
    try {
      const res = await portfolioAPIService.getMessages();
      if (res.success && Array.isArray(res.data)) {
        const unread = res.data.filter((m: any) => !m.isRead).length;
        setUnreadMessagesCount(unread);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchPortfolioData();
    fetchUnreadCount();
    const msgInterval = setInterval(fetchUnreadCount, 15000);
    return () => clearInterval(msgInterval);
  }, []);

  // Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockTime(now.toLocaleTimeString());
    };
    const interval = setInterval(updateClock, 1000);
    updateClock();
    return () => clearInterval(interval);
  }, []);

  // Fullscreen listener
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  interface SubItem {
    to: string;
    label: string;
    tabKey: string;
  }

  interface NavItem {
    to: string;
    label: string;
    icon: React.ReactNode;
    end?: boolean;
    description?: string;
    badge?: string;
    unreadBadge?: number;
    subItems?: SubItem[];
  }

  const navItems: NavItem[] = [
    {
      to: '/dashboard',
      label: 'Overview',
      icon: <DashboardOutlined className="text-base" />,
      end: true,
      description: 'System telemetry & metrics',
    },
    {
      to: '/dashboard/profile',
      label: 'Profile & Bio',
      icon: <UserOutlined className="text-base" />,
      description: 'About me, role & identity',
      subItems: [
        { to: '/dashboard/profile?tab=identity', label: 'Professional Identity', tabKey: 'identity' },
        { to: '/dashboard/profile?tab=stats', label: 'Milestones & Stats', tabKey: 'stats' },
        { to: '/dashboard/profile?tab=typewriter', label: 'Hero Typewriter Phrases', tabKey: 'typewriter' },
        { to: '/dashboard/profile?tab=contact', label: 'Contact Coordinates', tabKey: 'contact' },
      ],
    },
    {
      to: '/dashboard/experience',
      label: 'Work Experience',
      icon: <BankOutlined className="text-base" />,
      description: 'Career history',
      badge: '8+ Mos',
      subItems: [
        { to: '/dashboard/experience?tab=timeline', label: 'Milestone Timeline', tabKey: 'timeline' },
        { to: '/dashboard/experience?tab=active', label: 'Active Position', tabKey: 'active' },
      ],
    },
    {
      to: '/dashboard/projects',
      label: 'Projects Showcase',
      icon: <FolderOutlined className="text-base" />,
      description: 'Repositories & builds',
      subItems: [
        { to: '/dashboard/projects?tab=production', label: 'Production Builds', tabKey: 'production' },
        { to: '/dashboard/projects?tab=academic', label: 'Academic & AI', tabKey: 'academic' },
      ],
    },
    {
      to: '/dashboard/skills',
      label: 'Technical Skills',
      icon: <ThunderboltOutlined className="text-base" />,
      description: 'Tech stack proficiency',
      subItems: [
        { to: '/dashboard/skills?tab=proficiency', label: 'Proficiency Index', tabKey: 'proficiency' },
        { to: '/dashboard/skills?tab=tools', label: 'Ecosystem Tools', tabKey: 'tools' },
      ],
    },
    {
      to: '/dashboard/education',
      label: 'Education',
      icon: <ReadOutlined className="text-base" />,
      description: 'Degrees & certifications',
      subItems: [
        { to: '/dashboard/education?tab=degrees', label: 'Academic Degrees', tabKey: 'degrees' },
        { to: '/dashboard/education?tab=certs', label: 'Certifications', tabKey: 'certs' },
      ],
    },
    {
      to: '/dashboard/messages',
      label: 'Inbox & Messages',
      icon: <MailOutlined className="text-base" />,
      description: 'Visitor contact inquiries',
      unreadBadge: unreadMessagesCount,
      subItems: [
        { to: '/dashboard/messages?tab=all', label: 'All Inquiries', tabKey: 'all' },
        { to: '/dashboard/messages?tab=unread', label: 'Unread Messages', tabKey: 'unread' },
      ],
    },
  ];

  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {
      '/dashboard/profile': true,
      '/dashboard/experience': true,
      '/dashboard/projects': true,
      '/dashboard/skills': true,
      '/dashboard/education': true,
      '/dashboard/messages': true,
    };
    return initial;
  });

  useEffect(() => {
    navItems.forEach((item) => {
      if (item.subItems && (location.pathname === item.to || location.pathname.startsWith(item.to + '/'))) {
        setOpenSubmenus((prev) => ({ ...prev, [item.to]: true }));
      }
    });
  }, [location.pathname]);

  const toggleSubmenu = (menuKey: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenSubmenus((prev) => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  const renderNavList = (onItemClick?: () => void) => (
    <ul className="space-y-1.5 flex-grow overflow-y-auto pr-0.5">
      {navItems.map((item) => {
        const isParentActive = location.pathname === item.to;
        const hasSub = item.subItems && item.subItems.length > 0;
        const isOpen = !!openSubmenus[item.to];

        return (
          <li key={item.to} className="space-y-1">
            {hasSub ? (
              <div>
                <div
                  onClick={() => {
                    if (location.pathname !== item.to) {
                      navigate(item.to);
                    }
                    setOpenSubmenus((prev) => ({ ...prev, [item.to]: !prev[item.to] }));
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none group ${
                    isParentActive
                      ? 'bg-sky-50 text-[#0096C7] font-bold border border-sky-100 shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span
                      className={`shrink-0 text-sm transition-transform group-hover:scale-110 ${
                        isParentActive ? 'text-[#0096C7]' : 'text-slate-400 group-hover:text-slate-700'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.badge && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-cyan-100 text-[#0096C7]">
                        {item.badge}
                      </span>
                    )}
                    {typeof item.unreadBadge === 'number' && item.unreadBadge > 0 && (
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-rose-500 text-white">
                        {item.unreadBadge}
                      </span>
                    )}
                    <span
                      onClick={(e) => toggleSubmenu(item.to, e)}
                      className="p-1 hover:bg-slate-200/60 rounded text-slate-400 hover:text-slate-700 transition-colors"
                    >
                      <DownOutlined
                        className={`text-[9px] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0096C7]' : ''
                        }`}
                      />
                    </span>
                  </div>
                </div>

                {/* Submenu Accordion */}
                {isOpen && (
                  <div className="mt-1 ml-3.5 pl-3 border-l-2 border-[#0096C7]/30 space-y-0.5 py-1">
                    {item.subItems!.map((sub) => {
                      const currentSearch = location.search;
                      const isSubActive =
                        location.pathname === item.to &&
                        (currentSearch === sub.to.replace(item.to, '') ||
                          (!currentSearch && sub.tabKey === (
                            item.to === '/dashboard/profile' ? 'identity' :
                            item.to === '/dashboard/experience' ? 'timeline' :
                            item.to === '/dashboard/projects' ? 'production' :
                            item.to === '/dashboard/skills' ? 'proficiency' :
                            item.to === '/dashboard/education' ? 'degrees' : 'all'
                          )));

                      return (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={onItemClick}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                            isSubActive
                              ? 'bg-sky-50 text-[#0096C7] font-bold border-l-2 border-l-[#0096C7] shadow-2xs'
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                isSubActive ? 'bg-[#0096C7]' : 'bg-slate-300'
                              }`}
                            />
                            <span className="truncate">{sub.label}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                to={item.to}
                end={item.end}
                onClick={onItemClick}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0096C7] to-[#0284c7] text-white shadow-md shadow-[#0096C7]/20 border border-[#0096C7]'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`shrink-0 text-sm transition-transform group-hover:scale-110 ${
                          isActive ? 'text-white' : 'text-[#0096C7] group-hover:text-slate-900'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          isActive ? 'bg-white/20 text-white' : 'bg-cyan-100 text-[#0096C7]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            )}
          </li>
        );
      })}
    </ul>
  );

  const userInitials =
    user?.firstName
      ? `${user.firstName[0]}${user.lastName ? user.lastName[0] : ''}`.toUpperCase()
      : 'BK';

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'user-info',
      disabled: true,
      label: (
        <div className="py-1 px-1">
          <p className="font-bold text-slate-800 text-xs leading-none">
            {user?.firstName || 'Bijaya'} {user?.lastName || 'Kingring'}
          </p>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">{user?.email || 'admin@gmail.com'}</p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold text-emerald-600">Administrator</span>
          </div>
        </div>
      ),
    },
    { type: 'divider' },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Edit Profile & Bio',
      onClick: () => navigate('/dashboard/profile'),
    },
    {
      key: 'experience',
      icon: <ApartmentOutlined />,
      label: 'Manage Experience',
      onClick: () => navigate('/dashboard/experience'),
    },
    {
      key: 'fullscreen',
      icon: isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />,
      label: isFullscreen ? 'Exit Fullscreen' : 'Toggle Fullscreen',
      onClick: toggleFullscreen,
    },
    {
      key: 'view-site',
      icon: <GlobalOutlined />,
      label: 'View Live Portfolio',
      onClick: () => window.open('/', '_blank'),
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined className="text-rose-500" />,
      label: <span className="text-rose-600 font-semibold">Sign Out</span>,
      onClick: handleLogout,
    },
  ];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-['Poppins','Inter',sans-serif]">
        <div className="text-center space-y-3">
          <Spin size="large" />
          <p className="text-xs text-slate-500 font-medium">Verifying administrator credentials...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-['Poppins','Inter',sans-serif]">
        <div className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between">
          <div className="w-36 h-8 bg-slate-200 animate-pulse rounded-lg" />
          <div className="w-48 h-8 bg-slate-200 animate-pulse rounded-full" />
        </div>
        <div className="flex-1 p-6">
          <DashboardSkeleton />
        </div>
      </div>
    );
  }

  if (errorMsg || !portfolioData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-['Poppins','Inter',sans-serif] p-6">
        <div className="max-w-md w-full text-center space-y-4 border border-rose-200 p-8 rounded-2xl bg-white shadow-lg">
          <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
            !
          </div>
          <h3 className="text-base font-bold text-slate-800">Database Connection Required</h3>
          <p className="text-xs text-slate-500">{errorMsg || 'No portfolio data could be retrieved from MongoDB.'}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-[#0096C7] hover:bg-[#007ea7] text-white py-2.5 rounded-xl text-xs font-semibold shadow-md transition-all cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#f8fafc] text-slate-800 font-['Poppins','Inter',sans-serif] flex flex-col antialiased overflow-hidden">
      {/* Top Header Bar (Matching E-Commerce Design) */}
      <header className="shrink-0 bg-white border-b border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] px-4 sm:px-6 h-16 flex items-center justify-between gap-3 z-30">
        {/* Left Side: Hamburger Button + Company Logo & Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="w-9 h-9 shrink-0 rounded-lg hover:bg-slate-100 text-slate-700 flex items-center justify-center text-base transition-colors cursor-pointer border-0"
            title={sidebarOpen ? 'Collapse Navigation' : 'Open Sidebar Navigation'}
          >
            <MenuOutlined />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0096C7] to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
              BK
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-slate-900 tracking-tight">Portfolio Admin</span>
                <span className="text-[10px] font-bold text-[#0096C7] bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200/60 uppercase">
                  CMS v2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400 -mt-0.5 font-medium">Enterprise Management</p>
            </div>
          </Link>
        </div>

        {/* Right Status Badges & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Clock */}
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200/50">
            <ClockCircleOutlined className="text-slate-400" />
            <span className="font-mono">{clockTime}</span>
          </span>

          {/* View Live Portfolio */}
          <Tooltip title="Open public live website in a new tab">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#0096C7] hover:text-[#007ea7] bg-sky-50/70 hover:bg-sky-100/70 border border-sky-200/70 px-3 py-1.5 rounded-xl transition-all shadow-2xs"
            >
              <GlobalOutlined />
              <span className="hidden sm:inline">Live Site</span>
              <span className="text-[10px]">↗</span>
            </a>
          </Tooltip>

          {/* Fullscreen Button */}
          <Tooltip title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}>
            <button
              onClick={toggleFullscreen}
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
            </button>
          </Tooltip>

          {/* Messages shortcut */}
          <Tooltip title={`${unreadMessagesCount} unread message(s)`}>
            <Link
              to="/dashboard/messages"
              className="relative w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <MailOutlined className="text-base" />
              {unreadMessagesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                  {unreadMessagesCount}
                </span>
              )}
            </Link>
          </Tooltip>

          {/* User Profile Dropdown */}
          <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
            <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100/80 transition-colors cursor-pointer focus:outline-none border border-transparent hover:border-slate-200">
              <Avatar
                size={34}
                className="bg-gradient-to-tr from-[#0096C7] to-amber-500 font-bold shadow-sm"
              >
                {userInitials}
              </Avatar>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-slate-800 leading-tight">
                  {user.firstName || 'Bijaya'}
                </div>
                <div className="text-[10px] text-slate-400 font-medium">Administrator</div>
              </div>
            </button>
          </Dropdown>
        </div>
      </header>

      {/* Main Container Layout */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Slide-out Drawer Sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-900/40 z-[9990] backdrop-blur-[2px] transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          data-drawer="true"
          className={`fixed top-0 bottom-0 left-0 w-[40vw] md:w-[30vw] lg:w-[22vw] min-w-[280px] bg-white z-[10000] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Top Logo Section */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 bg-white">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 group"
              onClick={() => setSidebarOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-[#0096C7] text-white flex items-center justify-center font-bold text-xs shadow-md">
                BK
              </div>
              <div>
                <span className="font-bold text-sm text-slate-900">Portfolio Admin</span>
                <span className="block text-[10px] text-slate-400 font-medium">Control Center</span>
              </div>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="w-7 h-7 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 flex items-center justify-center text-xs transition-colors cursor-pointer"
              title="Close Sidebar"
            >
              <CloseOutlined />
            </button>
          </div>

          <div className="flex-1 px-3 py-3 overflow-y-auto">
            {renderNavList(() => setSidebarOpen(false))}
          </div>

          <div className="p-4 border-t border-slate-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
            >
              <LogoutOutlined />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 h-full overflow-y-auto bg-white p-4 sm:p-6 lg:p-8 max-w-full">
          <div className="max-w-7xl mx-auto space-y-6 pb-20">
            <Suspense
              fallback={
                <div className="p-6">
                  <DashboardSkeleton />
                </div>
              }
            >
              <Outlet context={{ portfolioData, refreshData: fetchPortfolioData }} />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PortfolioLayout;
