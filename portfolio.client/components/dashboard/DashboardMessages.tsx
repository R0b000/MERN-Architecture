import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  MailOutlined,
  SyncOutlined,
  SearchOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  SendOutlined,
  UserOutlined,
  EyeOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import {
  Button,
  Tag,
  Input,
  Avatar,
  Modal,
  Tooltip,
  Empty,
  Popconfirm,
} from 'antd';
import { portfolioAPIService } from '../../services/PortfolioAPIService';
import { useToast } from '../toast/ToastContext';

interface MessageType {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead?: boolean;
  createdAt: string;
}

export const DashboardMessages: React.FC = () => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<MessageType | null>(null);
  const { showToast } = useToast();

  const fetchMessages = async (silent = false) => {
    if (!silent) setIsRefreshing(true);
    try {
      const response = await portfolioAPIService.getMessages();
      if (response.success && response.data) {
        setMessages(response.data as unknown as MessageType[]);
        if (!silent) showToast('Inbox refreshed successfully', 'success');
      } else {
        showToast(response.messages?.[0] || 'Failed to retrieve messages.', 'error');
      }
    } catch {
      showToast('A network error occurred while fetching messages.', 'error');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMessages(true);
    const interval = setInterval(() => {
      fetchMessages(true);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkAsRead = async (messageId: string) => {
    try {
      const res = await portfolioAPIService.markMessageAsRead(messageId);
      if (res.success) {
        setMessages((prev) =>
          prev.map((m) => (m._id === messageId ? { ...m, isRead: true } : m))
        );
        showToast('Message marked as read', 'success');
      }
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const handleOpenMessage = (msg: MessageType) => {
    setSelectedMessage(msg);
    if (!msg.isRead) {
      handleMarkAsRead(msg._id);
    }
  };

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'all';

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const msgTabs = [
    { key: 'all', label: 'All Inquiries', count: messages.length },
    { key: 'unread', label: 'Unread Messages', count: unreadCount },
  ];

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      if (activeTab === 'unread' && m.isRead) return false;
      const q = searchQuery.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, searchQuery, activeTab]);

  return (
    <div className="space-y-4 font-['Poppins','Inter',sans-serif]">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Link to="/dashboard" className="text-slate-500 hover:text-[#0096C7] transition-colors">Admin</Link>
        <span>/</span>
        <span>Communications</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">Messages & Inquiries</span>
      </div>

      {/* Top Header Row: Title on Left, Search & Refresh on Right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0096C7] flex items-center justify-center text-lg border border-sky-100 shrink-0">
            <MailOutlined />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Client Inquiries & Inbox</h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100/80 text-[#0077B6]">
                {messages.length} Messages
              </span>
              {unreadCount > 0 && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white">
                  {unreadCount} Unread
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">Visitor messages and hiring inquiries from public portfolio</p>
          </div>
        </div>

        {/* Right Action Controls: Search + Refresh */}
        <div className="flex items-center gap-2.5">
          <Input
            placeholder="Search inquiries..."
            prefix={<SearchOutlined className="text-slate-400 mr-1" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            allowClear
            className="rounded-xl text-xs w-48 sm:w-60 h-9"
          />

          <Button
            icon={<SyncOutlined spin={isRefreshing} />}
            onClick={() => fetchMessages(false)}
            className="rounded-xl text-xs font-semibold shrink-0 h-9 px-3"
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Tabs Row Bottom (Underneath Title and Actions) */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 pb-0 pt-1">
        {msgTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                if (tab.key === 'all') {
                  searchParams.delete('tab');
                  setSearchParams(searchParams);
                } else {
                  setSearchParams({ tab: tab.key });
                }
              }}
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

      {/* Messages List */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <SyncOutlined spin className="text-2xl text-[#0096C7]" />
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center">
          <Empty description={messages.length === 0 ? 'Your inbox is currently empty.' : 'No messages match your search filter.'} />
        </div>
      ) : (
        <div className="space-y-3">
          {filteredMessages.map((msg) => {
            const isRead = Boolean(msg.isRead);

            return (
              <div
                key={msg._id}
                onClick={() => handleOpenMessage(msg)}
                className={`bg-white border rounded-2xl p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-4 ${
                  !isRead
                    ? 'border-sky-300 ring-2 ring-sky-100/70 bg-gradient-to-r from-sky-50/40 via-white to-white'
                    : 'border-slate-200/80'
                }`}
              >
                <div className="flex items-start gap-3.5 flex-1 min-w-0">
                  <Avatar
                    size={40}
                    style={{
                      backgroundColor: !isRead ? '#0096C7' : '#94a3b8',
                      fontWeight: 700,
                    }}
                    className="shrink-0"
                  >
                    {msg.name?.[0]?.toUpperCase() || 'U'}
                  </Avatar>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{msg.name}</span>
                      <span className="text-xs text-slate-400 font-mono">({msg.email})</span>
                      {!isRead ? (
                        <Tag color="red" className="text-[10px] font-bold border-0 uppercase px-1.5 py-0">
                          NEW INQUIRY
                        </Tag>
                      ) : (
                        <Tag className="text-[10px] border-0 text-slate-400 px-1.5 py-0">READ</Tag>
                      )}
                    </div>

                    <div className="text-xs font-semibold text-slate-800 line-clamp-1">
                      Subject: {msg.subject}
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {msg.message}
                    </p>

                    <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1 pt-1">
                      <ClockCircleOutlined /> Received: {new Date(msg.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Right side buttons */}
                <div
                  className="flex items-center gap-2 self-start md:self-center shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  {!isRead && (
                    <Button
                      size="small"
                      onClick={() => handleMarkAsRead(msg._id)}
                      className="rounded-lg text-xs"
                    >
                      Mark Read
                    </Button>
                  )}

                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                    className="inline-flex"
                  >
                    <Button
                      size="small"
                      type="primary"
                      icon={<SendOutlined />}
                      className="rounded-lg text-xs font-medium"
                      style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
                    >
                      Reply
                    </Button>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Message Reader Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <MailOutlined className="text-[#0096C7]" />
            <span>Client Inquiry Details</span>
          </div>
        }
        open={Boolean(selectedMessage)}
        onCancel={() => setSelectedMessage(null)}
        footer={[
          <Button key="close" onClick={() => setSelectedMessage(null)} className="rounded-xl">
            Close
          </Button>,
          selectedMessage && (
            <a
              key="reply"
              href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
              className="inline-flex"
            >
              <Button
                type="primary"
                icon={<SendOutlined />}
                className="rounded-xl font-semibold ml-2"
                style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
              >
                Send Email Reply
              </Button>
            </a>
          ),
        ]}
        className="rounded-2xl"
        width={580}
      >
        {selectedMessage && (
          <div className="space-y-4 py-3">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium">From:</span>
                <span className="font-bold text-slate-800">{selectedMessage.name}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium">Email:</span>
                <a href={`mailto:${selectedMessage.email}`} className="text-[#0096C7] font-mono hover:underline">
                  {selectedMessage.email}
                </a>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium">Sent on:</span>
                <span className="text-slate-600 font-mono">
                  {new Date(selectedMessage.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Subject</div>
              <div className="text-sm font-bold text-slate-900 p-2.5 bg-sky-50/50 rounded-xl border border-sky-100">
                {selectedMessage.subject}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Message Content</div>
              <div className="text-xs text-slate-700 p-4 bg-white rounded-xl border border-slate-200/80 leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto font-sans">
                {selectedMessage.message}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DashboardMessages;
