import { SignUp } from '@clerk/react';
import { Suspense } from 'react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-sidebar">
      <Suspense fallback={<div className="text-sm text-font-secondary">Loading...</div>}>
        <SignUp routing="path" path="/signup" signInUrl="/signin" />
      </Suspense>
    </div>
  );
}
