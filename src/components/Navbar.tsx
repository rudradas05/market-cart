"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser, UserButton } from "@clerk/nextjs";
import { CircleUser } from "lucide-react";

const Navbar = () => {
  const router = useRouter();
  const { user } = useUser();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-semibold text-indigo-600">
          Prime Cart
        </Link>

        <div>
          {!user ? (
            <button
              onClick={() => router.push("/auth/sign-in")}
              className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
            >
              Login
            </button>
          ) : (
            <UserButton afterSignOutUrl="/">
              <UserButton.MenuItems>
                <UserButton.Action
                  labelIcon={<CircleUser size={16} />}
                  label="My Profile"
                  onClick={() => router.push("/my-profile")}
                />
              </UserButton.MenuItems>
            </UserButton>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
