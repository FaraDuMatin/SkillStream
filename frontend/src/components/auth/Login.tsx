"use client";

import { X, Mail, Lock, Chrome } from "lucide-react";
import Image from "next/image";

import { useSignIn } from "@clerk/nextjs";
import { useState } from "react";
import {
  handleEmailSignIn,
  handleGoogleSignIn,
  getClerkErrorMessage,
} from "@/lib/auth";

interface LoginProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignin: () => void;
}

export default function Login({
  isOpen,
  onClose,
  onSwitchToSignin,
}: LoginProps) {
  const { signIn, isLoaded, setActive } = useSignIn();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;

    setIsLoading(true);
    setError("");

    try {
      const result = await handleEmailSignIn(
        signIn,
        setActive,
        email,
        password,
      );
      if (result.status === "complete") {
        onClose();
      }
    } catch (err: unknown) {
      setError(getClerkErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const onGoogleSignIn = async () => {
    if (!isLoaded) return;

    try {
      await handleGoogleSignIn(signIn);
    } catch (err: unknown) {
      setError(getClerkErrorMessage(err));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#0a0a0a] border border-[#1f1f1f] rounded-xl p-8 w-full max-w-md mx-4">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#888888] hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-8 text-center">
          Login
        </h2>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-md text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Google Sign In */}
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#1f1f1f] text-white py-3 rounded-md hover:bg-[#111111] transition-all mb-6"
        >
          <Image
            src="/google.svg"
            alt="Google Logo"
            width={20}
            height={20}
            priority // Use priority because this is a key UI element
          />
          Continue with Google
        </button>

        <div className="relative mb-6">
          <div className="h-px bg-linear-to-r from-transparent via-[#1f1f1f] to-transparent" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] px-4 text-[#888888] text-sm">
            or
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-white mb-2">
              <Mail size={20} />
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full bg-black border border-[#1f1f1f] text-white placeholder:text-[#888888] px-4 py-3 rounded-md focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff] focus:outline-none transition-all"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="flex items-center gap-2 text-white mb-2">
              <Lock size={20} />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-black border border-[#1f1f1f] text-white placeholder:text-[#888888] px-4 py-3 rounded-md focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff] focus:outline-none transition-all"
              required
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black font-medium py-3 rounded-md hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Connecting..." : "Login"}
          </button>

          {/* Switch to Signin */}
          <button
            type="button"
            onClick={onSwitchToSignin}
            className="w-full text-[#00e5ff] hover:text-[#00ccdd] transition-colors text-center"
          >
            Create an account
          </button>
        </form>
      </div>
    </div>
  );
}
