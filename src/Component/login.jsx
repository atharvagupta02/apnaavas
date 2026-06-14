import React from "react";
import {
  Mail,
  Lock,
  Eye,
  Building2,
  ArrowRight,
} from "lucide-react";

export default function Login() {
  return (
    <section className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full bg-white rounded-[40px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] grid lg:grid-cols-2">

        {/* Left Side */}
        <div
          className="hidden lg:flex relative items-end p-12 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

          <div className="relative z-10 text-white">
            <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm">
              Premium Real Estate
            </span>

            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Find Your
              <br />
              Dream Property
            </h1>

            <p className="mt-4 text-slate-200 max-w-md">
              Access thousands of verified properties and connect
              with trusted buyers, sellers, and agents.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                <Building2 className="text-white" size={24} />
              </div>

              <div>
                <h2 className="font-bold text-xl text-[#0B2B6A]">
                Apna Aavaas
                </h2>
                <p className="text-slate-500 text-sm">
                  Welcome Back
                </p>
              </div>
            </div>

            <h3 className="text-4xl font-bold text-slate-900">
              Sign In
            </h3>

            <p className="text-slate-500 mt-2">
              Login to manage your properties and leads.
            </p>

            <form className="mt-8 space-y-5">
              {/* Email */}
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full h-14 pl-12 rounded-2xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-blue-100 outline-none"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full h-14 pl-12 pr-12 rounded-2xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-blue-100 outline-none"
                />

                <Eye
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                />
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-blue-600 font-medium"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#0B2B6A] to-blue-600 text-white font-semibold flex items-center justify-center gap-2 hover:scale-[1.01] transition"
              >
                Sign In
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-slate-400 text-sm">
                OR
              </span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            {/* Google */}
            <button className="w-full h-14 rounded-2xl border border-slate-200 font-medium hover:bg-slate-50 transition">
              Continue with Google
            </button>

            <p className="text-center mt-8 text-slate-500">
              Don't have an account?{" "}
              <span className="text-blue-600 font-semibold cursor-pointer">
                Create Account
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}