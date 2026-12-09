import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input, message } from 'antd';
import { FiLock, FiMail, FiUser } from 'react-icons/fi';
import { useAuthStore } from '../store/useAuthStore';

export default function SignUpPage() {
  const navigate = useNavigate();
  const signUp = useAuthStore((s) => s.signUp);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signUp({ firstName, lastName, username, email, password });
      message.success('Account created successfully');
      navigate('/categories', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-sidebar">
      <div className="w-full max-w-md rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col items-center text-center mb-6">
          <img
            src="/money-management.png"
            alt="Expense Tracker"
            className="w-12 h-12 object-contain mb-3"
          />
          <h1 className="text-xl sm:text-2xl font-bold text-font m-0">
            Create your account
          </h1>
          <p className="text-xs sm:text-sm text-font-secondary mt-1 mb-0">
            Start tracking your expenses with JWT auth
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/30 px-3.5 py-2.5 text-xs sm:text-sm text-red-500">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-font">
                First Name
              </label>
              <Input
                size="large"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="rounded-xl"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-font">
                Last Name
              </label>
              <Input
                size="large"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="rounded-xl"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-font">Username</label>
            <Input
              size="large"
              prefix={<FiUser className="text-font-secondary mr-1" />}
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-font">Email</label>
            <Input
              size="large"
              type="email"
              prefix={<FiMail className="text-font-secondary mr-1" />}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-font">Password</label>
            <Input.Password
              size="large"
              prefix={<FiLock className="text-font-secondary mr-1" />}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
              className="rounded-xl"
            />
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            className="mt-2 h-11 rounded-xl font-semibold"
          >
            Create Account
          </Button>
        </form>

        <p className="text-center text-xs sm:text-sm text-font-secondary mt-5 mb-0">
          Already have an account?{' '}
          <Link
            to="/signin"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
