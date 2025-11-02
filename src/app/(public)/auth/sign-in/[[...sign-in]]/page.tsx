"use client";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignIn
        path="/auth/sign-in"
        routing="path"
        signUpUrl="/auth/sign-up"
        fallbackRedirectUrl="/my-profile"   // ✅ replaces afterSignInUrl
        forceRedirectUrl="/my-profile"      // ✅ optional
      />
    </div>
  );
}
