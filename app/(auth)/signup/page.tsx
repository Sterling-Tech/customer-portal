
"use client";

import { signUp } from "@/app/services/authService";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  AccountCircleOutlined,
  AlternateEmailRounded,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  ArrowForwardRounded,
  BoltRounded,
  AccountBalanceWalletOutlined,
  ReceiptLongOutlined,
  ShieldOutlined,
  CheckCircleRounded,
  PersonAddAlt1Rounded,
} from "@mui/icons-material";
import { toast } from "react-toastify";

export default function CustomerSignup() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    identifier: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (error) setError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirm_password) {
      const message = "Passwords do not match.";
      setError(message);
      toast.error(message);
      return;
    }

    try {
      setLoading(true);

      const response = await signUp(formData);

      console.log("Signup successful:", response.customer);

      setSuccess("Your account has been created successfully.");
      toast.success("Account created successfully.");

      router.push("/login");
    } catch (err: unknown) {
      console.error("SIGNUP ERROR:", err);

      const message = getErrorMessage(err);

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full h-[52px] pl-12 pr-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all";

  return (
    <main className="min-h-screen bg-[#f5f7fb] lg:grid lg:grid-cols-2">

      {/* LEFT BRAND PANEL */}
      <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101d3d] via-[#142d59] to-[#1d4e91] px-12 py-10 xl:px-20 xl:py-14 text-white">

        {/* Background decorations */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute top-20 -right-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg">
            <img
              src="/sterlingLogo2.jpeg"
              alt="Sterling logo"
              className="h-11 w-11 object-contain"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-wide">STERLING</h2>
            <p className="text-[11px] tracking-[3px] text-blue-200">
              CUSTOMER PORTAL
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 my-16 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-blue-100">
            <PersonAddAlt1Rounded fontSize="small" />
            Get started with Sterling
          </div>

          <h1 className="text-4xl font-bold leading-[1.2] xl:text-5xl">
            Your electricity services,
            <span className="block text-blue-300">
              all in one place.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-blue-100/80">
            Create your customer account and enjoy a simpler way to manage
            your electricity services, payments, bills and transactions.
          </p>

          {/* Features */}
          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <AccountBalanceWalletOutlined className="text-blue-300" />
              </div>
              <div>
                <h3 className="font-semibold">Manage your wallet</h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  Keep track of your wallet and payments.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <BoltRounded className="text-blue-300" />
              </div>
              <div>
                <h3 className="font-semibold">Buy electricity with ease</h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  Purchase electricity conveniently from your account.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <ReceiptLongOutlined className="text-blue-300" />
              </div>
              <div>
                <h3 className="font-semibold">Access your bills</h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  View bills, payments and transaction history.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-blue-100/70">
          <p>© {new Date().getFullYear()} Sterling. All rights reserved.</p>

          <div className="flex items-center gap-2">
            <ShieldOutlined fontSize="small" />
            Secure customer experience
          </div>
        </div>
      </section>

      {/* RIGHT SIGNUP PANEL */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 lg:px-12">

        <div className="w-full max-w-[440px]">

          {/* Mobile logo */}
          <div className="mb-8 flex justify-center lg:hidden">
            <div className="flex h-16 w-24 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                src="/sterlingLogo2.jpeg"
                alt="Sterling logo"
                className="h-14 w-14 object-contain"
              />
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <div className="mb-5 hidden h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 lg:flex">
              <PersonAddAlt1Rounded fontSize="medium" />
            </div>

            <p className="mb-2 text-sm font-semibold text-blue-600">
              CREATE AN ACCOUNT
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Get started today
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Create your Sterling customer account to access and manage
              your electricity services.
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
              <span className="mt-0.5 text-red-500">!</span>
              <p className="text-sm leading-5 text-red-700">{error}</p>
            </div>
          )}

          {/* Success message */}
          {success && (
            <div className="mb-5 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
              <CheckCircleRounded className="shrink-0 text-green-600" />
              <p className="text-sm leading-5 text-green-700">{success}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Account / Meter number */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Account / Meter Number
              </label>

              <div className="relative">
                <AccountCircleOutlined className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleChange}
                  placeholder="Enter your account or meter number"
                  autoComplete="username"
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <AlternateEmailRounded className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <LockOutlined className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                >
                  {showPassword ? (
                    <VisibilityOffOutlined fontSize="small" />
                  ) : (
                    <VisibilityOutlined fontSize="small" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm Password
              </label>

              <div className="relative">
                <LockOutlined className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                >
                  {showConfirmPassword ? (
                    <VisibilityOffOutlined fontSize="small" />
                  ) : (
                    <VisibilityOutlined fontSize="small" />
                  )}
                </button>
              </div>
            </div>

            {/* Security note */}
            <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3">
              <ShieldOutlined className="mt-0.5 shrink-0 text-blue-600" fontSize="small" />
              <p className="text-xs leading-5 text-slate-500">
                Your account information is protected. Please use a strong
                password that you have not used elsewhere.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#2864e8] text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-[#1d58d8] hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating your account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowForwardRounded fontSize="small" />
                </>
              )}
            </button>
          </form>

          {/* Login link */}
          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 transition hover:text-blue-800 hover:underline"
            >
              Sign in
            </Link>
          </p>

          {/* Footer */}
          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldOutlined fontSize="small" />
            Secure Sterling customer portal
          </div>

        </div>
      </section>
    </main>
  );
}
