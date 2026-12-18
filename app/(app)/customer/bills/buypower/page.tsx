
"use client";

import { useEffect, useState } from "react";

import {
  ArrowBack,
  Add,
  Bolt,
  AccountBalanceWalletOutlined,
  CreditCardOutlined,
  Close,
  FlashOn,
  ErrorOutlined,
  CheckCircleOutlined,
  ElectricMeterOutlined,
  Refresh,
  Person2Outlined,
} from "@mui/icons-material";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  CircularProgress,
} from "@mui/material";

import { useRouter } from "next/navigation";

import { AccountResponse, getAccountDetails } from "@/app/services/accountService";
import {
  getQuote,
  vend,
  getVend,
  type Quote,
  type VendResponse,
} from "@/app/services/vendService";

type PaymentTab = "buy" | "arrears";

type PaymentStatus =
  | "idle"
  | "quoting"
  | "ready"
  | "processing"
  | "success"
  | "failed";

const PRESET_AMOUNTS = [
  1000,
  2000,
  5000,
  10000,
  20000,
];

const POLL_INTERVAL = 2000;
const MAX_POLL_ATTEMPTS = 30;

// export default function BuyPower() {
//   const router = useRouter();

//   const [accountDetails, setAccountDetails] = useState<AccountResponse | null>(null);

//   const [activeTab, setActiveTab] = useState<PaymentTab>("buy");
//   const [amount, setAmount] = useState("1000");
//   const [paymentMethod, setPaymentMethod] = useState("wallet");

//   const [quote, setQuote] = useState<Quote | null>(null);
//   const [quoteLoading, setQuoteLoading] = useState(false);
//   const [quoteError, setQuoteError] = useState("");
//   const [quoteModalOpen, setQuoteModalOpen] = useState(false);
//   const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("idle");
//   const [paymentError, setPaymentError] = useState("");
//   const [transaction, setTransaction] = useState<VendResponse | null>(null);

//   const [loadingAccount, setLoadingAccount] = useState(true);

//   const loadAccount = async () => {
//     try {
//       setLoadingAccount(true);

//       const response = await getAccountDetails();
//       setAccountDetails(response);
//     } catch (error) {
//       console.error("Account information not found:", error);
//     } finally {
//       setLoadingAccount(false);
//     }
//   };

//   useEffect(() => {
//     loadAccount();
//   }, []);


//   const formatAmount = (
//     value: string | number
//   ) => {
//     const number = Number(value || 0);
//     return number.toLocaleString("en-NG");
//   };

//   const handleAmountChange = (
//     value: string
//   ) => {
//     const numericValue =
//       value.replace(/\D/g, "");

//     setAmount(numericValue);
//     setQuote(null);
//     setQuoteError("");
//     setPaymentError("");
//     setPaymentStatus("idle");
//   };

//   const pollVendStatus = async (
//     reference: string
//   ) => {
//     for (
//       let attempt = 0;
//       attempt < MAX_POLL_ATTEMPTS;
//       attempt++
//     ) {
//       try {
//         const response = await getVend(reference);

//         console.log(
//           `VEND STATUS ATTEMPT ${attempt + 1}:`,
//           response
//         );

//         setTransaction(response);

//         if (response.status === "successful") {
//           setPaymentStatus("success");

//           // Refresh wallet balance
//           await loadAccount();

//           return;
//         }

//         if (
//           response.status === "failed" ||
//           response.status === "reversed"
//         ) {
//           setPaymentStatus("failed");

//           setPaymentError(
//             response.status === "reversed"
//               ? "Your payment was reversed and the amount has been returned to your wallet."
//               : "Your electricity payment could not be completed. If your wallet was debited, the amount will be returned automatically."
//           );

//           // Refresh balance because the backend may have
//           // returned the money.
//           await loadAccount();

//           return;
//         }

//         // Still pending
//         await new Promise((resolve) =>
//           setTimeout(resolve, POLL_INTERVAL)
//         );
//       } catch (error) {
//         console.error(
//           "Error checking vend status:",
//           error
//         );

//         // Don't immediately fail the transaction.
//         await new Promise((resolve) =>
//           setTimeout(resolve, POLL_INTERVAL)
//         );
//       }
//     }

//     // We reached the maximum polling attempts.
//     setPaymentStatus("failed");

//     setPaymentError(
//       "Your payment is still being processed. Please check your transaction history shortly."
//     );
//   };

//   const handlePayment = async () => {
//     setPaymentError("");
//     setQuoteError("");

//     const numericAmount = Number(amount);

//     if (!numericAmount || numericAmount <= 0) {
//       setPaymentError("Please enter a valid amount.");
//       return;
//     }

//     if (numericAmount < 100) {
//       setPaymentError("Minimum payment amount is ₦100.");
//       return;
//     }

//     if (numericAmount > Number(accountDetails?.wallet.balance ?? 0)) {
//       setPaymentError("Insufficient wallet balance.");
//       return;
//     }

//     try {
//       setQuoteLoading(true);
//       setPaymentStatus("quoting");

//       const response = await getQuote(amount);

//       console.log("VEND QUOTE:", response);

//       setQuote(response);
//       // Open confirmation modal.
//       // DO NOT call vend() here.
//       setQuoteModalOpen(true);

//       setPaymentStatus("ready");
//     } catch (error) {
//       console.error("Failed to get vend quote:", error);

//       setQuoteError(
//         error instanceof Error
//           ? error.message
//           : "Unable to calculate your payment. Please try again."
//       );

//       setPaymentStatus("idle");
//     } finally {
//       setQuoteLoading(false);
//     }
//   };

//   const handleConfirmPayment = async () => {
//     if (!quote) {
//       setPaymentError("Payment quote is unavailable.");
//       return;
//     }

//     try {
//       setPaymentError("");
//       setPaymentStatus("processing");

//       const response = await vend({
//         amount,
//       });

//       console.log("VEND CREATED:", response);

//       setTransaction(response);

//       // Close confirmation dialog
//       setQuoteModalOpen(false);

//       // Backend says POST normally returns pending.
//       // Poll until successful/failed/reversed.
//       await pollVendStatus(
//         response.transaction_reference
//       );
//     } catch (error) {
//       console.error("Vend failed:", error);

//       setQuoteModalOpen(false);

//       setPaymentStatus("failed");

//       setPaymentError(
//         error instanceof Error
//           ? error.message
//           : "Payment failed. Please try again."
//       );
//     }
//   };

//   // reset payment
//   const handleNewPayment = () => {
//     setQuote(null);
//     setTransaction(null);
//     setPaymentError("");
//     setQuoteError("");
//     setPaymentStatus("idle");
//     setAmount("1000");
//   };

//   if (loadingAccount) {
//     return (
//       <div className="flex min-h-[400px] items-center justify-center">
//         <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-indigo-500" />
//       </div>
//     );
//   }

//   if (
//     paymentStatus === "success" &&
//     transaction
//   ) {
//     return (
//       <main className="min-h-screen bg-[#f6f7fb]">
//         <header className="sticky top-0 z-20 flex h-[54px] items-center justify-center border-b border-gray-100 bg-white px-4">
//           <button
//             type="button"
//             onClick={() => router.back()}
//             className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full text-[#1e293b] hover:bg-gray-100"
//           >
//             <ArrowBack fontSize="small" />
//           </button>

//           <h1 className="text-[16px] font-bold text-[#1e293b]">
//             Payment successful
//           </h1>
//         </header>

//         <div className="mx-auto max-w-lg px-4 py-8">
//           <section className="rounded-[24px] bg-white p-6 text-center shadow-sm">

//             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
//               <CheckCircleOutlined
//                 sx={{ fontSize: 50 }}
//               />
//             </div>

//             <h2 className="mt-5 text-2xl font-bold text-[#1e293b]">
//               Payment successful
//             </h2>

//             <p className="mt-2 text-sm text-gray-500">
//               Your electricity payment of{" "}
//               <strong>
//                 ₦{formatAmount(
//                   transaction.amount
//                 )}
//               </strong>{" "}
//               was completed successfully.
//             </p>

//             {transaction.token && (
//               <div className="mt-6 rounded-2xl bg-[#f6f7fb] p-4">
//                 <p className="text-xs font-medium text-gray-500">
//                   Electricity token
//                 </p>

//                 <p className="mt-2 break-all text-xl font-bold tracking-wide text-[#1e293b]">
//                   {transaction.token}
//                 </p>
//               </div>
//             )}

//             {transaction.units && (
//               <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-100 px-4 py-3">
//                 <span className="text-sm text-gray-500">
//                   Units
//                 </span>

//                 <span className="font-bold text-[#1e293b]">
//                   {transaction.units}
//                 </span>
//               </div>
//             )}

//             {transaction.debt && (
//               <div className="mt-2 flex items-center justify-between rounded-xl border border-gray-100 px-4 py-3">
//                 <span className="text-sm text-gray-500">
//                   Debt paid
//                 </span>

//                 <span className="font-bold text-[#1e293b]">
//                   ₦{formatAmount(
//                     transaction.debt
//                   )}
//                 </span>
//               </div>
//             )}

//             <p className="mt-5 text-xs text-gray-400">
//               Reference
//             </p>

//             <p className="mt-1 break-all text-xs font-medium text-gray-600">
//               {transaction.transaction_reference}
//             </p>

//             <div className="mt-6 space-y-3">
//               <button
//                 type="button"
//                 onClick={() =>
//                   router.push(
//                     "/customer/transactions"
//                   )
//                 }
//                 className="flex h-12 w-full items-center justify-center rounded-xl bg-[#6175f5] text-sm font-semibold text-white hover:bg-[#4f63e6]"
//               >
//                 View transactions
//               </button>

//               <button
//                 type="button"
//                 onClick={handleNewPayment}
//                 className="flex h-12 w-full items-center justify-center rounded-xl border border-gray-200 bg-white text-sm font-semibold text-[#1e293b] hover:bg-gray-50"
//               >
//                 Make another payment
//               </button>
//             </div>
//           </section>
//         </div>
//       </main>
//     );
//   }

//   const meterTypeLabel =
//   typeof accountDetails?.meta?.metering_type === "string"
//     ? accountDetails.meta.metering_type
//     : accountDetails?.meta?.metering_type?.name ?? "Meter type not set";

//   /* =========================================================
//      MAIN UI
//   ========================================================= */

//   return (
//     <main className="min-h-screen bg-[#f6f7fb]">

//       {/* HEADER */}

//       <header className="sticky top-0 z-20 flex h-[54px] items-center justify-center border-b border-gray-100 bg-white px-4">

//         <button
//           type="button"
//           onClick={() => router.back()}
//           className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full text-[#1e293b] transition hover:bg-gray-100"
//         >
//           <ArrowBack fontSize="small" />
//         </button>

//         <h1 className="text-[16px] font-bold text-[#1e293b]">
//           {/* {activeTab === "buy"
//             ? "Pay electricity"
//             : "Clear arrears"} */}
//           Pay electricity
//         </h1>
//       </header>

//       <div className="mx-auto w-full space-y-3 px-3 pb-6 pt-3">

//         {/* WALLET */}

//         <section className="flex min-h-[84px] items-center justify-between gap-3 rounded-[18px] border border-[#edf0f5] bg-white px-3 py-3">

//           <div className="flex min-w-0 items-center gap-3">

//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#eef0ff] text-[#6376f5]">
//               <AccountBalanceWalletOutlined
//                 sx={{ fontSize: 25 }}
//               />
//             </div>

//             <div className="min-w-0">

//               <p className="truncate text-[12px] font-medium text-[#718096]">
//                 Wallet balance
//               </p>

//               <h2 className="mt-1 text-[21px] font-bold leading-6 text-[#1e293b]">
//                 ₦{formatAmount(
//                   accountDetails?.wallet?.balance ?? "0"
//                 )}
//               </h2>

//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() =>
//               router.push(
//                 "/customer/wallet/fund"
//               )
//             }
//             className="flex h-10 shrink-0 items-center justify-center gap-1 rounded-[13px] bg-[#6175f5] px-3 text-[12px] font-semibold text-white transition hover:bg-[#4f63e6]"
//           >
//             <Add sx={{ fontSize: 16 }} />
//             Top up
//           </button>
//         </section>

//         {/* FORM */}

//         <section className="rounded-[19px] border border-[#edf0f5] bg-white px-3.5 py-3">

//           <section>
//             <h3 className="mb-2 text-[14px] font-semibold text-[#1e293b]">
//               Paying to account
//             </h3>
//             <div>
//               <div className="flex items-center justify-between gap-2">
//                 <div className="flex items-center gap-5 rounded-[13px] px-3 py-2">
//                   <Person2Outlined
//                     sx={{ fontSize: 30 }}
//                     className="text-blue-800 bg-blue-100 rounded-full p-[3px]"
//                   />
//                   <div>
//                     <p className="text-[14px] font-medium text-[#1e293b]">
//                       {accountDetails?.personal?.name || "John Doe"}
//                     </p>
//                     <p className="text-[12px] text-[#64748b]">
//                       {accountDetails?.personal?.account_number || "Account number not set"}
//                     </p>
//                   </div>
//                 </div>
//                 <div>
//                   <CheckCircleOutlined
//                     sx={{ fontSize: 20 }}
//                     className="text-green-600 bg-green-50 rounded-full p-[2px] mt-1"
//                   />
//                 </div>
//               </div>
              
//               <div className="text-[#1e293b] px-3 py-2 mt-2 bg-gray-50 rounded-[13px] text-[13px] space-y-1">
//                 <p className="flex items-center justify-between"><span>Meter type</span> <span>{meterTypeLabel}</span></p>
//                 <p className="flex items-center justify-between"><span>Address</span> <span>{accountDetails?.location?.address ?? "Address not set"}</span></p>
//                 <p className="flex items-center justify-between"><span>District</span> <span>{accountDetails?.location?.district ?? "District not set"}</span></p>
//                 <p className="flex items-center justify-between"><span>Tariff</span> <span>{accountDetails?.meta?.tariff ?? "Tariff not set"}</span></p>
//                 <p className="flex items-center justify-between"><span>Tariff Rate</span> <span>{accountDetails?.meta?.tariff_rate ?? "Tariff not set"}/Kwh</span></p>
//               </div>
//             </div>
//           </section>

//           <h3 className="mb-2 mt-5 text-[14px] font-semibold text-[#1e293b]">
//             Amount
//           </h3>

//           <div className="flex h-[49px] items-center gap-2 rounded-[13px] border border-[#edf0f5] bg-[#f7f8fc] px-3">

//             <span className="text-[20px] font-bold text-[#64748b]">
//               ₦
//             </span>

//             <input
//               type="text"
//               inputMode="numeric"
//               value={formatAmount(amount)}
//               onChange={(e) =>
//                 handleAmountChange(
//                   e.target.value
//                 )
//               }
//               placeholder="Enter amount"
//               className="w-full min-w-0 bg-transparent text-[20px] font-bold text-[#1e293b] outline-none"
//             />

//             {amount && (
//               <button
//                 type="button"
//                 onClick={() =>
//                   handleAmountChange("")
//                 }
//                 className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#94a3b8] hover:text-red-500"
//               >
//                 <Close
//                   sx={{
//                     fontSize: 16,
//                     backgroundColor:
//                       "#e2e8f0",
//                     borderRadius: "50%",
//                     padding: "2px",
//                   }}
//                 />
//               </button>
//             )}
//           </div>

//           {/* PRESETS */}

//           <div className="mt-2.5 flex flex-wrap gap-2">
//             {PRESET_AMOUNTS.map(
//               (preset) => {
//                 const isSelected =
//                   Number(amount) ===
//                   preset;

//                 return (
//                   <button
//                     key={preset}
//                     type="button"
//                     onClick={() => {
//                       setAmount(
//                         String(preset)
//                       );
//                       setQuote(null);
//                       setPaymentError("");
//                       setQuoteError("");
//                     }}
//                     className={`flex h-[31px] min-w-[55px] items-center justify-center rounded-full border px-3 text-[12px] font-semibold transition ${isSelected
//                       ? "border-[#6175f5] bg-[#6175f5] text-white shadow-sm"
//                       : "border-[#edf0f5] bg-white text-[#1e293b] hover:border-[#6175f5]"
//                       }`}
//                   >
//                     {formatAmount(
//                       preset
//                     )}
//                   </button>
//                 );
//               }
//             )}
//           </div>

//           {/* PAYMENT METHOD */}

//           <section className="mt-5 rounded-[16px] bg-white px-3.5 py-2">

//             <button
//               type="button"
//               onClick={() =>
//                 setPaymentMethod(
//                   "wallet"
//                 )
//               }
//               className="flex w-full items-center justify-between py-1"
//             >
//               <div className="flex items-center gap-2">

//                 <CreditCardOutlined
//                   sx={{
//                     fontSize: 19,
//                     color: "#6175f5",
//                   }}
//                 />

//                 <span className="text-[13px] font-medium text-[#1e293b]">
//                   Pay wallet
//                 </span>
//               </div>

//               <span className="text-[12px] text-[#64748b]">
//                 ₦{formatAmount(
//                   accountDetails?.wallet.balance ?? "0"
//                 )}
//               </span>
//             </button>
//           </section>

//           {/* QUOTE */}

//           {quote && (
//             <div className="mt-4 rounded-[16px] bg-[#f6f7fb] p-4">

//               <div className="mb-3 flex items-center gap-2">
//                 <ElectricMeterOutlined
//                   sx={{
//                     fontSize: 19,
//                     color: "#6175f5",
//                   }}
//                 />

//                 <p className="text-[13px] font-bold text-[#1e293b]">
//                   Payment breakdown
//                 </p>
//               </div>

//               <div className="space-y-2">

//                 <div className="flex justify-between">
//                   <span className="text-[12px] text-gray-500">
//                     Amount
//                   </span>

//                   <span className="text-[13px] font-semibold text-[#1e293b]">
//                     ₦{formatAmount(
//                       quote.amount
//                     )}
//                   </span>
//                 </div>

//                 <div className="flex justify-between">
//                   <span className="text-[12px] text-gray-500">
//                     To arrears
//                   </span>

//                   <span className="text-[13px] font-semibold text-[#1e293b]">
//                     ₦{formatAmount(
//                       quote.to_debt
//                     )}
//                   </span>
//                 </div>

//                 <div className="flex justify-between">
//                   <span className="text-[12px] text-gray-500">
//                     To electricity
//                   </span>

//                   <span className="text-[13px] font-semibold text-[#1e293b]">
//                     ₦{formatAmount(
//                       quote.to_energy
//                     )}
//                   </span>
//                 </div>

//                 {Number(
//                   quote.to_reversal
//                 ) > 0 && (
//                     <div className="flex justify-between">
//                       <span className="text-[12px] text-gray-500">
//                         Reversal
//                       </span>

//                       <span className="text-[13px] font-semibold text-[#1e293b]">
//                         ₦{formatAmount(
//                           quote.to_reversal
//                         )}
//                       </span>
//                     </div>
//                   )}

//               </div>
//             </div>
//           )}

//           {/* QUOTE ERROR */}

//           {quoteError && (
//             <div className="mt-3 flex items-center gap-1.5 text-[12px] font-medium text-red-600">
//               <ErrorOutlined
//                 sx={{
//                   fontSize: 15,
//                 }}
//               />

//               <span>
//                 {quoteError}
//               </span>
//             </div>
//           )}
//         </section>

//         {/* PAYMENT ERROR */}

//         {paymentError && (
//           <div className="flex items-center gap-1.5 px-0.5 text-[12px] font-medium text-[#dc2626]">

//             <ErrorOutlined
//               sx={{
//                 fontSize: 14,
//               }}
//             />

//             <span>
//               {paymentError}
//             </span>
//           </div>
//         )}

//         {/* ACTION */}

//         <button
//           type="button"
//           onClick={handlePayment}
//           disabled={
//             quoteLoading ||
//             paymentStatus ===
//             "processing"
//           }
//           className="flex h-[51px] w-full items-center justify-center gap-2 rounded-[15px] bg-[#6175f5] text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#4f63e6] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
//         >
//           {quoteLoading ||
//             paymentStatus ===
//             "quoting" ? (
//             <>
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />

//               Calculating...
//             </>
//           ) : paymentStatus ===
//             "processing" ? (
//             <>
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />

//               Processing payment...
//             </>
//           ) : activeTab ===
//             "buy" ? (
//             <>
//               <FlashOn
//                 sx={{ fontSize: 20 }}
//               />

//               Pay ₦{formatAmount(
//                 amount
//               )}
//             </>
//           ) : (
//             <>
//               <FlashOn
//                 sx={{ fontSize: 20 }}
//               />

//               Pay arrears ₦
//               {formatAmount(amount)}
//             </>
//           )}
//         </button>

//         {/* PROCESSING INFORMATION */}

//         {paymentStatus ===
//           "processing" && (
//             <div className="rounded-[15px] bg-blue-50 px-4 py-3 text-center text-[12px] text-blue-700">
//               Your payment has been received.
//               We are waiting for the electricity
//               provider to complete the transaction.
//               Please do not make another payment.
//             </div>
//           )}

//         {/* TRANSACTION REFERENCE */}

//         {transaction &&
//           paymentStatus ===
//           "processing" && (
//             <div className="rounded-[15px] border border-gray-100 bg-white px-4 py-3">

//               <p className="text-[11px] text-gray-400">
//                 Transaction reference
//               </p>

//               <p className="mt-1 break-all text-[12px] font-semibold text-gray-700">
//                 {
//                   transaction.transaction_reference
//                 }
//               </p>
//             </div>
//           )}

//         <p className="text-center text-[11px] text-black/50">
//           {activeTab === "buy"
//             ? "If you have arrears, part of your payment may first be applied to the outstanding debt."
//             : "Arrears payments are applied to outstanding debt first."}
//         </p>
//       </div>

//       {/* quote dialog */}
//       <Dialog
//         open={quoteModalOpen}
//         onClose={() => {
//           if (paymentStatus !== "processing") {
//             setQuoteModalOpen(false);
//             setPaymentStatus("idle");
//           }
//         }}
//         fullWidth
//         maxWidth="xs"
//         slotProps={{
//           paper: {
//             sx: {
//               borderRadius: "22px",
//               overflow: "hidden",
//             },
//           },
//         }}
//       >
//         <DialogTitle
//           sx={{
//             px: 3,
//             pt: 3,
//             pb: 1,
//             fontSize: "18px",
//             fontWeight: 700,
//             color: "#1e293b",
//           }}
//         >
//           Confirm payment
//         </DialogTitle>

//         <DialogContent sx={{ px: 3, py: 2 }}>
//           {quote && (
//             <div className="space-y-4">

//               {/* Amount */}
//               <div className="rounded-2xl bg-[#f6f7fb] px-4 py-4 text-center">
//                 <p className="text-[12px] font-medium text-[#718096]">
//                   Amount to pay
//                 </p>

//                 <p className="mt-1 text-[28px] font-bold text-[#1e293b]">
//                   ₦{formatAmount(quote.amount)}
//                 </p>
//               </div>

//               {/* Breakdown */}
//               <div>
//                 <p className="mb-3 text-[13px] font-semibold text-[#1e293b]">
//                   Payment breakdown
//                 </p>

//                 <div className="overflow-hidden rounded-2xl border border-[#edf0f5]">

//                   {/* Electricity */}
//                   <div className="flex items-center justify-between px-4 py-3.5">
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-50">
//                         <Bolt
//                           sx={{
//                             fontSize: 19,
//                             color: "#eab308",
//                           }}
//                         />
//                       </div>

//                       <div>
//                         <p className="text-[13px] font-medium text-[#1e293b]">
//                           Electricity
//                         </p>

//                         <p className="text-[11px] text-[#94a3b8]">
//                           Energy purchased
//                         </p>
//                       </div>
//                     </div>

//                     <p className="text-[13px] font-bold text-[#1e293b]">
//                       ₦{formatAmount(quote.to_energy)}
//                     </p>
//                   </div>

//                   <Divider />

//                   {/* Arrears */}
//                   <div className="flex items-center justify-between px-4 py-3.5">
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50">
//                         <AccountBalanceWalletOutlined
//                           sx={{
//                             fontSize: 18,
//                             color: "#f97316",
//                           }}
//                         />
//                       </div>

//                       <div>
//                         <p className="text-[13px] font-medium text-[#1e293b]">
//                           Arrears
//                         </p>

//                         <p className="text-[11px] text-[#94a3b8]">
//                           Outstanding balance
//                         </p>
//                       </div>
//                     </div>

//                     <p className="text-[13px] font-bold text-[#1e293b]">
//                       ₦{formatAmount(quote.to_debt)}
//                     </p>
//                   </div>

//                   {/* Reversal */}
//                   {Number(quote.to_reversal) !== 0 && (
//                     <>
//                       <Divider />

//                       <div className="flex items-center justify-between px-4 py-3.5">
//                         <div className="flex items-center gap-3">
//                           <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
//                             <Refresh
//                               sx={{
//                                 fontSize: 18,
//                                 color: "#6175f5",
//                               }}
//                             />
//                           </div>

//                           <div>
//                             <p className="text-[13px] font-medium text-[#1e293b]">
//                               Reversal
//                             </p>

//                             <p className="text-[11px] text-[#94a3b8]">
//                               Returned to wallet
//                             </p>
//                           </div>
//                         </div>

//                         <p className="text-[13px] font-bold text-[#1e293b]">
//                           ₦{formatAmount(quote.to_reversal)}
//                         </p>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>

//               {/* Wallet balance */}
//               <div className="flex items-center justify-between rounded-xl bg-[#eef0ff] px-4 py-3">
//                 <span className="text-[12px] font-medium text-[#64748b]">
//                   Wallet balance
//                 </span>

//                 <span className="text-[13px] font-bold text-[#1e293b]">
//                   ₦{formatAmount(quote.wallet_balance)}
//                 </span>
//               </div>

//               {/* Important notice */}
//               <div className="flex gap-2 rounded-xl bg-blue-50 px-3 py-3">
//                 <ErrorOutlined
//                   sx={{
//                     fontSize: 17,
//                     color: "#6175f5",
//                     marginTop: "1px",
//                   }}
//                 />

//                 <p className="text-[11px] leading-5 text-[#475569]">
//                   {activeTab === "buy"
//                     ? "Please review how your payment will be distributed before confirming."
//                     : "Please review the amount that will be applied to your outstanding arrears before confirming."}
//                 </p>
//               </div>
//             </div>
//           )}
//         </DialogContent>

//         <DialogActions
//           sx={{
//             px: 3,
//             pb: 3,
//             pt: 1,
//             gap: 1,
//           }}
//         >
//           <Button
//             fullWidth
//             variant="outlined"
//             disabled={paymentStatus === "processing"}
//             onClick={() => {
//               setQuoteModalOpen(false);
//               setPaymentStatus("idle");
//             }}
//             sx={{
//               height: 46,
//               borderRadius: "13px",
//               borderColor: "#e2e8f0",
//               color: "#475569",
//               textTransform: "none",
//               fontWeight: 600,
//               "&:hover": {
//                 borderColor: "#cbd5e1",
//                 backgroundColor: "#f8fafc",
//               },
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             fullWidth
//             variant="contained"
//             disabled={
//               !quote ||
//               paymentStatus === "processing"
//             }
//             onClick={handleConfirmPayment}
//             sx={{
//               height: 46,
//               borderRadius: "13px",
//               backgroundColor: "#6175f5",
//               textTransform: "none",
//               fontWeight: 600,
//               boxShadow: "none",
//               "&:hover": {
//                 backgroundColor: "#4f63e6",
//                 boxShadow: "none",
//               },
//             }}
//           >
//             {paymentStatus === "processing" ? (
//               <span className="flex items-center gap-2">
//                 <CircularProgress
//                   size={17}
//                   sx={{ color: "white" }}
//                 />

//                 Processing...
//               </span>
//             ) : (
//               "Confirm payment"
//             )}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </main>
//   );
// }


export default function BuyPower() {
  const router = useRouter();

  const [accountDetails, setAccountDetails] =
    useState<AccountResponse | null>(null);

  const [activeTab, setActiveTab] =
    useState<PaymentTab>("buy");

  const [amount, setAmount] = useState("1000");
  const [paymentMethod, setPaymentMethod] = useState("wallet");

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>("idle");

  const [paymentError, setPaymentError] = useState("");
  const [transaction, setTransaction] =
    useState<VendResponse | null>(null);

  const [loadingAccount, setLoadingAccount] = useState(true);

  /* =========================================
     ACCOUNT INFORMATION
  ========================================== */

  const loadAccount = async () => {
    try {
      setLoadingAccount(true);

      const response = await getAccountDetails();
      setAccountDetails(response);
    } catch (error) {
      console.error("Account information not found:", error);
    } finally {
      setLoadingAccount(false);
    }
  };

  useEffect(() => {
    loadAccount();
  }, []);

  /* =========================================
     FORMATTERS
  ========================================== */

  const formatAmount = (value: string | number) => {
    const number = Number(value || 0);
    return number.toLocaleString("en-NG");
  };

  const formatCurrency = (value: string | number) => {
    return `₦${formatAmount(value)}`;
  };

  const meterTypeLabel =
    typeof accountDetails?.meta?.metering_type === "string"
      ? accountDetails.meta.metering_type
      : accountDetails?.meta?.metering_type?.name ??
        "Meter type not set";

  const walletBalance = Number(
    accountDetails?.wallet?.balance ?? 0
  );

  /* =========================================
     AMOUNT HANDLING
  ========================================== */

  const handleAmountChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "");

    setAmount(numericValue);
    setQuote(null);
    setQuoteError("");
    setPaymentError("");
    setPaymentStatus("idle");
  };

  const handlePresetAmount = (value: number) => {
    setAmount(String(value));
    setQuote(null);
    setQuoteError("");
    setPaymentError("");
    setPaymentStatus("idle");
  };

  /* =========================================
     TRANSACTION STATUS POLLING
  ========================================== */

  const pollVendStatus = async (reference: string) => {
    for (
      let attempt = 0;
      attempt < MAX_POLL_ATTEMPTS;
      attempt++
    ) {
      try {
        const response = await getVend(reference);

        console.log(
          `VEND STATUS ATTEMPT ${attempt + 1}:`,
          response
        );

        setTransaction(response);

        if (response.status === "successful") {
          setPaymentStatus("success");
          await loadAccount();
          return;
        }

        if (
          response.status === "failed" ||
          response.status === "reversed"
        ) {
          setPaymentStatus("failed");

          setPaymentError(
            response.status === "reversed"
              ? "Your payment was reversed and the amount has been returned to your wallet."
              : "Your electricity payment could not be completed. If your wallet was debited, the amount will be returned automatically."
          );

          await loadAccount();
          return;
        }

        await new Promise((resolve) =>
          setTimeout(resolve, POLL_INTERVAL)
        );
      } catch (error) {
        console.error("Error checking vend status:", error);

        await new Promise((resolve) =>
          setTimeout(resolve, POLL_INTERVAL)
        );
      }
    }

    setPaymentStatus("failed");

    setPaymentError(
      "Your payment is still being processed. Please check your transaction history shortly."
    );
  };

  /* =========================================
     GET PAYMENT QUOTE
  ========================================== */

  const handlePayment = async () => {
    setPaymentError("");
    setQuoteError("");

    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      setPaymentError("Please enter a valid amount.");
      return;
    }

    if (numericAmount < 100) {
      setPaymentError("Minimum payment amount is ₦100.");
      return;
    }

    if (numericAmount > walletBalance) {
      setPaymentError("Insufficient wallet balance.");
      return;
    }

    try {
      setQuoteLoading(true);
      setPaymentStatus("quoting");

      const response = await getQuote(amount);

      console.log("VEND QUOTE:", response);

      setQuote(response);
      setQuoteModalOpen(true);
      setPaymentStatus("ready");
    } catch (error) {
      console.error("Failed to get vend quote:", error);

      setQuoteError(
        error instanceof Error
          ? error.message
          : "Unable to calculate your payment. Please try again."
      );

      setPaymentStatus("idle");
    } finally {
      setQuoteLoading(false);
    }
  };

  /* =========================================
     CONFIRM PAYMENT
  ========================================== */

  const handleConfirmPayment = async () => {
    if (!quote) {
      setPaymentError("Payment quote is unavailable.");
      return;
    }

    try {
      setPaymentError("");
      setPaymentStatus("processing");

      const response = await vend({
        amount,
      });

      console.log("VEND CREATED:", response);

      setTransaction(response);
      setQuoteModalOpen(false);

      await pollVendStatus(
        response.transaction_reference
      );
    } catch (error) {
      console.error("Vend failed:", error);

      setQuoteModalOpen(false);
      setPaymentStatus("failed");

      setPaymentError(
        error instanceof Error
          ? error.message
          : "Payment failed. Please try again."
      );
    }
  };

  /* =========================================
     RESET PAYMENT
  ========================================== */

  const handleNewPayment = () => {
    setQuote(null);
    setTransaction(null);
    setPaymentError("");
    setQuoteError("");
    setPaymentStatus("idle");
    setAmount("1000");
    setQuoteModalOpen(false);
  };

  /* =========================================
     LOADING STATE
  ========================================== */

  if (loadingAccount) {
    return (
      <div className="flex min-h-[450px] flex-col items-center justify-center gap-4 bg-[#F5F7FB]">
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-blue-100 border-t-blue-600" />

        <p className="text-sm font-medium text-gray-500">
          Loading your account information...
        </p>
      </div>
    );
  }

  /* =========================================
     SUCCESSFUL PAYMENT SCREEN
  ========================================== */

  if (paymentStatus === "success" && transaction) {
    return (
      <main className="min-h-screen bg-[#F5F7FB] px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-2xl">

          {/* Header */}

          <header className="mb-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50"
            >
              <ArrowBack fontSize="small" />
            </button>

            <div>
              <h1 className="text-xl font-bold text-[#172033]">
                Payment result
              </h1>

              <p className="text-xs text-gray-500">
                Electricity transaction details
              </p>
            </div>
          </header>

          <section className="overflow-hidden rounded-[26px] border border-gray-100 bg-white shadow-sm">

            {/* Success banner */}

            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-green-700 px-6 py-10 text-center text-white">

              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/[0.07]" />

              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/15 ring-8 ring-white/10">
                <CheckCircleOutlined
                  sx={{ fontSize: 48 }}
                />
              </div>

              <h2 className="relative mt-5 text-2xl font-bold sm:text-3xl">
                Payment successful!
              </h2>

              <p className="relative mt-2 text-sm text-white/80">
                Your electricity payment has been completed.
              </p>

              <h3 className="relative mt-5 text-3xl font-bold">
                {formatCurrency(transaction.amount)}
              </h3>
            </div>

            <div className="space-y-6 p-5 sm:p-7">

              {/* Token */}

              {transaction.token && (
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    Electricity token
                  </p>

                  <p className="mt-3 break-all text-2xl font-bold tracking-wider text-[#172033]">
                    {transaction.token}
                  </p>

                  <p className="mt-2 text-xs text-blue-500">
                    Keep this token safe for your meter.
                  </p>
                </div>
              )}

              {/* Transaction details */}

              <div>
                <h3 className="mb-4 text-sm font-bold text-gray-800">
                  Transaction details
                </h3>

                <div className="space-y-4 rounded-2xl bg-[#F8FAFD] p-4">

                  {[
                    {
                      label: "Amount paid",
                      value: formatCurrency(transaction.amount),
                    },
                    {
                      label: "Units purchased",
                      value:
                        transaction.units != null
                          ? String(transaction.units)
                          : "-",
                    },
                    {
                      label: "Debt paid",
                      value: formatCurrency(
                        transaction.debt ?? 0
                      ),
                    },
                    {
                      label: "VAT",
                      value: formatCurrency(
                        transaction.vat ?? 0
                      ),
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-sm text-gray-500">
                        {item.label}
                      </span>

                      <span className="text-sm font-semibold text-gray-900">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reference */}

              <div className="rounded-2xl border border-dashed border-gray-200 p-4">
                <p className="text-xs text-gray-400">
                  Transaction reference
                </p>

                <p className="mt-2 break-all text-sm font-semibold text-gray-700">
                  {transaction.transaction_reference}
                </p>
              </div>

              {/* Actions */}

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    router.push("/customer/transactions")
                  }
                  className="flex h-13 w-full items-center justify-center rounded-xl bg-[#2457C5] px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  View transactions
                </button>

                <button
                  type="button"
                  onClick={handleNewPayment}
                  className="flex h-13 w-full items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Make another payment
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  /* =========================================
     MAIN PAYMENT PAGE
  ========================================== */

  return (
    <main className="min-h-screen bg-[#F5F7FB]">

      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-5 sm:px-6 lg:px-8">

        {/* =====================================
            PAGE HEADER
        ====================================== */}

        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:bg-gray-50"
          >
            <ArrowBack fontSize="small" />
          </button>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#172033] sm:text-2xl">
              Buy electricity
            </h1>

            <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
              Purchase electricity directly from your wallet.
            </p>
          </div>
        </header>

        {/* =====================================
            TOP OVERVIEW
        ====================================== */}

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">

          {/* Wallet balance */}

          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#142D68] via-[#17469B] to-[#2563C7] p-6 text-white shadow-lg shadow-blue-900/10 lg:col-span-2">

            <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border-[28px] border-white/[0.06]" />

            <div className="relative z-10">

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                  <AccountBalanceWalletOutlined sx={{ fontSize: 20 }} />
                  Wallet balance
                </div>

                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold text-white/80">
                  AVAILABLE
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                {formatCurrency(walletBalance)}
              </h2>

              <p className="mt-2 text-xs text-blue-100/80">
                Available funds for electricity payments.
              </p>

              <button
                type="button"
                onClick={() =>
                  router.push("/customer/wallet/fund")
                }
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Add sx={{ fontSize: 19 }} />
                Fund wallet
              </button>
            </div>
          </div>

          {/* Account overview */}

          <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">

            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#172033]">
                  Your electricity account
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Account linked to your customer profile.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Person2Outlined sx={{ fontSize: 23 }} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-xl bg-[#F8FAFD] p-4">
                <p className="text-xs text-gray-400">
                  Customer name
                </p>

                <p className="mt-1 truncate text-sm font-bold text-gray-800">
                  {accountDetails?.personal?.name || "Name not available"}
                </p>
              </div>

              <div className="rounded-xl bg-[#F8FAFD] p-4">
                <p className="text-xs text-gray-400">
                  Account number
                </p>

                <p className="mt-1 truncate text-sm font-bold text-gray-800">
                  {accountDetails?.personal?.account_number || "Not available"}
                </p>
              </div>

              <div className="rounded-xl bg-[#F8FAFD] p-4">
                <p className="text-xs text-gray-400">
                  Meter type
                </p>

                <p className="mt-1 text-sm font-bold capitalize text-gray-800">
                  {meterTypeLabel}
                </p>
              </div>

              <div className="rounded-xl bg-[#F8FAFD] p-4">
                <p className="text-xs text-gray-400">
                  Tariff
                </p>

                <p className="mt-1 text-sm font-bold text-gray-800">
                  {accountDetails?.meta?.tariff ?? "Not set"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================
            PAYMENT CONTENT
        ====================================== */}

        <section className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">

          {/* Payment form */}

          <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-sm lg:col-span-2">

            <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FlashOn sx={{ fontSize: 25 }} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#172033]">
                    Electricity payment
                  </h2>

                  <p className="mt-0.5 text-xs text-gray-500">
                    Enter the amount you want to purchase.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-7">

              {/* Account details */}

              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-gray-800">
                    Paying to
                  </h3>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
                    <CheckCircleOutlined sx={{ fontSize: 13 }} />
                    Account linked
                  </span>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-[#F8FAFD] p-4">

                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <Person2Outlined sx={{ fontSize: 26 }} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-gray-900">
                        {accountDetails?.personal?.name || "Customer name unavailable"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Account number:{" "}
                        {accountDetails?.personal?.account_number || "Not set"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-gray-200 pt-4 sm:grid-cols-2">

                    <div>
                      <p className="text-[11px] text-gray-400">
                        Meter type
                      </p>

                      <p className="mt-1 text-xs font-semibold capitalize text-gray-700">
                        {meterTypeLabel}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-gray-400">
                        District
                      </p>

                      <p className="mt-1 text-xs font-semibold text-gray-700">
                        {accountDetails?.location?.district ?? "Not set"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-gray-400">
                        Tariff
                      </p>

                      <p className="mt-1 text-xs font-semibold text-gray-700">
                        {accountDetails?.meta?.tariff ?? "Not set"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-gray-400">
                        Tariff rate
                      </p>

                      <p className="mt-1 text-xs font-semibold text-gray-700">
                        {accountDetails?.meta?.tariff_rate != null
                          ? `${accountDetails.meta.tariff_rate}/kWh`
                          : "Not set"}
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-[11px] text-gray-400">
                        Service address
                      </p>

                      <p className="mt-1 break-words text-xs font-semibold text-gray-700">
                        {accountDetails?.location?.address ?? "Address not set"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Amount */}

              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="electricity-amount"
                    className="text-sm font-bold text-gray-800"
                  >
                    How much do you want to pay?
                  </label>

                  <span className="text-[11px] text-gray-400">
                    Minimum ₦100
                  </span>
                </div>

                <div className="flex h-[76px] items-center gap-3 rounded-2xl border border-gray-200 bg-[#F8FAFD] px-5 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50">

                  <span className="text-2xl font-bold text-gray-400">
                    ₦
                  </span>

                  <input
                    id="electricity-amount"
                    type="text"
                    inputMode="numeric"
                    value={formatAmount(amount)}
                    onChange={(event) =>
                      handleAmountChange(event.target.value)
                    }
                    placeholder="Enter amount"
                    className="h-full w-full min-w-0 bg-transparent text-3xl font-bold tracking-tight text-gray-900 outline-none placeholder:text-gray-300"
                  />

                  {amount && (
                    <button
                      type="button"
                      aria-label="Clear amount"
                      onClick={() => handleAmountChange("")}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-red-50 hover:text-red-500"
                    >
                      <Close sx={{ fontSize: 18 }} />
                    </button>
                  )}
                </div>
              </div>

              {/* Preset amounts */}

              <div>
                <p className="mb-3 text-sm font-semibold text-gray-700">
                  Quick select amount
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {PRESET_AMOUNTS.map((preset) => {
                    const isSelected =
                      Number(amount) === preset;

                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() =>
                          handlePresetAmount(preset)
                        }
                        className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                          isSelected
                            ? "border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                            : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:bg-blue-50"
                        }`}
                      >
                        ₦{formatAmount(preset)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment method */}

              <div>
                <h3 className="mb-3 text-sm font-bold text-gray-800">
                  Payment method
                </h3>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("wallet")}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                    paymentMethod === "wallet"
                      ? "border-blue-400 bg-blue-50/60 ring-2 ring-blue-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <AccountBalanceWalletOutlined
                        sx={{ fontSize: 23 }}
                      />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        Pay with wallet
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Available balance: {formatCurrency(walletBalance)}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      paymentMethod === "wallet"
                        ? "border-blue-600 bg-blue-600"
                        : "border-gray-300"
                    }`}
                  >
                    {paymentMethod === "wallet" && (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    )}
                  </span>
                </button>
              </div>

              {/* Quote error */}

              {quoteError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600"
                >
                  <ErrorOutlined sx={{ fontSize: 19 }} />
                  <span>{quoteError}</span>
                </div>
              )}

              {/* Payment error */}

              {paymentError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600"
                >
                  <ErrorOutlined sx={{ fontSize: 19 }} />
                  <span>{paymentError}</span>
                </div>
              )}

              {/* Submit */}

              <button
                type="button"
                onClick={handlePayment}
                disabled={
                  quoteLoading ||
                  paymentStatus === "processing" ||
                  paymentMethod !== "wallet"
                }
                className="flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[#2457C5] px-5 py-4 text-base font-bold text-white shadow-lg shadow-blue-900/10 transition hover:bg-blue-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
              >
                {quoteLoading || paymentStatus === "quoting" ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Calculating payment...
                  </>
                ) : paymentStatus === "processing" ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Processing payment...
                  </>
                ) : (
                  <>
                    <FlashOn sx={{ fontSize: 21 }} />
                    Continue to payment · {formatCurrency(amount)}
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-gray-400">
                Your payment may first be applied to outstanding arrears
                before the remaining amount is used to purchase electricity.
              </p>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}

          <div className="space-y-5">

            {/* Payment summary */}

            <div className="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

              <h3 className="text-base font-bold text-gray-900">
                Payment summary
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Review your payment before continuing.
              </p>

              <div className="my-5 border-t border-dashed border-gray-200" />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">
                    Payment amount
                  </span>

                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(amount)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">
                    Payment method
                  </span>

                  <span className="text-sm font-semibold capitalize text-gray-900">
                    {paymentMethod}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">
                    Wallet balance
                  </span>

                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(walletBalance)}
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-gray-700">
                      Amount to pay
                    </span>

                    <span className="text-xl font-bold text-blue-700">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                </div>
              </div>

              {Number(amount) > walletBalance && (
                <div className="mt-4 rounded-xl bg-red-50 px-3 py-3 text-xs font-medium text-red-600">
                  Your wallet balance is insufficient for this payment.
                </div>
              )}
            </div>

            {/* Payment information */}

            <div className="rounded-[24px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <ElectricMeterOutlined sx={{ fontSize: 24 }} />
              </div>

              <h3 className="mt-4 text-base font-bold text-gray-900">
                Before you pay
              </h3>

              <ul className="mt-3 space-y-3 text-sm leading-5 text-gray-500">
                <li className="flex items-start gap-2">
                  <CheckCircleOutlined
                    sx={{ fontSize: 17 }}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  Confirm your account details before proceeding.
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircleOutlined
                    sx={{ fontSize: 17 }}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  Ensure you have enough wallet balance.
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircleOutlined
                    sx={{ fontSize: 17 }}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  Keep your electricity token after a successful payment.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* =====================================
            PROCESSING STATUS
        ====================================== */}

        {paymentStatus === "processing" && (
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-300 border-t-blue-700" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-blue-900">
                  Payment is being processed
                </h3>

                <p className="mt-1 text-xs leading-5 text-blue-700">
                  Your payment has been received. We are waiting for the
                  electricity provider to complete the transaction.
                  Please do not initiate another payment.
                </p>

                {transaction?.transaction_reference && (
                  <p className="mt-3 break-all text-xs font-semibold text-blue-800">
                    Reference: {transaction.transaction_reference}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =====================================
            FAILED PAYMENT STATUS
        ====================================== */}

        {paymentStatus === "failed" && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                <ErrorOutlined />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-red-800">
                  Payment not completed
                </h3>

                <p className="mt-1 text-xs leading-5 text-red-700">
                  {paymentError}
                </p>

                {transaction?.transaction_reference && (
                  <p className="mt-3 break-all text-xs font-semibold text-red-700">
                    Reference: {transaction.transaction_reference}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() =>
                    router.push("/customer/transactions")
                  }
                  className="mt-4 text-xs font-bold text-red-800 underline underline-offset-2"
                >
                  Check transaction history
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =====================================
            QUOTE CONFIRMATION MODAL
        ====================================== */}

        {quoteModalOpen && quote && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101828]/60 p-4 backdrop-blur-sm"
            onClick={() => {
              if (paymentStatus !== "processing") {
                setQuoteModalOpen(false);
                setPaymentStatus("ready");
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="quote-modal-title"
              className="my-auto w-full max-w-md overflow-hidden rounded-[24px] bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >

              <div className="bg-gradient-to-br from-[#142D68] to-[#2563C7] px-6 py-7 text-center text-white">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <FlashOn sx={{ fontSize: 30 }} />
                </div>

                <h2
                  id="quote-modal-title"
                  className="mt-4 text-xl font-bold"
                >
                  Confirm electricity payment
                </h2>

                <p className="mt-1 text-xs text-blue-100">
                  Review your payment breakdown before proceeding.
                </p>

                <p className="mt-5 text-3xl font-bold">
                  {formatCurrency(quote.amount)}
                </p>
              </div>

              <div className="space-y-5 p-5 sm:p-6">

                <div className="rounded-2xl bg-[#F8FAFD] p-4">
                  <div className="space-y-4">

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-500">
                        Total payment
                      </span>

                      <span className="text-sm font-bold text-gray-900">
                        {formatCurrency(quote.amount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-500">
                        Applied to arrears
                      </span>

                      <span className="text-sm font-semibold text-gray-800">
                        {formatCurrency(quote.to_debt)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-500">
                        Electricity purchase
                      </span>

                      <span className="text-sm font-semibold text-gray-800">
                        {formatCurrency(quote.to_energy)}
                      </span>
                    </div>

                    {Number(quote.to_reversal) > 0 && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-gray-500">
                          Reversal
                        </span>

                        <span className="text-sm font-semibold text-gray-800">
                          {formatCurrency(quote.to_reversal)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-700">
                  <ErrorOutlined sx={{ fontSize: 17 }} />

                  <p>
                    If you have outstanding arrears, part of your payment
                    will be applied to the debt before purchasing electricity.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    disabled={paymentStatus === "processing"}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2457C5] px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
                  >
                    Confirm and pay
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setQuoteModalOpen(false);
                      setPaymentStatus("idle");
                    }}
                    className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Dialog
        open={quoteModalOpen}
        onClose={() => {
          if (paymentStatus !== "processing") {
            setQuoteModalOpen(false);
            setPaymentStatus("idle");
          }
        }}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "22px",
              overflow: "hidden",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            px: 3,
            pt: 3,
            pb: 1,
            fontSize: "18px",
            fontWeight: 700,
            color: "#1e293b",
          }}
        >
          Confirm payment
        </DialogTitle>

        <DialogContent sx={{ px: 3, py: 2 }}>
          {quote && (
            <div className="space-y-4">

              {/* Amount */}
              <div className="rounded-2xl bg-[#f6f7fb] px-4 py-4 text-center">
                <p className="text-[12px] font-medium text-[#718096]">
                  Amount to pay
                </p>

                <p className="mt-1 text-[28px] font-bold text-[#1e293b]">
                  ₦{formatAmount(quote.amount)}
                </p>
              </div>

              {/* Breakdown */}
              <div>
                <p className="mb-3 text-[13px] font-semibold text-[#1e293b]">
                  Payment breakdown
                </p>

                <div className="overflow-hidden rounded-2xl border border-[#edf0f5]">

                  {/* Electricity */}
                  <div className="flex items-center justify-between px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-50">
                        <Bolt
                          sx={{
                            fontSize: 19,
                            color: "#eab308",
                          }}
                        />
                      </div>

                      <div>
                        <p className="text-[13px] font-medium text-[#1e293b]">
                          Electricity
                        </p>

                        <p className="text-[11px] text-[#94a3b8]">
                          Energy purchased
                        </p>
                      </div>
                    </div>

                    <p className="text-[13px] font-bold text-[#1e293b]">
                      ₦{formatAmount(quote.to_energy)}
                    </p>
                  </div>

                  <Divider />

                  {/* Arrears */}
                  <div className="flex items-center justify-between px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50">
                        <AccountBalanceWalletOutlined
                          sx={{
                            fontSize: 18,
                            color: "#f97316",
                          }}
                        />
                      </div>

                      <div>
                        <p className="text-[13px] font-medium text-[#1e293b]">
                          Arrears
                        </p>

                        <p className="text-[11px] text-[#94a3b8]">
                          Outstanding balance
                        </p>
                      </div>
                    </div>

                    <p className="text-[13px] font-bold text-[#1e293b]">
                      ₦{formatAmount(quote.to_debt)}
                    </p>
                  </div>

                  {/* Reversal */}
                  {Number(quote.to_reversal) !== 0 && (
                    <>
                      <Divider />

                      <div className="flex items-center justify-between px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                            <Refresh
                              sx={{
                                fontSize: 18,
                                color: "#6175f5",
                              }}
                            />
                          </div>

                          <div>
                            <p className="text-[13px] font-medium text-[#1e293b]">
                              Reversal
                            </p>

                            <p className="text-[11px] text-[#94a3b8]">
                              Returned to wallet
                            </p>
                          </div>
                        </div>

                        <p className="text-[13px] font-bold text-[#1e293b]">
                          ₦{formatAmount(quote.to_reversal)}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Wallet balance */}
              <div className="flex items-center justify-between rounded-xl bg-[#eef0ff] px-4 py-3">
                <span className="text-[12px] font-medium text-[#64748b]">
                  Wallet balance
                </span>

                <span className="text-[13px] font-bold text-[#1e293b]">
                  ₦{formatAmount(quote.wallet_balance)}
                </span>
              </div>

              {/* Important notice */}
              <div className="flex gap-2 rounded-xl bg-blue-50 px-3 py-3">
                <ErrorOutlined
                  sx={{
                    fontSize: 17,
                    color: "#6175f5",
                    marginTop: "1px",
                  }}
                />

                <p className="text-[11px] leading-5 text-[#475569]">
                  {activeTab === "buy"
                    ? "Please review how your payment will be distributed before confirming."
                    : "Please review the amount that will be applied to your outstanding arrears before confirming."}
                </p>
              </div>
            </div>
          )}
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
            pt: 1,
            gap: 1,
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            disabled={paymentStatus === "processing"}
            onClick={() => {
              setQuoteModalOpen(false);
              setPaymentStatus("idle");
            }}
            sx={{
              height: 46,
              borderRadius: "13px",
              borderColor: "#e2e8f0",
              color: "#475569",
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                borderColor: "#cbd5e1",
                backgroundColor: "#f8fafc",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            fullWidth
            variant="contained"
            disabled={
              !quote ||
              paymentStatus === "processing"
            }
            onClick={handleConfirmPayment}
            sx={{
              height: 46,
              borderRadius: "13px",
              backgroundColor: "#6175f5",
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#4f63e6",
                boxShadow: "none",
              },
            }}
          >
            {paymentStatus === "processing" ? (
              <span className="flex items-center gap-2">
                <CircularProgress
                  size={17}
                  sx={{ color: "white" }}
                />

                Processing...
              </span>
            ) : (
              "Confirm payment"
            )}
          </Button>
        </DialogActions>
      </Dialog>
      
    </main>
  );
}
