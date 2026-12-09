import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Main from '../component/Main';
import SignInPage from '../auth/SignIn';
import SignUpPage from '../auth/SignUp';
import { useAuthStore } from '../store/useAuthStore';

const Home: React.FC = () => {
  const isSignedIn = useAuthStore((s) => s.isSignedIn);
  const isLoaded = useAuthStore((s) => s.isLoaded);

  if (!isLoaded) return null;

  if (isSignedIn) return <Main />;

  return (
    <Routes>
      <Route path="/signin/*" element={<SignInPage />} />
      <Route path="/signup/*" element={<SignUpPage />} />
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
};

export default Home;
