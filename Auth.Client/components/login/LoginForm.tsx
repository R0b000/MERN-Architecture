import { useState } from 'react';
import type { LoginFormProps } from './LoginForm.types';
import {
  MailOutlined,
  LockOutlined,
  ArrowRightOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { Input, Checkbox, Alert } from 'antd';

export const LoginForm = ({
  onSubmit,
  isLoading = false,
  error = null,
}: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    onSubmit?.({ email, password });
  };

  return (
    <form className="space-y-4 w-full" onSubmit={handleSubmit}>
      {error && (
        <Alert
          message="Authentication Failed"
          description={error}
          type="error"
          showIcon
          className="rounded-xl text-xs"
        />
      )}

      {infoNotice && (
        <Alert
          message="Notice"
          description={infoNotice}
          type="info"
          showIcon
          closable
          onClose={() => setInfoNotice(null)}
          className="rounded-xl text-xs"
        />
      )}

      {/* Email Input */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Email Address
        </label>
        <Input
          size="large"
          type="email"
          placeholder="admin@example.com"
          prefix={<MailOutlined className="text-slate-400 mr-1.5" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
          className="rounded-xl text-sm h-11 border-slate-200 hover:border-slate-300 focus:border-[#0096C7]"
          status={error ? 'error' : undefined}
          required
        />
      </div>

      {/* Password Input */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Password
          </label>
          <a
            href="#forgot"
            onClick={(e) => {
              e.preventDefault();
              setInfoNotice('To reset your credentials, please contact the administrator.');
            }}
            className="text-xs font-medium text-[#0096C7] hover:underline transition-colors"
          >
            Forgot password?
          </a>
        </div>
        <Input.Password
          size="large"
          placeholder="••••••••"
          prefix={<LockOutlined className="text-slate-400 mr-1.5" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          className="rounded-xl text-sm h-11 border-slate-200 hover:border-slate-300 focus:border-[#0096C7]"
          status={error ? 'error' : undefined}
          required
        />
      </div>

      {/* Remember Me */}
      <div className="flex items-center justify-between pt-1">
        <Checkbox
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="text-xs text-slate-600 font-normal select-none"
        >
          Remember this session
        </Checkbox>
        <span className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
          <SafetyCertificateOutlined /> TLS 256-bit Encrypted
        </span>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-4 bg-gradient-to-r from-[#0096C7] via-[#0284c7] to-cyan-600 hover:from-[#007ea7] hover:to-cyan-700 active:scale-[0.99] text-white font-semibold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md shadow-[#0096C7]/20 hover:shadow-lg hover:shadow-[#0096C7]/25 cursor-pointer disabled:opacity-60 mt-2"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Signing In...</span>
          </div>
        ) : (
          <>
            <span>Sign In to Dashboard</span>
            <ArrowRightOutlined className="text-xs" />
          </>
        )}
      </button>
    </form>
  );
};

export default LoginForm;
