

"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  KeyRounded,
  BoltRounded,
  VisibilityOutlined,
  VisibilityOffOutlined,
  ArrowForwardRounded,
  ShieldOutlined,
  AccountBalanceWalletOutlined,
  ReceiptLongOutlined,
  CheckCircleRounded,
  LockOutlined,
  FlashOnRounded,
  SupportAgentRounded,
} from "@mui/icons-material";

import { toast } from "react-toastify";
import { getErrorMessage } from "@/app/utils/getErrorMessage";

export default function CustomerLogin() {
  const router = useRouter();

  const [accountNumber, setAccountNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!accountNumber.trim() || !password) {
      const message = "Please enter your account number and password.";
      setError(message);
      return;
    }

    try {
      setLoading(true);

      const result = await signIn("credentials", {
        identifier: accountNumber.trim(),
        password,
        redirect: false,
      });

      if (result?.ok && !result.error) {
        toast.success("Login successful!");
        router.replace("/customer/dashboard");
        router.refresh();
        return;
      }

      let message = "Unable to log in. Please try again.";

      if (result?.error === "PASSWORD_EXPIRED") {
        message = "Your password has expired. Please reset your password.";
      } else if (result?.error === "CredentialsSignin") {
        message = "Invalid account number or password.";
      } else if (result?.error) {
        message = result.error;
      }

      setError(message);
      toast.error(message);
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      const message = getErrorMessage(err);
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // <main className="min-h-screen bg-[#F4F7FC] p-3 sm:p-5 lg:p-8">
    <main className="min-h-screen bg-[#f5f7fb] lg:grid lg:grid-cols-2">
      {/* <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-[1250px] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_80px_rgba(15,35,75,0.10)] sm:min-h-[calc(100vh-40px)] lg:grid-cols-[1.05fr_0.95fr]"> */}

        {/* LEFT BRAND SECTION */}
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-[#10234D] via-[#193D82] to-[#2459B5] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">

          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-28 top-20 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

          {/* Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg">
              <img
                src="/sterlingLogo2.jpeg"
                alt="Sterling logo"
                className="h-10 w-10 object-contain"
              />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-wide">
                Sterling
              </h2>
              <p className="text-[10px] font-medium uppercase tracking-[2px] text-blue-200">
                Customer Portal
              </p>
            </div>
          </div>

          {/* Main message */}
          <div className="relative z-10 my-12 max-w-lg">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-blue-100">
                Powering your everyday life
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.2] tracking-tight xl:text-5xl">
              Your electricity account,
              <span className="mt-2 block text-blue-200">
                all in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-blue-100/80">
              Manage your electricity services effortlessly. Monitor
              your wallet, purchase power, pay bills and keep track
              of your transactions from one convenient platform.
            </p>

            {/* Feature highlights */}
            <div className="mt-10 space-y-5">
              {[
                {
                  icon: AccountBalanceWalletOutlined,
                  title: "Manage your wallet",
                  description: "Keep track of your available balance.",
                },
                {
                  icon: BoltRounded,
                  title: "Buy electricity instantly",
                  description: "Purchase power conveniently.",
                },
                {
                  icon: ReceiptLongOutlined,
                  title: "Track your bills",
                  description: "View bills and payment history.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                      <Icon sx={{ fontSize: 22 }} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-1 text-xs text-blue-100/65">
                        {item.description}
                      </p>
                    </div>

                    <CheckCircleRounded
                      sx={{ fontSize: 17 }}
                      className="ml-auto text-emerald-300"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6">
            <p className="text-xs text-blue-100/70">
              Simple. Convenient. Reliable.
            </p>

            <div className="flex items-center gap-2 text-xs text-blue-100/70">
              <ShieldOutlined sx={{ fontSize: 16 }} />
              Secure customer access
            </div>
          </div>
        </section>

        {/* RIGHT LOGIN SECTION */}
        <section className="flex flex-col justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">

          {/* Mobile logo */}
          <div className="mb-9 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-100 bg-white shadow-sm">
              <img
                src="/sterlingLogo2.jpeg"
                alt="Sterling logo"
                className="h-10 w-10 object-contain"
              />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172033]">
                Sterling
              </h2>
              <p className="text-[10px] uppercase tracking-[2px] text-gray-400">
                Customer Portal
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[420px]">

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <LockOutlined sx={{ fontSize: 25 }} />
              </div>

              <h1 className="text-[28px] font-bold tracking-tight text-[#172033] sm:text-[32px]">
                Welcome back!
              </h1>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Sign in to access your electricity account and manage
                your services.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  !
                </div>

                <div>
                  <p className="text-xs font-bold text-red-700">
                    Login unsuccessful
                  </p>
                  <p className="mt-1 text-xs leading-5 text-red-600">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Account number */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Account Number / Meter Number
                </label>

                <div className="relative">
                  <AccountBalanceWalletOutlined
                    sx={{ fontSize: 20 }}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Enter your account or meter number"
                    autoComplete="username"
                    required
                    disabled={loading}
                    className="h-[54px] w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-700">
                    Password
                  </label>

                  {/* <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-blue-600 transition hover:text-blue-800 hover:underline"
                  >
                    Forgot password?
                  </Link> */}
                </div>

                <div className="relative">
                  <LockOutlined
                    sx={{ fontSize: 20 }}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={loading}
                    className="h-[54px] w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-14 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-blue-600"
                  >
                    {showPassword ? (
                      <VisibilityOffOutlined sx={{ fontSize: 20 }} />
                    ) : (
                      <VisibilityOutlined sx={{ fontSize: 20 }} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#2864E8] text-sm font-bold text-white shadow-[0_5px_15px_rgba(40,100,232,0.20)] transition hover:bg-[#1D55D0] hover:shadow-[0_7px_20px_rgba(40,100,232,0.28)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Continue to dashboard
                    <ArrowForwardRounded
                      sx={{ fontSize: 19 }}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Security note */}
            <div className="mt-5 flex items-center justify-center gap-2 text-center">
              <ShieldOutlined sx={{ fontSize: 16 }} className="text-emerald-600" />
              <p className="text-[11px] text-gray-400">
                Your account information is protected and secure.
              </p>
            </div>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-[11px] font-medium text-gray-400">
                OTHER SERVICES
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Access code */}
            <button
              type="button"
              onClick={() => router.push("/access-code")}
              className="group flex w-full items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                <KeyRounded sx={{ fontSize: 23 }} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold text-gray-800">
                  Get Access Code
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Access your security services.
                </p>
              </div>

              <ArrowForwardRounded
                sx={{ fontSize: 19 }}
                className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
              />
            </button>

            {/* Guest payment */}
            {/* <button
              type="button"
              onClick={() => router.push("/pay-bill")}
              className="mt-3 flex w-full items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition hover:border-emerald-200 hover:bg-emerald-50/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <FlashOnRounded sx={{ fontSize: 24 }} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold text-gray-800">
                  Pay a Bill
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Make a payment without logging in.
                </p>
              </div>

              <ArrowForwardRounded sx={{ fontSize: 19 }} className="text-gray-400" />
            </button> */}

            {/* Signup */}
            <p className="mt-8 text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                href="/signup"
                className="font-bold text-blue-600 hover:text-blue-800 hover:underline"
              >
                Create an account
              </Link>
            </p>

          </div>

          {/* Bottom footer */}
          <div className="mt-10 flex items-center justify-center gap-2 text-center text-[10px] text-gray-400">
            <SupportAgentRounded sx={{ fontSize: 15 }} />
            Need help? Contact customer support.
          </div>
        </section>
      {/* </div> */}
    </main>
  );
}

