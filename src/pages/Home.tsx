import React from 'react';
import { useAuth } from '@clerk/react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Main from '../component/Main';
import SignInPage from '../auth/SignIn';
import SignUpPage from '../auth/SignUp';

const Home: React.FC = () => {
  const { isSignedIn, isLoaded } = useAuth();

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
