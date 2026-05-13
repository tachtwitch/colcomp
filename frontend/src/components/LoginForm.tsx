'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-black">
      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}

      <input
        type="email"
        placeholder="Email"
        className="animated-form-input group hover:scale-105 transition-all duration-300"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        className="animated-form-input group hover:scale-105 transition-all duration-300"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-black border-black text-white py-3 rounded-lg 
        group hover:scale-105 hover:font-bold transition-all duration-300 "
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}