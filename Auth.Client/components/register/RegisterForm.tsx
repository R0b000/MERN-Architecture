import { useState } from 'react';
import type { RegisterFormProps } from './RegisterForm.types';
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  UserAddOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { Input, Button, Alert } from 'antd';

export const RegisterForm = ({ onSubmit, isLoading = false, error = null, onLoginClick }: RegisterFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !firstName || !lastName) return;
    onSubmit?.({ email, password, firstName, lastName });
  };

  return (
    <form className="space-y-4 w-full" onSubmit={handleSubmit}>
      {error && (
        <Alert
          message="Registration Error"
          description={error}
          type="error"
          showIcon
          className="rounded-xl text-xs"
        />
      )}

      {/* First & Last Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
            First Name
          </label>
          <Input
            size="large"
            placeholder="First name"
            prefix={<UserOutlined className="text-slate-400 mr-1" />}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            disabled={isLoading}
            className="rounded-xl text-sm"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Last Name
          </label>
          <Input
            size="large"
            placeholder="Last name"
            prefix={<UserOutlined className="text-slate-400 mr-1" />}
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            disabled={isLoading}
            className="rounded-xl text-sm"
            required
          />
        </div>
      </div>

      {/* Email Input */}
      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Email Address
        </label>
        <Input
          size="large"
          type="email"
          placeholder="admin@example.com"
          prefix={<MailOutlined className="text-slate-400 mr-1" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
          className="rounded-xl text-sm"
          required
        />
      </div>

      {/* Password Input */}
      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Password
        </label>
        <Input.Password
          size="large"
          placeholder="••••••••"
          prefix={<LockOutlined className="text-slate-400 mr-1" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          className="rounded-xl text-sm"
          required
        />
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
        <SafetyCertificateOutlined className="text-emerald-500" />
        <span>Passwords are securely hashed using bcrypt with salt rounds.</span>
      </div>

      {/* Submit Button */}
      <Button
        type="primary"
        htmlType="submit"
        size="large"
        loading={isLoading}
        block
        className="h-11 rounded-xl font-semibold shadow-md shadow-[#0096C7]/20 flex items-center justify-center gap-2 mt-2"
        style={{ backgroundColor: '#0096C7', borderColor: '#0096C7' }}
        icon={<UserAddOutlined />}
      >
        Create Administrator Account
      </Button>

      {/* Sign In Footer */}
      <div className="text-center pt-2">
        <span className="text-xs text-slate-500">Already registered? </span>
        <button
          type="button"
          onClick={onLoginClick}
          className="text-xs font-semibold text-[#0096C7] hover:underline cursor-pointer"
        >
          Sign in here
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;
