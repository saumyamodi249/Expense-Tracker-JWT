import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input, message } from 'antd';
import { FiLock, FiMail, FiUser } from 'react-icons/fi';
import { useAuthStore } from '../store/useAuthStore';

export default function SignUpPage() {
  const navigate = useNavigate();
  const signUpForm = useAuthStore((s) => s.signUpForm);
  const signUpLoading = useAuthStore((s) => s.signUpLoading);
  const signUpError = useAuthStore((s) => s.signUpError);
  const setSignUpField = useAuthStore((s) => s.setSignUpField);
  const resetSignUpForm = useAuthStore((s) => s.resetSignUpForm);
  const signUp = useAuthStore((s) => s.signUp);

  useEffect(() => {
    return () => {
      resetSignUpForm();
    };
  }, [resetSignUpForm]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signUp();
      message.success('Account created successfully');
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
            Create your account
          </h1>
          <p className="text-xs sm:text-sm text-font-secondary mt-1 mb-0">
            Start tracking your expenses with JWT auth
          </p>
        </div>

        {signUpError && (
          <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/30 px-3.5 py-2.5 text-xs sm:text-sm text-red-500">
            {signUpError}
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
                value={signUpForm.firstName}
                onChange={(e) => setSignUpField('firstName', e.target.value)}
                required
                className="rounded-xl"
              />
            </div>*

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-font">
                Last Name
              </label>
              <Input
                size="large"
                placeholder="Last name"
                value={signUpForm.lastName}
                onChange={(e) => setSignUpField('lastName', e.target.value)}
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
              value={signUpForm.username}
              onChange={(e) => setSignUpField('username', e.target.value)}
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
              value={signUpForm.email}
              onChange={(e) => setSignUpField('email', e.target.value)}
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
              value={signUpForm.password}
              onChange={(e) => setSignUpField('password', e.target.value)}
              autoComplete="new-password"
              required
              className="rounded-xl"
            />
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={signUpLoading}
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
