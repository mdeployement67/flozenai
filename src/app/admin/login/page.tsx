"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Sun,
  Moon,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [email, setEmail] = useState("admin@flowzen.com");
  const [password, setPassword] = useState("Flowzen@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Verify credentials
    if (
      email === "admin@flowzen.com" &&
      (password === "Flowzen@2026" || password === "password" || password === "admin")
    ) {
      if (typeof window !== "undefined") {
        localStorage.setItem("flowzen_admin_auth", "true");
        localStorage.setItem(
          "flowzen_admin_user",
          JSON.stringify({
            email,
            name: "Flowzen Superadmin",
            role: "Superadmin",
          })
        );
      }
      setTimeout(() => {
        router.push("/admin");
      }, 500);
    } else {
      setLoading(false);
      setError("Invalid enterprise credentials. Please check your admin email and password.");
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-300 relative select-none ${
        isDarkMode ? "bg-[#181A1E] text-slate-100" : "bg-[#EDF1F7] text-slate-800"
      }`}
    >
      {/* Top Header: Brand Logo & Sun/Moon Toggle (matching image mockup) */}
      <div className="w-full max-w-sm flex items-center justify-between mb-8 px-2">
        {/* Neumorphic Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm transition-all ${
              isDarkMode
                ? "bg-[#202329] text-[#0FD4C0] shadow-[5px_5px_10px_#101215,-5px_-5px_10px_#2a2e35]"
                : "bg-[#EDF1F7] text-[#0baaa0] shadow-[5px_5px_10px_#cad0db,-5px_-5px_10px_#ffffff]"
            }`}
          >
            F
          </div>
          <span
            className={`text-lg font-black tracking-tight ${
              isDarkMode ? "text-slate-100" : "text-slate-800"
            }`}
          >
            lowzen
          </span>
        </Link>

        {/* Sun / Moon Theme Toggle Switch */}
        <button
          type="button"
          onClick={() => setIsDarkMode(!isDarkMode)}
          title="Toggle Light / Dark Neumorphic Theme"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isDarkMode
              ? "bg-[#202329] text-amber-400 shadow-[4px_4px_8px_#101215,-4px_-4px_8px_#2a2e35] hover:text-amber-300"
              : "bg-[#EDF1F7] text-amber-500 shadow-[4px_4px_8px_#cad0db,-4px_-4px_8px_#ffffff] hover:text-amber-600"
          }`}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Main Neumorphic Card (matching Image mockup exactly) */}
      <div
        className={`w-full max-w-sm rounded-[32px] p-8 sm:p-9 transition-all ${
          isDarkMode
            ? "bg-[#202329] shadow-[16px_16px_32px_#121417,-16px_-16px_32px_#2e323b]"
            : "bg-[#EDF1F7] shadow-[16px_16px_32px_#c8cfdb,-16px_-16px_32px_#ffffff]"
        }`}
      >
        {/* Title */}
        <div className="text-center mb-7">
          <h1
            className={`text-xl font-bold tracking-tight ${
              isDarkMode ? "text-slate-100" : "text-slate-800"
            }`}
          >
            Sign In
          </h1>
          <p className="text-[11px] text-slate-400 mt-1">
            Enterprise Console &bull; Flowzen CRM
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Enter Your Email - Inset Box */}
          <div>
            <div
              className={`rounded-2xl transition-all ${
                isDarkMode
                  ? "shadow-[inset_3px_3px_6px_#14161a,inset_-3px_-3px_6px_#2c3038] bg-[#1c1e24]"
                  : "shadow-[inset_3px_3px_6px_#c8cfdb,inset_-3px_-3px_6px_#ffffff] bg-[#EDF1F7]"
              }`}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter Your Email"
                className={`w-full px-4 py-3.5 bg-transparent text-xs rounded-2xl outline-none transition placeholder-slate-400 ${
                  isDarkMode ? "text-slate-100" : "text-slate-800"
                }`}
              />
            </div>
          </div>

          {/* Enter password - Inset Box with eye toggle */}
          <div>
            <div
              className={`rounded-2xl flex items-center pr-3 transition-all ${
                isDarkMode
                  ? "shadow-[inset_3px_3px_6px_#14161a,inset_-3px_-3px_6px_#2c3038] bg-[#1c1e24]"
                  : "shadow-[inset_3px_3px_6px_#c8cfdb,inset_-3px_-3px_6px_#ffffff] bg-[#EDF1F7]"
              }`}
            >
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                className={`w-full px-4 py-3.5 bg-transparent text-xs rounded-2xl outline-none transition placeholder-slate-400 ${
                  isDarkMode ? "text-slate-100" : "text-slate-800"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-slate-600 transition p-1 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Remember & Lost Password Row */}
          <div className="flex items-center justify-between pt-1 text-[11px]">
            <label className="flex items-center gap-2 cursor-pointer text-slate-500 hover:text-slate-700">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-[#0FD4C0] cursor-pointer"
              />
              <span>Remember</span>
            </label>
            <button
              type="button"
              onClick={() =>
                alert("Please contact superadmin to reset your credentials: admin@flowzen.com")
              }
              className="text-slate-400 hover:text-slate-600 transition cursor-pointer"
            >
              Lost Password?
            </button>
          </div>

          {/* Sign In -> Button with #0FD4C0 / Green Gradient */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 ${
                isDarkMode
                  ? "bg-gradient-to-r from-[#10b981] to-[#0FD4C0] text-slate-950 shadow-[6px_6px_12px_#121417,-6px_-6px_12px_#2a2e36] hover:brightness-105 active:scale-[0.98]"
                  : "bg-gradient-to-r from-[#10b981] to-[#0FD4C0] text-slate-950 shadow-[6px_6px_14px_#c2cad6,-6px_-6px_14px_#ffffff] hover:brightness-105 active:scale-[0.98]"
              }`}
            >
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </form>

        {/* 4 Circular Neumorphic Social Buttons */}
        <div className="flex items-center justify-center gap-4 mt-7 pt-2">
          {/* Facebook */}
          <button
            type="button"
            title="Sign in with Facebook"
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
              isDarkMode
                ? "bg-[#202329] text-slate-300 shadow-[4px_4px_8px_#121417,-4px_-4px_8px_#2a2e36] hover:text-[#0FD4C0] active:shadow-[inset_2px_2px_4px_#121417]"
                : "bg-[#EDF1F7] text-slate-600 shadow-[4px_4px_8px_#c8cfdb,-4px_-4px_8px_#ffffff] hover:text-[#0baaa0] active:shadow-[inset_2px_2px_4px_#c8cfdb]"
            }`}
          >
            f
          </button>

          {/* Google */}
          <button
            type="button"
            title="Sign in with Google"
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
              isDarkMode
                ? "bg-[#202329] text-slate-300 shadow-[4px_4px_8px_#121417,-4px_-4px_8px_#2a2e36] hover:text-[#0FD4C0] active:shadow-[inset_2px_2px_4px_#121417]"
                : "bg-[#EDF1F7] text-slate-600 shadow-[4px_4px_8px_#c8cfdb,-4px_-4px_8px_#ffffff] hover:text-[#0baaa0] active:shadow-[inset_2px_2px_4px_#c8cfdb]"
            }`}
          >
            G
          </button>

          {/* X / Twitter */}
          <button
            type="button"
            title="Sign in with X"
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
              isDarkMode
                ? "bg-[#202329] text-slate-300 shadow-[4px_4px_8px_#121417,-4px_-4px_8px_#2a2e36] hover:text-[#0FD4C0] active:shadow-[inset_2px_2px_4px_#121417]"
                : "bg-[#EDF1F7] text-slate-600 shadow-[4px_4px_8px_#c8cfdb,-4px_-4px_8px_#ffffff] hover:text-[#0baaa0] active:shadow-[inset_2px_2px_4px_#c8cfdb]"
            }`}
          >
            𝕏
          </button>

          {/* GitHub */}
          <button
            type="button"
            title="Sign in with GitHub"
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
              isDarkMode
                ? "bg-[#202329] text-slate-300 shadow-[4px_4px_8px_#121417,-4px_-4px_8px_#2a2e36] hover:text-[#0FD4C0] active:shadow-[inset_2px_2px_4px_#121417]"
                : "bg-[#EDF1F7] text-slate-600 shadow-[4px_4px_8px_#c8cfdb,-4px_-4px_8px_#ffffff] hover:text-[#0baaa0] active:shadow-[inset_2px_2px_4px_#c8cfdb]"
            }`}
          >
            🐙
          </button>
        </div>

        {/* Footer: Dont have account? Sign up */}
        <div className="text-center mt-6 text-[11px] text-slate-400">
          <span>Dont have account? </span>
          <Link
            href="/contact"
            className={`font-semibold hover:underline ${
              isDarkMode ? "text-[#0FD4C0]" : "text-[#0baaa0]"
            }`}
          >
            Sign up
          </Link>
        </div>

        {/* Default enterprise credentials hint */}
        <div
          className={`mt-6 pt-4 border-t text-[11px] space-y-1 ${
            isDarkMode
              ? "border-slate-800 text-slate-400"
              : "border-slate-200 text-slate-500"
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold text-emerald-500">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Default Admin Credentials:</span>
          </div>
          <div className="font-mono flex justify-between">
            <span>Email:</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              admin@flowzen.com
            </span>
          </div>
          <div className="font-mono flex justify-between">
            <span>Password:</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Flowzen@2026
            </span>
          </div>
        </div>
      </div>

      {/* Return link */}
      <div className="mt-6 text-center">
        <Link
          href="/"
          className="text-xs text-slate-400 hover:text-slate-600 transition"
        >
          &larr; Return to Flowzen Homepage
        </Link>
      </div>
    </div>
  );
}
