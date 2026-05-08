"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function SignupPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/dashboard";
    }, 1000);
  };

  return (
    <>
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2 tracking-tight">Create an account</h1>
        <p className="text-gray-400 text-sm">Start your communication journey today</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Full Name" 
          type="text" 
          placeholder="Jane Doe" 
          required 
        />
        
        <Input 
          label="Email address" 
          type="email" 
          placeholder="name@example.com" 
          required 
        />
        
        <Input 
          label="Password"
          type="password" 
          placeholder="••••••••" 
          required 
        />

        <Button variant="primary" className="w-full mt-6" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="text-white hover:underline transition-all">
          Sign in
        </Link>
      </div>
    </>
  );
}
