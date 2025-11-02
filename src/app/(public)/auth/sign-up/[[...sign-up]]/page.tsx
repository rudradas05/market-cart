"use client";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignUp
        path="/auth/sign-up"
        routing="path"
        signInUrl="/auth/sign-in"
        fallbackRedirectUrl="/my-profile"   // ✅ replaces afterSignUpUrl
        forceRedirectUrl="/my-profile"      // ✅ optional, ensures redirect
      />
    </div>
  );
}
