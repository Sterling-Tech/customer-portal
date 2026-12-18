
"use client";

import { useMemo, useState, FormEvent } from "react";

import {
  SearchRounded,
  HeadsetMicOutlined,
  ElectricBoltRounded,
  AccountBalanceWalletOutlined,
  ReceiptLongOutlined,
  PersonOutlineRounded,
  ArrowForwardRounded,
  SendRounded,
  EmailOutlined,
  PhoneOutlined,
  ChatBubbleOutlineRounded,
  ExpandMoreRounded,
  HelpOutlineRounded,
  CheckCircleOutlineRounded,
  AccessTimeRounded,
  SupportAgentRounded,
} from "@mui/icons-material";

const supportCategories = [
  {
    title: "Electricity & Vending",
    description: "Issues with buying power, tokens and meter vending.",
    icon: ElectricBoltRounded,
    color: "blue",
    suggestions: [
      "I haven't received my electricity token.",
      "My vending transaction failed.",
    ],
  },
  {
    title: "Bills & Payments",
    description: "Questions about bills, payments and outstanding balances.",
    icon: ReceiptLongOutlined,
    color: "orange",
    suggestions: [
      "I want to understand my electricity bill.",
      "My payment has not reflected.",
    ],
  },
  {
    title: "Wallet & Funding",
    description: "Wallet funding, balances and transaction issues.",
    icon: AccountBalanceWalletOutlined,
    color: "green",
    suggestions: [
      "My wallet has not been credited.",
      "I need help with a wallet transaction.",
    ],
  },
  {
    title: "Account & Profile",
    description: "Help with your account, meter and personal information.",
    icon: PersonOutlineRounded,
    color: "purple",
    suggestions: [
      "I want to update my account information.",
      "I am having trouble accessing my account.",
    ],
  },
];

const faqs = [
  {
    category: "Electricity",
    question: "What should I do if I haven't received my electricity token?",
    answer:
      "First, check your transaction history to confirm whether the vending transaction was successful. If payment was successful but the token is missing, contact support with your transaction reference and meter number.",
  },
  {
    category: "Electricity",
    question: "How can I buy electricity?",
    answer:
      "Navigate to Buy Power from your dashboard, enter your meter details, validate the meter information, enter the amount you want to purchase and complete the payment.",
  },
  {
    category: "Payments",
    question: "My payment was successful but my wallet has not been credited. What should I do?",
    answer:
      "Check your transaction history first. If the wallet balance has not updated, contact support and provide your payment reference, transaction date and amount.",
  },
  {
    category: "Payments",
    question: "How can I view my outstanding electricity bills?",
    answer:
      "Open the Bills section from your customer dashboard. You can view your available bill records, billing periods, outstanding balances and bill details.",
  },
  {
    category: "Wallet",
    question: "How do I fund my wallet?",
    answer:
      "Select Fund Wallet from your dashboard, enter the amount you want to add and follow the available payment instructions.",
  },
  {
    category: "Account",
    question: "What should I do if I cannot log in?",
    answer:
      "Confirm that your account or meter number and password are correct. If you still cannot access your account, use the password recovery option or contact customer support.",
  },
];

const categoryStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  orange: "bg-orange-50 text-orange-600",
  green: "bg-emerald-50 text-emerald-600",
  purple: "bg-violet-50 text-violet-600",
};

export default function Support() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "",
    subject: "",
    message: "",
  });

  const [notice, setNotice] = useState("");

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === "All" ||
        faq.category === activeCategory;

      const matchesSearch =
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const handleCategoryClick = (category: string) => {
    setForm((prev) => ({
      ...prev,
      category,
    }));

    document.getElementById("support-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(
      "The support form UI is ready. Connect your support API to submit requests."
    );
  };

  return (
    <main className="w-full space-y-8 pb-10">

      {/* ================= HERO ================= */}

      <section className="relative isolate overflow-hidden rounded-[24px] bg-gradient-to-br from-[#101B43] via-[#17336F] to-[#25285E] px-6 py-9 text-white shadow-sm sm:px-9 sm:py-11">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-blue-400/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 left-[30%] h-64 w-64 rounded-full bg-indigo-400/20 blur-[90px]" />

        <div className="pointer-events-none absolute right-12 top-10 hidden h-40 w-40 rounded-full border border-white/[0.08] lg:block" />
        <div className="pointer-events-none absolute right-20 top-16 hidden h-24 w-24 rounded-full border border-white/[0.08] lg:block" />

        <div className="relative z-10 max-w-2xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
            <HeadsetMicOutlined sx={{ fontSize: 16 }} />
            <span className="text-[11px] font-semibold tracking-wider text-blue-100">
              CUSTOMER SUPPORT
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px]">
            How can we help you?
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
            We're here to help you with your electricity services,
            payments, wallet and account. Find answers or send us a
            support request.
          </p>

          {/* Search */}
          <div className="mt-7 flex max-w-xl items-center gap-3 rounded-xl border border-white/20 bg-white p-2 shadow-lg">
            <SearchRounded className="ml-2 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveCategory("All");
              }}
              placeholder="Search for help..."
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />

            <button
              type="button"
              onClick={() =>
                document.getElementById("faq-section")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-lg bg-[#1D3C80] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-900"
            >
              Search
            </button>
          </div>

          <p className="mt-4 text-xs text-blue-100/70">
            Popular topics: Electricity tokens, wallet funding, bills and payments.
          </p>

        </div>
      </section>

      {/* ================= SUPPORT CATEGORIES ================= */}

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold tracking-tight text-[#172033]">
            What do you need help with?
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a category to get help with your issue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {supportCategories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.title}
                type="button"
                onClick={() => handleCategoryClick(category.title)}
                className="group flex min-h-[170px] flex-col rounded-[20px] border border-gray-100 bg-white p-5 text-left shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex w-full items-start justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-[15px] ${categoryStyles[category.color]}`}>
                    <Icon sx={{ fontSize: 25 }} />
                  </div>

                  <ArrowForwardRounded
                    className="text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600"
                    sx={{ fontSize: 20 }}
                  />
                </div>

                <h3 className="mt-5 text-sm font-bold text-[#172033]">
                  {category.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  {category.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= FAQ + CONTACT FORM ================= */}

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.05fr_0.95fr]">

        {/* FAQ */}
        <section
          id="faq-section"
          className="rounded-[22px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <HelpOutlineRounded className="text-blue-600" />

                <h2 className="text-lg font-bold text-[#172033]">
                  Frequently asked questions
                </h2>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Find quick answers to common questions.
              </p>
            </div>
          </div>

          {/* FAQ filters */}
          <div className="mb-5 flex flex-wrap gap-2">
            {["All", "Electricity", "Payments", "Wallet", "Account"].map(
              (category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3 py-2 text-[11px] font-semibold transition ${
                    activeCategory === category
                      ? "bg-[#1D3C80] text-white"
                      : "bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>

          {/* Questions */}
          <div className="divide-y divide-gray-100">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const index = faqs.indexOf(faq);
                const isOpen = expandedFaq === index;

                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedFaq(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm font-semibold leading-6 text-gray-800">
                        {faq.question}
                      </span>

                      <ExpandMoreRounded
                        className={`shrink-0 text-gray-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-7 text-xs leading-6 text-gray-500">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="py-10 text-center">
                <HelpOutlineRounded className="text-gray-300" sx={{ fontSize: 36 }} />

                <p className="mt-2 text-sm font-semibold text-gray-700">
                  No matching questions found
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Try another search term or category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CONTACT FORM */}
        <section
          id="support-form"
          className="scroll-mt-6 rounded-[22px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ChatBubbleOutlineRounded />
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#172033]">
                  Submit a support request
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Tell us how we can assist you.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Full name
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-700">
                  Email address
                </label>

                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700">
                Support category
              </label>

              <select
                required
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
              >
                <option value="">Select a category</option>
                <option value="Electricity & Vending">Electricity & Vending</option>
                <option value="Bills & Payments">Bills & Payments</option>
                <option value="Wallet & Funding">Wallet & Funding</option>
                <option value="Account & Profile">Account & Profile</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700">
                Subject
              </label>

              <input
                required
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                placeholder="Briefly describe your issue"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700">
                How can we help?
              </label>

              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Provide more details about your issue..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
              />
            </div>

            {notice && (
              <p className="rounded-lg bg-blue-50 px-3 py-3 text-xs text-blue-700">
                {notice}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D3C80] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 active:scale-[0.99]"
            >
              <SendRounded sx={{ fontSize: 17 }} />
              Send Support Request
            </button>

            <p className="text-center text-[11px] text-gray-400">
              Please avoid including your password or other sensitive credentials.
            </p>
          </form>
        </section>
      </div>

      {/* ================= BOTTOM SUPPORT BANNER ================= */}

      <section className="relative overflow-hidden rounded-[22px] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-6 sm:p-8">

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
              <SupportAgentRounded sx={{ fontSize: 27 }} />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#172033]">
                Still need assistance?
              </h3>

              <p className="mt-1 max-w-lg text-xs leading-5 text-gray-500 sm:text-sm">
                Our customer support team can help you resolve issues
                with your electricity services and account.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-semibold text-gray-600">
              <AccessTimeRounded className="text-blue-600" sx={{ fontSize: 17 }} />
              Support assistance
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

