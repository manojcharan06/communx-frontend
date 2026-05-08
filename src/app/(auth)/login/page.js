"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/dashboard";
    }, 1000);
  };

  return (
    <>
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2 tracking-tight">Welcome back</h1>
        <p className="text-gray-400 text-sm">
          Enter your credentials to access your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email address"
          type="email"
          placeholder="name@example.com"
          required
        />

        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-300">
              Password
            </label>
            <Link
              href="#"
              className="text-xs text-gray-500 hover:text-white transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <Input type="password" placeholder="••••••••" required />
        </div>

        <Button variant="primary" className="w-full mt-4" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="text-white hover:underline transition-all"
        >
          Sign up
        </Link>
      </div>
    </>
  );
}
