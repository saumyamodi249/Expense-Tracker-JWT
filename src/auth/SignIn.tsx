import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input, message } from 'antd';
import { FiLock, FiMail } from 'react-icons/fi';
import { useAuthStore } from '../store/useAuthStore';

export default function SignInPage() {
  const navigate = useNavigate();
  const signInForm = useAuthStore((s) => s.signInForm);
  const signInLoading = useAuthStore((s) => s.signInLoading);
  const signInError = useAuthStore((s) => s.signInError);
  const setSignInField = useAuthStore((s) => s.setSignInField);
  const resetSignInForm = useAuthStore((s) => s.resetSignInForm);
  const signIn = useAuthStore((s) => s.signIn);

  useEffect(() => {
    return () => {
      resetSignInForm();
    };
  }, [resetSignInForm]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signIn();
      message.success('Signed in successfully');
      navigate('/categories', { replace: true });
    } catch {
      // Error state is handled in useAuthStore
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
            Welcome back
          </h1>
          <p className="text-xs sm:text-sm text-font-secondary mt-1 mb-0">
            Sign in to your Expense Tracker account
          </p>
        </div>

        {signInError && (
          <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/30 px-3.5 py-2.5 text-xs sm:text-sm text-red-500">
            {signInError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-font">
              Email or Username
            </label>
            <Input
              size="large"
              prefix={<FiMail className="text-font-secondary mr-1" />}
              placeholder="you@example.com or username"
              value={signInForm.identifier}
              onChange={(e) => setSignInField('identifier', e.target.value)}
              autoComplete="username"
              required
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-font">Password</label>
            <Input.Password
              size="large"
              prefix={<FiLock className="text-font-secondary mr-1" />}
              placeholder="Enter your password"
              value={signInForm.password}
              onChange={(e) => setSignInField('password', e.target.value)}
              autoComplete="current-password"
              required
              className="rounded-xl"
            />
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={signInLoading}
            className="mt-2 h-11 rounded-xl font-semibold"
          >
            Sign In
          </Button>
        </form>

        <p className="text-center text-xs sm:text-sm text-font-secondary mt-5 mb-0">
          Don&apos;t have an account?{' '}
          <Link
            to="/signup"
            className="font-semibold text-primary hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
