import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { RegisterForm } from './RegisterForm';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeftOutlined,
  ThunderboltFilled,
  CodeOutlined,
  SafetyCertificateFilled,
  CompassOutlined,
  ApartmentOutlined,
} from '@ant-design/icons';
import { Tag } from 'antd';

export const RegisterPage = () => {
  const { register, isAuthenticated } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (data: { email: string; password: string; firstName: string; lastName: string }) => {
    setIsPending(true);
    setError(null);
    try {
      await register(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 md:p-6 select-none font-sans relative">
      {/* Back to public portfolio button */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200/80 px-3.5 py-2 rounded-xl shadow-sm hover:shadow transition-all group"
      >
        <ArrowLeftOutlined className="transition-transform group-hover:-translate-x-0.5" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[580px]">
        {/* Left Side: Brand & Visuals */}
        <div className="hidden md:flex md:col-span-5 bg-gradient-to-br from-sky-50 via-slate-50 to-cyan-100/60 p-8 flex-col justify-between border-r border-slate-100 relative overflow-hidden">
          {/* Decorative blur spheres */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#0096C7]/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

          {/* Top Brand Pill */}
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#0096C7] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#0096C7]/30">
              BK
            </span>
            <div>
              <div className="text-xs font-bold text-slate-800 tracking-tight">PORTFOLIO CMS</div>
              <div className="text-[10px] text-slate-400">Enterprise Admin Console</div>
            </div>
          </div>

          {/* Central Showcase */}
          <div className="my-auto py-6 space-y-5">
            <div className="space-y-2">
              <Tag color="cyan" className="font-semibold text-[11px] px-2.5 py-0.5 rounded-full border-0">
                <ApartmentOutlined className="mr-1" /> Uranus Tech Nepal Engineer
              </Tag>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug">
                Join the Developer Administration Console
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Register administrative access to manage site content, configure telemetry feeds, and update experience milestones.
              </p>
            </div>

            {/* Feature Bullets */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-slate-600 bg-white/70 backdrop-blur-sm p-2 rounded-xl border border-slate-200/50 shadow-xs">
                <ThunderboltFilled className="text-amber-500 text-sm" />
                <span>Ant Design Component Library</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-600 bg-white/70 backdrop-blur-sm p-2 rounded-xl border border-slate-200/50 shadow-xs">
                <CodeOutlined className="text-[#0096C7] text-sm" />
                <span>Uranus Tech Nepal Engineering</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-600 bg-white/70 backdrop-blur-sm p-2 rounded-xl border border-slate-200/50 shadow-xs">
                <SafetyCertificateFilled className="text-emerald-500 text-sm" />
                <span>Role-Based Access Control</span>
              </div>
            </div>
          </div>

          {/* Left Side Footer */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-200/50 pt-3">
            <span>&copy; {new Date().getFullYear()} Bijaya Kingring</span>
            <span className="flex items-center gap-1">
              <CompassOutlined /> Kathmandu, Nepal
            </span>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center p-8 md:p-12 bg-white relative">
          <div className="w-full max-w-md mx-auto space-y-6">
            <div className="space-y-1.5">
              <div className="inline-block md:hidden mb-2">
                <span className="w-8 h-8 rounded-lg bg-[#0096C7] text-white inline-flex items-center justify-center font-bold text-sm shadow-md">
                  BK
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Create Account</h2>
              <p className="text-slate-500 text-xs leading-relaxed">
                Provide your details to register as a system administrator.
              </p>
            </div>

            <RegisterForm
              onSubmit={handleSubmit}
              isLoading={isPending}
              error={error}
              onLoginClick={() => navigate('/login')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
