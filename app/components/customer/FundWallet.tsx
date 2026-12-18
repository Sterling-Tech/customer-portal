"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AddCardOutlinedIcon from "@mui/icons-material/AddCardOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import { WalletHistory } from "@/app/services/walletService";

interface FundWalletProps {
    balance: number;
    accountName: string;
    accountNumber: string;
    addedThisMonth: number;
    currency: string;

    topUps: WalletHistory[];

    onSetup?: () => void;

    onTopUp?: (data: {
        amount: number;
    }) => void | Promise<void>;

    onSendMoney?: (data: {
        recipientWalletId: string;
        amount: number;
    }) => void | Promise<void>;
}

type ActiveTab = "topup" | "transfer";

const presetAmounts = [1000, 2000, 5000, 10000, 20000];
export const getStatusStyles = (
    status: WalletHistory["status"]
) => {
    switch (status) {
        case "successful":
            return {
                badge: "bg-green-50 text-green-700",
                icon: "bg-green-50 text-green-600",
            };

        case "pending":
            return {
                badge: "bg-amber-50 text-amber-700",
                icon: "bg-amber-50 text-amber-600",
            };

        case "abandoned":
            return {
                badge: "bg-red-50 text-red-700",
                icon: "bg-red-50 text-red-600",
            };

        default:
            return {
                badge: "bg-gray-50 text-gray-700",
                icon: "bg-gray-50 text-gray-600",
            };
    }
};

// export default function FundWallet({
//     balance,
//     accountName,
//     accountNumber,
//     addedThisMonth,
//     topUps,
//     currency,
//     onSetup,
//     onTopUp,
//     onSendMoney,
// }: FundWalletProps) {
//     const router = useRouter();
//     const [activeTab, setActiveTab] = useState<ActiveTab>("topup");
//     const [amount, setAmount] = useState("");
//     const [recipientWalletId, setRecipientWalletId] = useState("");
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const numericAmount = Number(amount);

//     /* ---------------------------------------------
//      * Currency formatter
//      * --------------------------------------------- */

//     const formatCurrency = (value: number) => {
//         return new Intl.NumberFormat("en-NG", {
//             style: "currency",
//             currency,
//             maximumFractionDigits: 0,
//         }).format(value);
//     };
//     // date formatter
//     const formatDate = (date: string) => {
//         if (!date) return "-";

//         return new Intl.DateTimeFormat("en-NG", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric",
//             hour: "2-digit",
//             minute: "2-digit",
//         }).format(new Date(date));
//     };

//     const getAmount = (amount: string) => {
//         const value = Number(amount);

//         return Number.isFinite(value) ? value : 0;
//     };
    

//     const handleAmountChange = (
//         event: React.ChangeEvent<HTMLInputElement>
//     ) => {
//         const value = event.target.value;

//         if (/^\d*\.?\d{0,2}$/.test(value)) {
//             setAmount(value);
//             setError("");
//         }
//     };

//     /* ---------------------------------------------
//      * Preset amount
//      * --------------------------------------------- */

//     const handlePresetAmount = (value: number) => {
//         setAmount(value.toString());
//         setError("");
//     };

//     /* ---------------------------------------------
//      * Top up
//      * --------------------------------------------- */

//     const handleTopUp = async () => {
//         setError("");

//         if (!numericAmount || numericAmount <= 0) {
//             setError("Please enter a valid amount.");
//             return;
//         }

//         if (numericAmount < 100) {
//             setError("Minimum top-up amount is ₦100.");
//             return;
//         }

//         if (!onTopUp) {
//             setError(
//                 "Wallet funding service is not configured yet."
//             );
//             return;
//         }

//         try {
//             setLoading(true);

//             await onTopUp({
//                 amount: numericAmount,
//             });
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to fund your wallet. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     /* ---------------------------------------------
//      * Send money
//      * --------------------------------------------- */

//     const handleSendMoney = async () => {
//         setError("");

//         if (!recipientWalletId.trim()) {
//             setError("Please enter the recipient's wallet ID.");
//             return;
//         }

//         if (!numericAmount || numericAmount <= 0) {
//             setError("Please enter a valid amount.");
//             return;
//         }

//         if (numericAmount < 100) {
//             setError("Minimum transfer amount is ₦100.");
//             return;
//         }

//         if (!onSendMoney) {
//             setError("Transfer service is not configured yet.");
//             return;
//         }

//         try {
//             setLoading(true);

//             await onSendMoney({
//                 recipientWalletId: recipientWalletId.trim(),
//                 amount: numericAmount,
//             });

//             setAmount("");
//             setRecipientWalletId("");
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to send money. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     /* ---------------------------------------------
//      * Form validation
//      * --------------------------------------------- */

//     const topUpValid =
//         Number.isFinite(numericAmount) &&
//         numericAmount >= 100;

//     const transferValid =
//         recipientWalletId.trim().length > 0 &&
//         numericAmount >= 100;

//     const canSubmit =
//         activeTab === "topup"
//             ? topUpValid
//             : transferValid;



//     return (
//         <div className="min-h-screen">
//             {/* <div className="w-full space-y-5 px-4 py-4 sm:px-6 lg:py-2"> */}
//             <div className="w-full space-y-4 px-4 ">

//                 <div className="flex items-center justify-between gap-3 bg-white/50 px-4 py-1 shadow-sm lg:rounded-md">
//                     <div className="flex min-w-0 items-center gap-4">

//                         {/* Back */}
//                         <button
//                             type="button"
//                             onClick={() => router.back()}
//                             aria-label="Go back"
//                             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:bg-gray-50"
//                         >
//                             <ArrowBackRoundedIcon />
//                         </button>

//                         {/* Title */}
//                         <div className="min-w-0">
//                             <h1 className="truncate text-lg font-bold tracking-tight text-[#172033] sm:text-2xl">
//                                 Fund wallet
//                             </h1>

//                             <p className="mt-1 text-sm text-gray-500 sm:text-base">
                               
//                                 Add money to your wallet
//                             </p>
//                         </div>
//                     </div>

//                     {/* History */}
//                     <button
//                         type="button"
//                         aria-label="Transaction history"
//                         onClick={() =>
//                             router.push("/customer/transactions")
//                         }
//                         className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-indigo-500 shadow-sm transition hover:bg-indigo-50"
//                     >
//                         <AccessTimeOutlinedIcon />
//                     </button>
//                 </div>

//                 {/* =====================================================
//             WALLET CARD
//         ====================================================== */}

//                 <section className="relative overflow-hidden rounded-[20px] bg-blue-800 p-5 text-white shadow sm:p-6">

//                     {/* Header */}
//                     <div className="flex items-center justify-between">
//                         <p className="text-sm font-semibold text-white/80 sm:text-base">
//                             Wallet balance
//                         </p>

//                         <button
//                             type="button"
//                             onClick={onSetup}
//                             className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
//                         >
//                             <AccountBalanceWalletOutlinedIcon
//                                 sx={{ fontSize: 17 }}
//                             />

//                             Set up
//                         </button>
//                     </div>

//                     {/* Balance */}
//                     <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-3xl">
//                         {formatCurrency(balance)}
//                     </h2>

//                     {/* Account */}
//                     <div className="mt-4">
//                         <p className="text-sm text-white/80">
//                             {accountName} · A/C
//                         </p>

//                         <p className="text-sm tracking-wide text-white/80">
//                             {accountNumber}
//                         </p>
//                     </div>

//                     {/* Divider */}
//                     <div className="my-5 h-px bg-white/10" />

//                     {/* Stats */}
//                     <div className="grid grid-cols-3 divide-x divide-white/10">

//                         {/* Added */}
//                         <div className="min-w-0 pr-3">
//                             <p className="truncate text-base font-semibold sm:text-lg">
//                                 {formatCurrency(addedThisMonth)}
//                             </p>

//                             <p className="mt-1 truncate text-xs text-white/80 sm:text-sm">
//                                 Added this month
//                             </p>
//                         </div>

//                         {/* Top ups */}
//                         <div className="min-w-0 px-3">
//                             <p className="text-base font-semibold sm:text-lg">
//                                 {topUps.filter((topUp) => topUp.status === "successful").length}
//                             </p>
//                             <p className="mt-1 truncate text-xs text-white/80 sm:text-sm">
//                                 Successfull top-ups
//                             </p>
//                         </div>

//                         {/* Currency */}
//                         <div className="min-w-0 pl-3">
//                             <p className="text-base font-semibold sm:text-lg">
//                                 {currency}
//                             </p>

//                             <p className="mt-1 text-xs text-white/80 sm:text-sm">
//                                 Currency
//                             </p>
//                         </div>
//                     </div>
//                 </section>

//                 {/* =====================================================
//             FORM CARD
//         ====================================================== */}

//                 <section className="rounded-[20px] border border-gray-200/70 bg-white p-3 shadow sm:p-4">

//                     <div className="mb-6 grid grid-cols-1 rounded-xl bg-[#EDF1FA] p-1.5">

//                         {/* Top Up */}
//                         <button
//                             type="button"
//                             // onClick={() => handleTabChange("topup")}
//                             className="rounded-lg px-3 py-2 text-sm font-semibold transition-all sm:text-base
//                                 bg-white text-indigo-600 shadow-sm hover:text-gray-800"
//                         >
//                             Top up my wallet
//                         </button>
//                     </div>

//                     {/* =================================================
//               TOP UP CONTENT
//           ================================================== */}


//                     <>
//                         {/* Title */}
//                         <div className="mb-5 flex items-center gap-3">
//                             <PaymentsOutlinedIcon
//                                 className="text-indigo-500"
//                                 sx={{ fontSize: 24 }}
//                             />

//                             <h2 className="text-xl font-bold text-[#172033]">
//                                 How much?
//                             </h2>
//                         </div>

//                         {/* Amount label */}
//                         <label
//                             htmlFor="wallet-amount"
//                             className="mb-2 block text-sm font-medium text-gray-500 sm:text-base"
//                         >
//                             Amount
//                         </label>

//                         {/* Amount input */}
//                         <div className="flex h-[52px] items-center gap-2 rounded-2xl border border-gray-100 bg-[#F6F8FC] px-4 transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 sm:px-5">

//                             <span className="text-2xl font-semibold text-gray-500 sm:text-2xl">
//                                 ₦
//                             </span>

//                             <input
//                                 id="wallet-amount"
//                                 type="number"
//                                 min="100"
//                                 step="0.01"
//                                 inputMode="decimal"
//                                 placeholder="0"
//                                 value={amount}
//                                 onChange={handleAmountChange}
//                                 className="h-full w-full min-w-0 bg-transparent text-xl font-bold text-gray-700 outline-none placeholder:text-gray-400 sm:text-3xl"
//                             />
//                         </div>

//                         {/* Presets */}
//                         <div className="mt-4 flex flex-wrap gap-2.5">
//                             {presetAmounts.map((value) => {
//                                 const selected =
//                                     numericAmount === value;

//                                 return (
//                                     <button
//                                         key={value}
//                                         type="button"
//                                         onClick={() =>
//                                             handlePresetAmount(value)
//                                         }
//                                         className={`rounded-full border px-3 py-2 text-sm font-semibold transition sm:text-base ${selected
//                                             ? "border-indigo-400 bg-indigo-50 text-indigo-600"
//                                             : "border-gray-200 bg-white text-gray-700 hover:border-indigo-300 hover:bg-indigo-50"
//                                             }`}
//                                     >
//                                         {formatCurrency(value)}
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </>


//                     {/* Error */}
//                     {error && (
//                         <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
//                             {error}
//                         </div>
//                     )}
//                 </section>



//                 {/* =====================================================
//             ACTION BUTTON
//         ====================================================== */}

//                 <button
//                     type="button"
//                     disabled={!canSubmit || loading}
//                     onClick={
//                         handleTopUp
//                     }

//                     className="flex min-h-[42px] w-full items-center justify-center gap-3 rounded-2xl bg-indigo-500 px-5 py-4 text-lg font-bold text-white shadow transition hover:bg-indigo-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-indigo-300 disabled:text-white/80"
//                 >
//                     {loading ? (
//                         <>
//                             <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/80 border-t-white">

//                             </span>
//                         </>                  
//                     ) : (
//                         <>
//                             <AddCardOutlinedIcon />

//                             Add money
//                         </>
//                     )}
//                 </button>

//                 {/* RECENT TOP UPS */}

//                 <section className="overflow-hidden rounded-[20px] border border-gray-200/70 bg-white shadow">

//                     {/* Header */}
//                     <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-5 sm:px-6">

//                         <div className="flex items-center gap-3">
//                             <ElectricBoltRoundedIcon
//                                 className="text-indigo-500"
//                                 sx={{ fontSize: 22 }}
//                             />

//                             <div>
//                                 <h2 className="text-lg font-bold text-[#172033] sm:text-xl">
//                                     Recent top ups
//                                 </h2>

//                                 <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
//                                     Your wallet funding history
//                                 </p>
//                             </div>
//                         </div>

//                         {topUps.length > 0 && (
//                             <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
//                                 {topUps.length}
//                             </span>
//                         )}
//                     </div>

//                     {/* Empty state */}
//                     {topUps.length === 0 ? (
//                         <div className="flex min-h-[180px] flex-col items-center justify-center px-5 py-8 text-center">

//                             <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-gray-500">
//                                 <AccountBalanceWalletOutlinedIcon
//                                     sx={{ fontSize: 30 }}
//                                 />
//                             </div>

//                             <h3 className="text-base font-semibold text-gray-800">
//                                 No top ups yet
//                             </h3>

//                             <p className="mt-1 max-w-xs text-sm text-gray-500">
//                                 Your wallet funding transactions will appear here.
//                             </p>
//                         </div>
//                     ) : (
//                         <div className="divide-y divide-gray-100">
//                             {topUps.map((topUp) => {
//                                 const amount = getAmount(topUp.amount);

//                                 const statusStyles =
//                                     getStatusStyles(topUp.status);

//                                 return (
//                                     <div
//                                         key={topUp.reference}
//                                         className="flex flex-col gap-4 px-5 py-5 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
//                                     >
//                                         <div className="flex min-w-0 items-center gap-4">

//                                             <div
//                                                 className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${statusStyles.icon}`}
//                                             >
//                                                 <AddCardOutlinedIcon
//                                                     sx={{ fontSize: 21 }}
//                                                 />
//                                             </div>

//                                             <div className="min-w-0">

//                                                 <div className="flex flex-wrap items-center gap-2">
//                                                     <p className="font-semibold text-gray-800">
//                                                         Wallet top up
//                                                     </p>

//                                                     <span
//                                                         className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${statusStyles.badge}`}
//                                                     >
//                                                         {topUp.status}
//                                                     </span>
//                                                 </div>

//                                                 <p className="mt-1 truncate text-xs text-gray-500">
//                                                     Ref: {topUp.reference}
//                                                 </p>

//                                                 {topUp.detail && (
//                                                     <p className="mt-1 text-xs text-gray-400">
//                                                         {topUp.detail}
//                                                     </p>
//                                                 )}

//                                                 <p className="mt-1 text-xs text-gray-400">
//                                                     {formatDate(
//                                                         topUp.completed_at ||
//                                                         topUp.created_at
//                                                     )}
//                                                 </p>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-center justify-between gap-4 sm:block sm:text-right">

//                                             <p className="text-lg font-bold text-gray-900">
//                                                 {formatCurrency(amount)}
//                                             </p>

//                                             <p className="mt-1 text-xs capitalize text-gray-400">
//                                                 {topUp.provider}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     )}
//                 </section>
//             </div>
//         </div>
//     );
// }


export default function FundWallet({
    balance,
    accountName,
    accountNumber,
    addedThisMonth,
    topUps,
    currency,
    onSetup,
    onTopUp,
}: FundWalletProps) {
    const router = useRouter();

    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const numericAmount = Number(amount);

    /* ---------------------------------------------
     * Currency formatter
     * --------------------------------------------- */

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency,
            maximumFractionDigits: 0,
        }).format(value);

    const getCurrencySymbol = () => {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency,
            maximumFractionDigits: 0,
        })
            .formatToParts(0)
            .find((part) => part.type === "currency")?.value || currency;
    };

    const formatDate = (date: string) => {
        if (!date) return "-";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "-";

        return new Intl.DateTimeFormat("en-NG", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }).format(parsedDate);
    };

    const getAmount = (value: string) => {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : 0;
    };

    /* ---------------------------------------------
     * Amount handlers
     * --------------------------------------------- */

    const handleAmountChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const value = event.target.value;

        if (/^\d*\.?\d{0,2}$/.test(value)) {
            setAmount(value);
            setError("");
        }
    };

    const handlePresetAmount = (value: number) => {
        setAmount(value.toString());
        setError("");
    };

    /* ---------------------------------------------
     * Top up wallet
     * --------------------------------------------- */

    const handleTopUp = async () => {
        setError("");

        if (!numericAmount || !Number.isFinite(numericAmount)) {
            setError("Please enter a valid amount.");
            return;
        }

        if (numericAmount < 100) {
            setError(`Minimum top-up amount is ${formatCurrency(100)}.`);
            return;
        }

        if (!onTopUp) {
            setError("Wallet funding service is not configured yet.");
            return;
        }

        try {
            setLoading(true);

            await onTopUp({
                amount: numericAmount,
            });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to fund your wallet. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const canSubmit =
        Number.isFinite(numericAmount) &&
        numericAmount >= 100;

    const successfulTopUps = topUps.filter(
        (topUp) => topUp.status === "successful"
    ).length;

    return (
        <div className="min-h-screen bg-[#F5F7FB]">
            <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-5 sm:px-6 lg:px-8">

                {/* =========================================
                    PAGE HEADER
                ========================================== */}

                <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            aria-label="Go back"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                            <ArrowBackRoundedIcon />
                        </button>

                        <div className="min-w-0">
                            <h1 className="text-xl font-bold tracking-tight text-[#172033] sm:text-2xl">
                                Fund wallet
                            </h1>

                            <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                                Add money to your wallet securely.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            router.push("/customer/transactions")
                        }
                        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:px-4"
                    >
                        <AccessTimeOutlinedIcon sx={{ fontSize: 19 }} />
                        <span className="hidden sm:inline">
                            History
                        </span>
                    </button>
                </div>

                {/* =========================================
                    WALLET OVERVIEW
                ========================================== */}

                <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">

                    {/* Main wallet card */}

                    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#142D68] via-[#17469B] to-[#2563C7] p-6 text-white shadow-lg shadow-blue-900/10 sm:p-8 lg:col-span-3">

                        {/* Decorative background */}

                        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />

                        <div className="pointer-events-none absolute -bottom-24 right-28 h-52 w-52 rounded-full bg-blue-400/10 blur-2xl" />

                        <div className="relative z-10">

                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                                    <AccountBalanceWalletOutlinedIcon
                                        sx={{ fontSize: 20 }}
                                    />
                                    Wallet balance
                                </div>

                                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-50">
                                    {currency}
                                </span>
                            </div>

                            <div className="mt-5">
                                <p className="text-xs font-medium text-blue-100/80">
                                    Available balance
                                </p>

                                <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                                    {formatCurrency(balance)}
                                </h2>
                            </div>

                            <div className="mt-7 flex flex-wrap items-end justify-between gap-5">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-blue-100/70">
                                        Wallet account
                                    </p>

                                    <p className="mt-1 truncate text-sm font-semibold sm:text-base">
                                        {accountName || "Wallet account"}
                                    </p>

                                    <p className="mt-1 text-xs tracking-wider text-blue-100/80">
                                        {accountNumber || "Account number unavailable"}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={onSetup}
                                    className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:text-sm"
                                >
                                    <AccountBalanceWalletOutlinedIcon
                                        sx={{ fontSize: 18 }}
                                    />
                                    Manage wallet
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Wallet statistics */}

                    <div className="grid grid-cols-2 gap-4 lg:col-span-2 lg:grid-cols-1">

                        <div className="flex flex-col justify-between rounded-[22px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                    <PaymentsOutlinedIcon />
                                </div>

                                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-xs">
                                    This month
                                </span>
                            </div>

                            <div className="mt-4">
                                <p className="text-xs font-medium text-gray-500 sm:text-sm">
                                    Total added
                                </p>

                                <h3 className="mt-1 text-lg font-bold tracking-tight text-gray-900 sm:text-2xl">
                                    {formatCurrency(addedThisMonth)}
                                </h3>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between rounded-[22px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <ElectricBoltRoundedIcon />
                                </div>

                                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-xs">
                                    All time
                                </span>
                            </div>

                            <div className="mt-4">
                                <p className="text-xs font-medium text-gray-500 sm:text-sm">
                                    Successful top-ups
                                </p>

                                <h3 className="mt-1 text-lg font-bold tracking-tight text-gray-900 sm:text-2xl">
                                    {successfulTopUps}
                                </h3>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================
                    FUND WALLET FORM
                ========================================== */}

                <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">

                    <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-sm lg:col-span-2">

                        {/* Form heading */}

                        <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <AddCardOutlinedIcon
                                        sx={{ fontSize: 23 }}
                                    />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-[#172033] sm:text-xl">
                                        Add money to wallet
                                    </h2>

                                    <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                                        Choose an amount to fund your wallet.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 p-5 sm:p-7">

                            {/* Amount input */}

                            <div>
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <label
                                        htmlFor="wallet-amount"
                                        className="text-sm font-semibold text-gray-700"
                                    >
                                        Enter amount
                                    </label>

                                    <span className="text-xs text-gray-400">
                                        Minimum {formatCurrency(100)}
                                    </span>
                                </div>

                                <div className="group flex h-[76px] items-center gap-3 rounded-2xl border border-gray-200 bg-[#F8FAFD] px-5 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50">
                                    <span className="text-2xl font-bold text-gray-400">
                                        {getCurrencySymbol()}
                                    </span>

                                    <input
                                        id="wallet-amount"
                                        type="number"
                                        min="100"
                                        step="0.01"
                                        inputMode="decimal"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={handleAmountChange}
                                        className="h-full w-full min-w-0 bg-transparent text-3xl font-bold tracking-tight text-gray-900 outline-none placeholder:text-gray-300 sm:text-4xl"
                                    />
                                </div>
                            </div>

                            {/* Preset amounts */}

                            <div>
                                <p className="mb-3 text-sm font-semibold text-gray-700">
                                    Quick select
                                </p>

                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                                    {presetAmounts.map((value) => {
                                        const selected =
                                            numericAmount === value;

                                        return (
                                            <button
                                                key={value}
                                                type="button"
                                                onClick={() =>
                                                    handlePresetAmount(value)
                                                }
                                                className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                                                    selected
                                                        ? "border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                                                        : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                                }`}
                                            >
                                                {formatCurrency(value)}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Error message */}

                            {error && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600"
                                >
                                    <span className="mt-0.5 font-bold">
                                        !
                                    </span>

                                    <p>{error}</p>
                                </div>
                            )}

                            {/* Submit button */}

                            <button
                                type="button"
                                disabled={!canSubmit || loading}
                                onClick={handleTopUp}
                                className="flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[#2457C5] px-5 py-4 text-base font-bold text-white shadow-lg shadow-blue-900/10 transition hover:bg-[#1949AE] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
                            >
                                {loading ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <AddCardOutlinedIcon />
                                        Add money to wallet
                                    </>
                                )}
                            </button>

                            <div className="flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                                <span className="text-emerald-600">
                                    <AccountBalanceWalletOutlinedIcon
                                        sx={{ fontSize: 16 }}
                                    />
                                </span>

                                Your wallet funding is processed securely.
                            </div>
                        </div>
                    </div>

                    {/* Right information panel */}

                    <div className="space-y-5">

                        {/* Summary */}

                        <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                            <h3 className="text-base font-bold text-gray-900">
                                Funding summary
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Review your wallet funding details.
                            </p>

                            <div className="my-5 border-t border-dashed border-gray-200" />

                            <div className="space-y-4">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-500">
                                        Amount
                                    </span>

                                    <span className="text-sm font-semibold text-gray-900">
                                        {formatCurrency(
                                            Number.isFinite(numericAmount)
                                                ? numericAmount
                                                : 0
                                        )}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-500">
                                        Transaction fee
                                    </span>

                                    <span className="text-sm font-semibold text-emerald-600">
                                        Calculated at checkout
                                    </span>
                                </div>

                                <div className="border-t border-gray-100 pt-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-sm font-semibold text-gray-700">
                                            Selected amount
                                        </span>

                                        <span className="text-lg font-bold text-blue-700">
                                            {formatCurrency(
                                                Number.isFinite(numericAmount)
                                                    ? numericAmount
                                                    : 0
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Security information */}

                        <div className="rounded-[24px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                                <AccountBalanceWalletOutlinedIcon
                                    sx={{ fontSize: 23 }}
                                />
                            </div>

                            <h3 className="mt-4 text-base font-bold text-gray-900">
                                Secure wallet funding
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Your wallet transactions are handled through
                                our secure payment process. Always confirm
                                your funding details before proceeding.
                            </p>

                            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-700">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                Secure payment experience
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================
                    RECENT TOP UPS
                ========================================== */}

                <section className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-sm">

                    {/* History header */}

                    <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <ElectricBoltRoundedIcon
                                    sx={{ fontSize: 23 }}
                                />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#172033]">
                                    Recent top-ups
                                </h2>

                                <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                                    Your wallet funding activity.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                router.push("/customer/transactions")
                            }
                            className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-blue-800 sm:text-sm"
                        >
                            View all
                        </button>
                    </div>

                    {/* Empty state */}

                    {topUps.length === 0 ? (
                        <div className="flex min-h-[230px] flex-col items-center justify-center px-5 py-10 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                                <AccountBalanceWalletOutlinedIcon
                                    sx={{ fontSize: 32 }}
                                />
                            </div>

                            <h3 className="mt-4 text-base font-bold text-gray-800">
                                No wallet activity yet
                            </h3>

                            <p className="mt-1 max-w-sm text-sm leading-6 text-gray-500">
                                Your wallet funding transactions will appear
                                here once you make your first top-up.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Desktop table */}

                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left">
                                    <thead className="bg-[#F8FAFD]">
                                        <tr>
                                            <th className="px-7 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Transaction
                                            </th>

                                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Reference
                                            </th>

                                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Date
                                            </th>

                                            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Status
                                            </th>

                                            <th className="px-7 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Amount
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {topUps.map((topUp) => {
                                            const value = getAmount(topUp.amount);
                                            const statusStyles =
                                                getStatusStyles(topUp.status);

                                            return (
                                                <tr
                                                    key={topUp.reference}
                                                    className="transition hover:bg-gray-50"
                                                >
                                                    <td className="px-7 py-5">
                                                        <div className="flex items-center gap-3">
                                                            <div
                                                                className={`flex h-10 w-10 items-center justify-center rounded-xl ${statusStyles.icon}`}
                                                            >
                                                                <AddCardOutlinedIcon
                                                                    sx={{ fontSize: 20 }}
                                                                />
                                                            </div>

                                                            <div>
                                                                <p className="text-sm font-semibold text-gray-800">
                                                                    Wallet top-up
                                                                </p>

                                                                <p className="mt-1 text-xs text-gray-400">
                                                                    {topUp.provider}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-5 py-5">
                                                        <p className="max-w-[180px] truncate text-xs font-medium text-gray-600">
                                                            {topUp.reference}
                                                        </p>

                                                        {topUp.detail && (
                                                            <p className="mt-1 max-w-[180px] truncate text-xs text-gray-400">
                                                                {topUp.detail}
                                                            </p>
                                                        )}
                                                    </td>

                                                    <td className="whitespace-nowrap px-5 py-5 text-xs text-gray-500">
                                                        {formatDate(
                                                            topUp.completed_at ||
                                                            topUp.created_at
                                                        )}
                                                    </td>

                                                    <td className="px-5 py-5">
                                                        <span
                                                            className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize ${statusStyles.badge}`}
                                                        >
                                                            {topUp.status}
                                                        </span>
                                                    </td>

                                                    <td className="whitespace-nowrap px-7 py-5 text-right text-sm font-bold text-gray-900">
                                                        {formatCurrency(value)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile transaction list */}

                            <div className="divide-y divide-gray-100 md:hidden">
                                {topUps.map((topUp) => {
                                    const value = getAmount(topUp.amount);
                                    const statusStyles =
                                        getStatusStyles(topUp.status);

                                    return (
                                        <div
                                            key={topUp.reference}
                                            className="space-y-3 p-5"
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <div
                                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${statusStyles.icon}`}
                                                    >
                                                        <AddCardOutlinedIcon
                                                            sx={{ fontSize: 20 }}
                                                        />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="text-sm font-semibold text-gray-800">
                                                            Wallet top-up
                                                        </p>

                                                        <p className="mt-1 truncate text-xs text-gray-400">
                                                            {topUp.provider}
                                                        </p>
                                                    </div>
                                                </div>

                                                <p className="shrink-0 text-base font-bold text-gray-900">
                                                    {formatCurrency(value)}
                                                </p>
                                            </div>

                                            <div className="flex flex-wrap items-center justify-between gap-2 pl-[52px]">
                                                <span className="max-w-[160px] truncate text-xs text-gray-400">
                                                    Ref: {topUp.reference}
                                                </span>

                                                <span
                                                    className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${statusStyles.badge}`}
                                                >
                                                    {topUp.status}
                                                </span>
                                            </div>

                                            <p className="pl-[52px] text-xs text-gray-400">
                                                {formatDate(
                                                    topUp.completed_at ||
                                                    topUp.created_at
                                                )}
                                            </p>

                                            {topUp.detail && (
                                                <p className="pl-[52px] text-xs text-gray-400">
                                                    {topUp.detail}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </section>
            </div>
        </div>
    );
}
