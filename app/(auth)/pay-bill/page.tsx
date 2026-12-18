

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowBackRounded,
  AddRounded,
  BoltRounded,
  CreditCardRounded,
  CloseRounded,
  FlashOnRounded,
  ErrorOutlineRounded,
  CheckCircleRounded,
  ElectricMeterRounded,
  PersonOutlineRounded,
  AccountBalanceWalletOutlined,
  ShieldOutlined,
  ArrowForwardRounded,
  ReceiptLongRounded,
  InfoOutlined,
  SearchRounded,
} from "@mui/icons-material";

type PaymentTab = "buy" | "arrears";

const PRESET_AMOUNTS = [1000, 2000, 5000, 10000, 20000];

export default function BuyPower() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<PaymentTab>("buy");
  const [meterNumber, setMeterNumber] = useState("");
  const [amount, setAmount] = useState("1000");
  const [checkingMeter, setCheckingMeter] = useState(false);
  const [meterChecked, setMeterChecked] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [paymentError, setPaymentError] = useState("");
  const [loading, setLoading] = useState(false);

  // ==================================
  // FORMAT CURRENCY
  // ==================================

  const formatAmount = (value: string | number) => {
    return Number(value || 0).toLocaleString("en-NG");
  };

  // ==================================
  // CHECK METER / ACCOUNT
  // ==================================

  const handleCheckMeter = async () => {
    if (!meterNumber.trim()) {
      setPaymentError("Please enter your meter or account number.");
      return;
    }

    try {
      setCheckingMeter(true);
      setPaymentError("");
      setMeterChecked(false);

      // API integration pending.
      await new Promise((resolve) => setTimeout(resolve, 700));

      setPaymentError(
        "Meter verification is not available yet. Please try again later."
      );
    } catch {
      setPaymentError("Unable to verify account. Please try again.");
    } finally {
      setCheckingMeter(false);
    }
  };

  // ==================================
  // AMOUNT HANDLERS
  // ==================================

  const handleAmountChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "");

    setAmount(numericValue);
    setPaymentError("");
  };

  // ==================================
  // PAYMENT HANDLER
  // ==================================

  const handlePayment = async () => {
    if (!meterChecked) {
      setPaymentError("Please verify your meter or account number first.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setPaymentError("Please enter a valid payment amount.");
      return;
    }

    setPaymentError(
      "Online payment is not available yet. Please check back later."
    );
  };

  // ==================================
  // RESET VERIFICATION
  // ==================================

  const handleMeterChange = (value: string) => {
    setMeterNumber(value);
    setMeterChecked(false);
    setPaymentError("");
  };

  return (
    <main className="min-h-screen bg-[#F5F7FB]">

      {/* ================================== */}
      {/* HEADER */}
      {/* ================================== */}

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">

        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100"
              aria-label="Go back"
            >
              <ArrowBackRounded />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BoltRounded />
            </div>

            <div>
              <h1 className="text-sm font-bold text-slate-900 sm:text-base">
                Electricity Payments
              </h1>
              <p className="text-[11px] text-slate-500">
                Sterling customer services
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={() => router.push("/login")}
            className="flex h-10 items-center gap-2 rounded-xl bg-[#2864E8] px-3 text-xs font-semibold text-white transition hover:bg-[#1D58D8] sm:px-5 sm:text-sm"
          >
            <PersonOutlineRounded fontSize="small" />
            <span>Sign in</span>
          </button>

        </div>

      </header>

      {/* ================================== */}
      {/* MAIN CONTENT */}
      {/* ================================== */}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10 lg:px-12">

        {/* HERO */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#142D59] via-[#1D477F] to-[#2864A5] px-6 py-8 text-white sm:px-10 sm:py-10">

          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-blue-300/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
              <FlashOnRounded fontSize="small" />
              Quick and convenient payments
            </div>

            <h2 className="text-2xl font-bold leading-tight sm:text-4xl">
              Power your home
              <span className="block text-blue-300">
                without the hassle.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-blue-100/80 sm:text-base">
              Purchase electricity, pay your bills and clear outstanding
              arrears conveniently from one place.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-xs text-blue-100/90">

              <div className="flex items-center gap-2">
                <CheckCircleRounded fontSize="small" />
                Easy payments
              </div>

              <div className="flex items-center gap-2">
                <ShieldOutlined fontSize="small" />
                Secure checkout
              </div>

              <div className="flex items-center gap-2">
                <BoltRounded fontSize="small" />
                Electricity services
              </div>

            </div>

          </div>

          <div className="absolute bottom-5 right-10 hidden opacity-20 sm:block">
            <BoltRounded sx={{ fontSize: 170 }} />
          </div>

        </section>

        {/* PAGE GRID */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

          {/* PAYMENT FORM */}
          <div className="space-y-6 lg:col-span-2">

            {/* PAYMENT TABS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-2">

              <div className="grid grid-cols-2 gap-2">

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("buy");
                    setPaymentError("");
                  }}
                  className={`flex min-h-[65px] items-center gap-3 rounded-xl px-3 text-left transition sm:px-5 ${
                    activeTab === "buy"
                      ? "bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >

                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    activeTab === "buy"
                      ? "bg-blue-100"
                      : "bg-slate-100"
                  }`}>
                    <BoltRounded />
                  </div>

                  <div>
                    <p className="text-xs font-bold sm:text-sm">
                      Buy electricity
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                      Buy units / pay bill
                    </p>
                  </div>

                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("arrears");
                    setPaymentError("");
                  }}
                  className={`flex min-h-[65px] items-center gap-3 rounded-xl px-3 text-left transition sm:px-5 ${
                    activeTab === "arrears"
                      ? "bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >

                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    activeTab === "arrears"
                      ? "bg-blue-100"
                      : "bg-slate-100"
                  }`}>
                    <ReceiptLongRounded />
                  </div>

                  <div>
                    <p className="text-xs font-bold sm:text-sm">
                      Clear arrears
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                      Pay outstanding debt
                    </p>
                  </div>

                </button>

              </div>

            </section>

            {/* METER DETAILS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <ElectricMeterRounded />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Account information
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Enter the details of the electricity account.
                  </p>
                </div>

              </div>

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Meter number / Account number
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">

                <div className="flex h-[54px] flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">

                  <SearchRounded className="shrink-0 text-slate-400" />

                  <input
                    type="text"
                    value={meterNumber}
                    onChange={(e) => handleMeterChange(e.target.value)}
                    placeholder="Enter meter or account number"
                    className="w-full bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                  />

                  {meterNumber && (
                    <button
                      type="button"
                      onClick={() => handleMeterChange("")}
                      className="text-slate-400 transition hover:text-red-500"
                      aria-label="Clear meter number"
                    >
                      <CloseRounded fontSize="small" />
                    </button>
                  )}

                </div>

                <button
                  type="button"
                  onClick={handleCheckMeter}
                  disabled={checkingMeter || !meterNumber.trim()}
                  className="flex h-[54px] items-center justify-center gap-2 rounded-xl bg-[#2864E8] px-7 text-sm font-semibold text-white transition hover:bg-[#1D58D8] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {checkingMeter ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Checking...
                    </>
                  ) : (
                    <>
                      Verify account
                      <ArrowForwardRounded fontSize="small" />
                    </>
                  )}
                </button>

              </div>

              {meterChecked && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-xs font-medium text-green-700">
                  <CheckCircleRounded fontSize="small" />
                  Account verified successfully.
                </div>
              )}

            </section>

            {/* AMOUNT SECTION */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <AccountBalanceWalletOutlined />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {activeTab === "buy" ? "Payment amount" : "Arrears payment"}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {activeTab === "buy"
                      ? "How much electricity would you like to purchase?"
                      : "Enter the amount you want to pay towards your arrears."}
                  </p>
                </div>

              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">

                <p className="mb-3 text-xs font-medium text-slate-500">
                  Enter amount
                </p>

                <div className="flex items-center gap-2">

                  <span className="text-3xl font-bold text-slate-400">
                    ₦
                  </span>

                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatAmount(amount)}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    placeholder="0.00"
                    className="w-full min-w-0 bg-transparent text-3xl font-bold tracking-tight text-slate-900 outline-none placeholder:text-slate-300 sm:text-4xl"
                  />

                  {amount && (
                    <button
                      type="button"
                      onClick={() => {
                        setAmount("");
                        setPaymentError("");
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500 transition hover:bg-red-100 hover:text-red-500"
                      aria-label="Clear amount"
                    >
                      <CloseRounded fontSize="small" />
                    </button>
                  )}

                </div>

                <div className="mt-4 h-px bg-slate-200" />

                <p className="mt-3 text-[11px] text-slate-400">
                  Nigerian Naira (NGN)
                </p>

              </div>

              {/* PRESET AMOUNTS */}
              <div className="mt-6">

                <p className="mb-3 text-xs font-semibold text-slate-600">
                  Quick select amount
                </p>

                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">

                  {PRESET_AMOUNTS.map((preset) => {
                    const selected = Number(amount) === preset;

                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setAmount(String(preset));
                          setPaymentError("");
                        }}
                        className={`flex h-11 items-center justify-center rounded-xl border text-xs font-semibold transition ${
                          selected
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50"
                        }`}
                      >
                        ₦{formatAmount(preset)}
                      </button>
                    );
                  })}

                </div>

              </div>

            </section>

            {/* PAYMENT METHOD */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">

              <div className="mb-5">
                <h3 className="text-base font-bold text-slate-900">
                  Payment method
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Choose how you would like to pay.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "card"
                    ? "border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/10"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <CreditCardRounded />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Card / One-off payment
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Pay securely without creating an account.
                    </p>
                  </div>

                </div>

                <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  paymentMethod === "card"
                    ? "border-blue-600 bg-blue-600"
                    : "border-slate-300"
                }`}>
                  {paymentMethod === "card" && (
                    <CheckCircleRounded className="!text-white" sx={{ fontSize: 14 }} />
                  )}
                </div>

              </button>

            </section>

            {/* ERROR MESSAGE */}
            {paymentError && (
              <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">

                <ErrorOutlineRounded className="mt-0.5 shrink-0 text-red-500" />

                <p className="text-xs leading-5 text-red-700">
                  {paymentError}
                </p>

              </div>
            )}

            {/* PAYMENT BUTTON */}
            <button
              type="button"
              onClick={handlePayment}
              disabled={loading}
              className="flex h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-[#2864E8] text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-[#1D58D8] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                "Processing payment..."
              ) : (
                <>
                  <FlashOnRounded />
                  {activeTab === "buy" ? "Pay" : "Pay arrears"} ₦
                  {formatAmount(amount)}
                  <ArrowForwardRounded />
                </>
              )}
            </button>

            <p className="text-center text-xs leading-5 text-slate-400">
              {activeTab === "buy"
                ? "Prepaid tokens will be displayed and sent to the registered account after a successful payment."
                : "Arrears payments are subject to your account's applicable debt repayment rules."}
            </p>

          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-5">

            {/* PAYMENT SUMMARY */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">

              <h3 className="mb-5 text-base font-bold text-slate-900">
                Payment summary
              </h3>

              <div className="space-y-4">

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Payment type
                  </span>
                  <span className="text-xs font-semibold text-slate-800">
                    {activeTab === "buy" ? "Electricity purchase" : "Arrears"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Payment method
                  </span>
                  <span className="text-xs font-semibold text-slate-800">
                    Card
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Account
                  </span>
                  <span className="max-w-[140px] truncate text-xs font-semibold text-slate-800">
                    {meterNumber || "Not provided"}
                  </span>
                </div>

                <div className="h-px bg-slate-100" />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-slate-800">
                    Total amount
                  </span>
                  <span className="text-xl font-bold text-blue-600">
                    ₦{formatAmount(amount)}
                  </span>
                </div>

              </div>

            </section>

            {/* GUEST PAYMENT */}
            <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <PersonOutlineRounded />
              </div>

              <h3 className="text-sm font-bold text-slate-900">
                Paying as a guest?
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                You can use the one-off payment option without signing in.
                Create or access an account to enjoy additional services.
              </p>

              <button
                type="button"
                onClick={() => router.push("/login")}
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Sign in to your account
                <ArrowForwardRounded fontSize="small" />
              </button>

            </section>

            {/* SECURITY */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <ShieldOutlined />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Secure payments
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Payment security information
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2">
                <InfoOutlined className="mt-0.5 shrink-0 text-slate-400" sx={{ fontSize: 17 }} />
                <p className="text-xs leading-5 text-slate-500">
                  Always verify your meter or account details before
                  completing a payment.
                </p>
              </div>

            </section>

          </aside>

        </div>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Sterling. All rights reserved.
          </p>
        </footer>

      </div>

    </main>
  );
}
