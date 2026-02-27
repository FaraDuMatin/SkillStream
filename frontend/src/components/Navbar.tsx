"use client";

import Link from "next/link";
import { useState } from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Login from "./auth/Login";
import Signin from "./auth/Signin";

export default function Navbar() {
  const { isSignedIn, isLoaded } = useUser();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignin, setShowSignin] = useState(false);

  const handleSwitchToSignin = () => {
    setShowLogin(false);
    setShowSignin(true);
  };

  const handleSwitchToLogin = () => {
    setShowSignin(false);
    setShowLogin(true);
  };

  return (
    <>
      <nav className="bg-[#030303] border-b border-[#1f1f1f]">
        <div className="mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <div className="text-xl font-bold flex items-center">
                <Image
                  src="/logo.png"
                  alt="SkillStream Logo"
                  width={32}
                  height={32}
                  className="inline-block ml-2"
                />
                <span className="text-[#00e5ff]">Skill</span>
                <span className="text-white">Stream</span>
              </div>
            </Link>

            {/*Menu, Quiz, Login buttons */}
            <div className="flex items-center gap-4">
              {isLoaded && isSignedIn ? (
                <>
                  {/* Logged in buttons */}
                  <Link href="/">
                    <button className="bg-transparent border border-[#1f1f1f] text-white px-4 py-2 rounded-md hover:ring-2 hover:ring-[#ffffff] transition-all">
                      My Quizzes
                    </button>
                  </Link>
                  <Link href="/">
                    <button className="bg-white text-black px-4 py-2 rounded-md hover:bg-zinc-200 transition-all">
                      Create Quiz
                    </button>
                  </Link>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox:
                          "w-10 h-10 border-2 border-[#1f1f1f] hover:border-[#00e5ff] transition-all",
                      },
                    }}
                  />
                </>
              ) : (
                <>
                  {/* Logged out buttons */}
                  <Link href="/">
                    <button className="bg-transparent border border-[#1f1f1f] text-white px-4 py-2 rounded-md hover:ring-2 hover:ring-[#ffffff] transition-all">
                      Menu
                    </button>
                  </Link>
                  <Link href="/quiz">
                    <button className="bg-transparent border border-[#1f1f1f] text-white px-4 py-2 rounded-md hover:ring-2 hover:ring-[#ffffff] transition-all">
                      Quiz
                    </button>
                  </Link>
                  <button
                    className="bg-white text-black px-4 py-2 rounded-md hover:ring-2 hover:ring-[#00e5ff] transition-all"
                    type="button"
                    onClick={() => setShowLogin(true)}
                  >
                    Login
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modals */}
      <Login
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSwitchToSignin={handleSwitchToSignin}
      />
      <Signin
        isOpen={showSignin}
        onClose={() => setShowSignin(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </>
  );
}
