// ============================================================
// pages/register.js — Sign up page with username check
// ============================================================
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { NextSeo } from "next-seo";
import toast from "react-hot-toast";
import {
  FiMail, FiLock, FiUser, FiArrowRight,
  FiEye, FiEyeOff, FiCheck, FiX,
} from "react-icons/fi";
import useAuthStore from "../store/authStore";
import { authAPI } from "../lib/api";

// Debounce hook
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function Register() {
  const router = useRouter();
  const { register, isAuthenticated } = useAuthStore();

  const [form, setForm] = useState({ email: "", password: "", username: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState(null); // null | 'checking' | 'available' | 'taken'

  const debouncedUsername = useDebounce(form.username, 500);

  useEffect(() => {
    if (isAuthenticated) router.push("/dashboard");
  }, [isAuthenticated]);

  // Check username availability
  useEffect(() => {
    if (!debouncedUsername || debouncedUsername.length < 3) {
      setUsernameStatus(null);
      return;
    }
    setUsernameStatus("checking");
    authAPI.checkUsername(debouncedUsername)
      .then(({ data }) => setUsernameStatus(data.available ? "available" : "taken"))
      .catch(() => setUsernameStatus(null));
  }, [debouncedUsername]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password || !form.username) {
      toast.error("Please fill in all fields");
      return;
    }
    if (usernameStatus === "taken") {
      toast.error("Username is already taken");
      return;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await register(form.email, form.password, form.username);
      toast.success("Account created! Let's build your page 🎉");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const UsernameIcon = () => {
    if (usernameStatus === "checking") return <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />;
    if (usernameStatus === "available") return <FiCheck size={14} className="text-green-400" />;
    if (usernameStatus === "taken") return <FiX size={14} className="text-red-400" />;
    return null;
  };

  return (
    <>
      <NextSeo title="Create account — BioLink" noindex />

      <div className="min-h-screen bg-void flex items-center justify-center px-4 py-12">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-purple-900/25 blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[350px] h-[350px] rounded-full bg-pink-900/15 blur-[90px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md relative z-10"
        >
          <div className="text-center mb-8">
            <Link href="/" className="font-display text-2xl font-bold gradient-text">biolink</Link>
            <h1 className="text-white text-2xl font-semibold mt-4 mb-1">Create your page</h1>
            <p className="text-white/40 text-sm">Free forever. No credit card required.</p>
          </div>

          <div className="glass p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username */}
              <div>
                <label className="block text-sm text-white/60 mb-2 font-medium">
                  Username
                  {usernameStatus === "available" && (
                    <span className="ml-2 text-green-400 text-xs">✓ Available</span>
                  )}
                  {usernameStatus === "taken" && (
                    <span className="ml-2 text-red-400 text-xs">✗ Taken</span>
                  )}
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input
                    type="text"
                    className={`input-dark pl-10 pr-10 ${
                      usernameStatus === "taken" ? "border-red-500/40" :
                      usernameStatus === "available" ? "border-green-500/40" : ""
                    }`}
                    placeholder="yourname"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase().replace(/[^a-z0-9_.-]/g, "") })}
                    required
                    autoComplete="username"
                    maxLength={30}
                  />
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                    <UsernameIcon />
                  </div>
                </div>
                {form.username && (
                  <p className="text-white/30 text-xs mt-1.5">
                    Your profile: <span className="text-purple-400">{process.env.NEXT_PUBLIC_SITE_URL || "yourdomain.com"}/{form.username}</span>
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-white/60 mb-2 font-medium">Email</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input
                    type="email"
                    className="input-dark pl-10"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm text-white/60 mb-2 font-medium">Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input
                    type={showPass ? "text" : "password"}
                    className="input-dark pl-10 pr-10"
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  >
                    {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
                {/* Strength bar */}
                {form.password && (
                  <div className="flex gap-1 mt-2">
                    {[1,2,3,4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          form.password.length >= i * 2
                            ? i <= 2 ? "bg-red-500" : i === 3 ? "bg-yellow-500" : "bg-green-500"
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || usernameStatus === "taken"}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Create my page <FiArrowRight size={16} /></>
                )}
              </button>
            </form>

            <p className="text-center text-white/30 text-xs mt-5">
              By signing up you agree to our{" "}
              <span className="text-white/50">Terms of Service</span> and{" "}
              <span className="text-white/50">Privacy Policy</span>
            </p>
          </div>

          <p className="text-center text-white/40 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
