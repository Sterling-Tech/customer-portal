
"use client";

import { useState } from "react";

import {
  PersonOutlineRounded,
  LockOutlined,
  NotificationsNoneRounded,
  TuneRounded,
  ShieldOutlined,
  CameraAltOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  SaveOutlined,
  CheckCircleOutlineRounded,
  MailOutlineRounded,
  PhoneOutlined,
  AccountCircleOutlined,
  ChevronRightRounded,
  InfoOutlined,
} from "@mui/icons-material";

type SettingsTab =
  | "profile"
  | "security"
  | "notifications"
  | "preferences";

const settingsNavigation = [
  {
    id: "profile",
    label: "Personal Information",
    description: "Manage your personal details",
    icon: PersonOutlineRounded,
  },
  {
    id: "security",
    label: "Security",
    description: "Password and account security",
    icon: LockOutlined,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Manage how we contact you",
    icon: NotificationsNoneRounded,
  },
  {
    id: "preferences",
    label: "Preferences",
    description: "Customize your experience",
    icon: TuneRounded,
  },
] as const;

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold tracking-tight text-[#172033]">
        {title}
      </h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}

function Field({
  label,
  value,
  placeholder,
  type = "text",
  disabled = false,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
      />
    </div>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-800">{title}</p>
        <p className="mt-1 text-xs leading-5 text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    transactions: true,
    bills: true,
    promotions: false,
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    currency: "NGN",
    theme: "Light",
  });

  const [message, setMessage] = useState("");

  const updateProfile = (key: keyof typeof profile, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setMessage(
      "Your changes are ready. Connect the appropriate settings API to save them to your account."
    );
  };

  const activeNavigation = settingsNavigation.find(
    (item) => item.id === activeTab
  );

  return (
    <main className="w-full space-y-6 pb-10">

      {/* PAGE HEADER */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-[#172033]">
            Settings
          </h1>
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600">
            ACCOUNT
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Manage your account information, security and preferences.
        </p>
      </div>

      {/* ACCOUNT OVERVIEW */}
      <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#142653] via-[#1D3C80] to-[#293B78] p-6 text-white shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <AccountCircleOutlined sx={{ fontSize: 40 }} />
          </div>

          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              Account settings
            </p>

            <h2 className="mt-1 text-xl font-bold sm:text-2xl">
              Manage your account
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
              Keep your information up to date and customize how you
              interact with your electricity services.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/10 px-3 py-2 sm:self-center">
            <ShieldOutlined sx={{ fontSize: 17 }} />
            <span className="text-xs font-medium">Account settings</span>
          </div>
        </div>
      </section>

      {/* SETTINGS LAYOUT */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">

        {/* SIDEBAR */}
        <aside className="rounded-[20px] border border-gray-100 bg-white p-3 shadow-sm">
          <p className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Settings menu
          </p>

          <div className="space-y-1">
            {settingsNavigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMessage("");
                  }}
                  className={`group flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? "bg-white text-blue-600 shadow-sm"
                        : "bg-gray-50 text-gray-500 group-hover:bg-white"
                    }`}
                  >
                    <Icon sx={{ fontSize: 21 }} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-bold ${
                      active ? "text-blue-700" : "text-gray-800"
                    }`}>
                      {item.label}
                    </p>

                    <p className="mt-1 truncate text-[10px] text-gray-400">
                      {item.description}
                    </p>
                  </div>

                  {active && (
                    <ChevronRightRounded
                      sx={{ fontSize: 19 }}
                      className="text-blue-600"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Help box */}
          <div className="mt-5 rounded-xl bg-gray-50 p-4">
            <div className="flex items-center gap-2">
              <InfoOutlined className="text-blue-600" sx={{ fontSize: 18 }} />
              <p className="text-xs font-bold text-gray-800">
                Need assistance?
              </p>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-gray-500">
              Contact our support team if you need help managing your account.
            </p>

            <a
              href="/customer/support"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
            >
              Contact support
              <ChevronRightRounded sx={{ fontSize: 16 }} />
            </a>
          </div>
        </aside>

        {/* CONTENT */}
        <section className="min-w-0 rounded-[20px] border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          {/* PROFILE */}
          {activeTab === "profile" && (
            <>
              <SectionHeading
                title="Personal Information"
                description="View and manage your personal account information."
              />

              {/* Avatar */}
              <div className="mb-7 flex items-center gap-4 rounded-2xl bg-gray-50 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <PersonOutlineRounded sx={{ fontSize: 32 }} />
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Profile information
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Your registered customer details.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label="First name"
                  value={profile.firstName}
                  placeholder="Enter first name"
                  onChange={(value) => updateProfile("firstName", value)}
                />

                <Field
                  label="Last name"
                  value={profile.lastName}
                  placeholder="Enter last name"
                  onChange={(value) => updateProfile("lastName", value)}
                />

                <Field
                  label="Email address"
                  value={profile.email}
                  placeholder="Enter email address"
                  type="email"
                  onChange={(value) => updateProfile("email", value)}
                />

                <Field
                  label="Phone number"
                  value={profile.phone}
                  placeholder="Enter phone number"
                  onChange={(value) => updateProfile("phone", value)}
                />
              </div>

              <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="flex gap-3">
                  <InfoOutlined className="shrink-0 text-blue-600" sx={{ fontSize: 19 }} />

                  <div>
                    <p className="text-xs font-bold text-blue-800">
                      Account information
                    </p>
                    <p className="mt-1 text-xs leading-5 text-blue-700">
                      Changes to registered customer details may require
                      verification before they can be updated.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <>
              <SectionHeading
                title="Security"
                description="Keep your account safe by managing your password."
              />

              <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <ShieldOutlined className="text-emerald-600" sx={{ fontSize: 25 }} />

                <div>
                  <p className="text-sm font-semibold text-emerald-800">
                    Protect your account
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    Use a strong password that you don't use elsewhere.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {[
                  { label: "Current password", key: "current" as const },
                  { label: "New password", key: "new" as const },
                  { label: "Confirm new password", key: "confirm" as const },
                ].map((item) => (
                  <div key={item.key}>
                    <label className="mb-2 block text-xs font-semibold text-gray-700">
                      {item.label}
                    </label>

                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password[item.key]}
                        onChange={(e) =>
                          setPassword((prev) => ({
                            ...prev,
                            [item.key]: e.target.value,
                          }))
                        }
                        placeholder={`Enter ${item.label.toLowerCase()}`}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                      >
                        {showPassword ? (
                          <VisibilityOffOutlined sx={{ fontSize: 19 }} />
                        ) : (
                          <VisibilityOutlined sx={{ fontSize: 19 }} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-gray-400">
                Your new password should be strong and difficult to guess.
              </p>
            </>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <>
              <SectionHeading
                title="Notification Preferences"
                description="Choose how you would like to receive updates from us."
              />

              <div className="mb-5 flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                <NotificationsNoneRounded className="text-blue-600" sx={{ fontSize: 25 }} />
                <div>
                  <p className="text-sm font-semibold text-blue-900">
                    Stay informed
                  </p>
                  <p className="mt-1 text-xs text-blue-700">
                    Receive important updates about your electricity account.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-gray-400">
                    Notification channels
                  </p>

                  <Toggle
                    title="Email notifications"
                    description="Receive account updates and notifications through email."
                    checked={notifications.email}
                    onChange={(value) =>
                      setNotifications((prev) => ({ ...prev, email: value }))
                    }
                  />

                  <Toggle
                    title="SMS notifications"
                    description="Receive important account updates through SMS."
                    checked={notifications.sms}
                    onChange={(value) =>
                      setNotifications((prev) => ({ ...prev, sms: value }))
                    }
                  />
                </div>

                <div className="pt-4">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-gray-400">
                    Notification types
                  </p>

                  <Toggle
                    title="Transaction updates"
                    description="Get notified about successful and failed transactions."
                    checked={notifications.transactions}
                    onChange={(value) =>
                      setNotifications((prev) => ({
                        ...prev,
                        transactions: value,
                      }))
                    }
                  />

                  <Toggle
                    title="Bill reminders"
                    description="Receive reminders about available bills and payments."
                    checked={notifications.bills}
                    onChange={(value) =>
                      setNotifications((prev) => ({ ...prev, bills: value }))
                    }
                  />

                  <Toggle
                    title="Promotions and announcements"
                    description="Receive service announcements and promotional updates."
                    checked={notifications.promotions}
                    onChange={(value) =>
                      setNotifications((prev) => ({
                        ...prev,
                        promotions: value,
                      }))
                    }
                  />
                </div>
              </div>
            </>
          )}

          {/* PREFERENCES */}
          {activeTab === "preferences" && (
            <>
              <SectionHeading
                title="Preferences"
                description="Customize the way your customer portal looks and feels."
              />

              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Language
                  </label>

                  <select
                    value={preferences.language}
                    onChange={(e) =>
                      setPreferences((prev) => ({
                        ...prev,
                        language: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-400 sm:max-w-md"
                  >
                    <option>English</option>
                  </select>

                  <p className="mt-2 text-xs text-gray-400">
                    Choose your preferred display language.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-700">
                    Currency
                  </label>

                  <select
                    value={preferences.currency}
                    onChange={(e) =>
                      setPreferences((prev) => ({
                        ...prev,
                        currency: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-400 sm:max-w-md"
                  >
                    <option value="NGN">Nigerian Naira (₦)</option>
                  </select>

                  <p className="mt-2 text-xs text-gray-400">
                    Currency used when displaying payment amounts.
                  </p>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold text-gray-700">
                    Appearance
                  </label>

                  <div className="grid max-w-md grid-cols-2 gap-3">
                    {["Light", "Dark"].map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() =>
                          setPreferences((prev) => ({ ...prev, theme }))
                        }
                        className={`rounded-xl border p-4 text-left transition ${
                          preferences.theme === theme
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div
                          className={`mb-3 h-12 rounded-lg border ${
                            theme === "Light"
                              ? "border-gray-200 bg-white"
                              : "border-gray-700 bg-gray-800"
                          }`}
                        />

                        <p className={`text-xs font-bold ${
                          preferences.theme === theme
                            ? "text-blue-700"
                            : "text-gray-700"
                        }`}>
                          {theme} mode
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* SAVE AREA */}
          <div className="mt-8 border-t border-gray-100 pt-5">
            {message && (
              <div className="mb-4 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700">
                <InfoOutlined sx={{ fontSize: 17 }} />
                {message}
              </div>
            )}

            <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setMessage("")}
                className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D3C80] px-6 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-900 active:scale-[0.99]"
              >
                <SaveOutlined sx={{ fontSize: 17 }} />
                Save Changes
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER SECURITY NOTE */}
      <div className="flex items-center justify-center gap-2 py-2 text-center">
        <ShieldOutlined sx={{ fontSize: 16 }} className="text-gray-400" />
        <p className="text-[11px] text-gray-400">
          Your account information is private and should only be accessed by you.
        </p>
      </div>
    </main>
  );
}

