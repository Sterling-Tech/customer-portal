

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import ElectricMeterOutlinedIcon from "@mui/icons-material/ElectricMeterOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

import { getAccountDetails } from "@/app/services/accountService";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/app/utils/getErrorMessage";

interface WalletCardProps {
  accountName: string;
  accountNumber: string;
  meterNumber: string;
  meterType: string;

  monthlySpent?: number | string;
  lastPayment?: number | string;
  energyUsed?: string | number;

  currency?: string;
}

export default function WalletCard({
  accountName,
  accountNumber,
  meterNumber,
  meterType,
  monthlySpent = 0,
  lastPayment = 0,
  energyUsed = "—",
  currency = "NGN",
}: WalletCardProps) {
  const router = useRouter();

  const [balance, setBalance] = useState<string>("0");
  const [loading, setLoading] = useState(true);

  const isPrepaid = meterType?.toLowerCase() === "prepaid";

  const firstName = accountName?.trim().split(" ")[0] || "Customer";

  const formatCurrency = (amount: number | string) => {
    const numericAmount = Number(amount || 0);

    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(numericAmount) ? numericAmount : 0);
  };

  const loadWallet = async () => {
    try {
      setLoading(true);

      const response = await getAccountDetails();
      setBalance(response.wallet?.balance ?? "0");
    } catch (error) {
      toast.error(getErrorMessage(error));
      console.error("Failed to load wallet:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWallet();
  }, []);

  const handlePay = () => {
    router.push("/customer/bills");
  };

  const handleViewBills = () => {
    router.push("/customer/bills");
  };

  return (
    <div className="relative isolate w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#101B43] via-[#142D68] to-[#20245A] text-white shadow-[0_12px_40px_rgba(15,35,80,0.16)]">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-blue-400/20 blur-[90px]" />

      <div className="pointer-events-none absolute -bottom-32 left-[35%] h-64 w-64 rounded-full bg-indigo-400/20 blur-[90px]" />

      <div className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-[0.07]">
        <div className="absolute right-10 top-10 h-40 w-40 rounded-full border border-white" />
        <div className="absolute right-20 top-20 h-24 w-24 rounded-full border border-white" />
      </div>

      <div className="relative z-10 p-6 sm:p-8 lg:p-9">

        {/* Header / Greeting */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">

          <div className="max-w-2xl">

            {/* <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.08] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span className="text-[11px] font-semibold tracking-[0.13em] text-blue-100 sm:text-xs">
                LAKESIDE POWER DISTRIBUTION
              </span>
            </div> */}

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px]">
              Welcome back, {firstName}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
              Manage your electricity account, monitor your wallet balance,
              and stay on top of your energy payments.
            </p>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={handlePay}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#17264E] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50 active:translate-y-0"
              >
                {isPrepaid ? (
                  <AccountBalanceWalletOutlinedIcon sx={{ fontSize: 19 }} />
                ) : (
                  <ReceiptLongOutlinedIcon sx={{ fontSize: 19 }} />
                )}

                {isPrepaid ? "Buy Power" : "Pay My Bill"}

                <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
              </button>

              <button
                type="button"
                onClick={handleViewBills}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.14]"
              >
                <ReceiptLongOutlinedIcon sx={{ fontSize: 19 }} />
                View Bills
              </button>

            </div>
          </div>

          {/* Wallet Balance */}
          <div className="w-full rounded-2xl border border-white/15 bg-white/[0.09] p-5 backdrop-blur-md lg:max-w-[270px]">

            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-blue-100/80">
                Wallet Balance
              </p>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <AccountBalanceWalletOutlinedIcon
                  sx={{ fontSize: 20 }}
                />
              </div>
            </div>

            <div className="mt-4">
              {loading ? (
                <div className="h-9 w-40 animate-pulse rounded-lg bg-white/20" />
              ) : (
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {formatCurrency(balance)}
                </h3>
              )}
            </div>

            <p className="mt-3 text-[11px] text-blue-100/70">
              Available wallet balance
            </p>

          </div>

        </div>

        {/* Account Information */}
        <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm sm:grid-cols-3 sm:p-5">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <AccountCircleOutlinedIcon sx={{ fontSize: 21 }} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-blue-100/60">
                Account Name
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-white">
                {accountName || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <ElectricMeterOutlinedIcon sx={{ fontSize: 21 }} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-blue-100/60">
                Meter Number
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-white">
                {meterNumber || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <BoltRoundedIcon sx={{ fontSize: 21 }} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-blue-100/60">
                Meter Type
              </p>
              <p className="mt-1 truncate text-sm font-semibold capitalize text-white">
                {meterType || "—"}
              </p>
            </div>
          </div>

        </div>

        {/* Wallet Statistics */}
        {/* {meterType === "Postpaid" ? (
        <div className="mt-6 grid grid-cols-3 divide-x divide-white/15">

          <div className="min-w-0 pr-3 sm:pr-6">
            <p className="truncate text-sm font-bold sm:text-base">
              {formatCurrency(monthlySpent)}
            </p>
            <p className="mt-1 text-[10px] text-blue-100/60 sm:text-xs">
              Spent this month
            </p>
          </div>

          <div className="min-w-0 px-3 sm:px-6">
            <p className="truncate text-sm font-bold sm:text-base">
              {formatCurrency(lastPayment)}
            </p>
            <p className="mt-1 text-[10px] text-blue-100/60 sm:text-xs">
              Last payment
            </p>
          </div>

          <div className="min-w-0 pl-3 sm:pl-6">
            <div className="flex items-center gap-1.5">
              <BoltRoundedIcon
                sx={{ fontSize: 15, color: "#FACC15" }}
              />

              <p className="truncate text-sm font-bold sm:text-base">
                {typeof energyUsed === "number"
                  ? `${energyUsed} kWh`
                  : energyUsed || "—"}
              </p>
            </div>

            <p className="mt-1 text-[10px] text-blue-100/60 sm:text-xs">
              Energy used
            </p>
          </div>

        </div>
        ):("")} */}
      </div>
    </div>
  );
}


// "use client";

// import { useEffect, useState } from "react";

// import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
// import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
// import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

// import { useRouter } from "next/navigation";

// import { getAccountDetails } from "@/app/services/accountService";
// import { toast } from "react-toastify";
// import { getErrorMessage } from "@/app/utils/getErrorMessage";

// interface WalletCardProps {
//   accountName: string;
//   accountNumber: string;
//   meterNumber: string;
//   meterType: string;

//   monthlySpent?: number | string;
//   lastPayment?: number | string;
//   energyUsed?: string | number;

//   currency?: string;
// }

// export default function WalletCard({
//   accountName,
//   accountNumber,
//   meterNumber,
//   meterType,
//   monthlySpent = 0,
//   lastPayment = 0,
//   energyUsed = "—",
//   currency = "NGN",
// }: WalletCardProps) {
//   const router = useRouter();

//   const [balance, setBalance] = useState<string>("0");
//   const [loading, setLoading] = useState(true);

//   const formatCurrency = (amount: number | string) => {
//     const numericAmount = Number(amount || 0);

//     return new Intl.NumberFormat("en-NG", {
//       style: "currency",
//       currency,
//       maximumFractionDigits: 0,
//     }).format(numericAmount);
//   };

//   const loadWallet = async () => {
//     try {
//       setLoading(true);

//       const response = await getAccountDetails();

//       setBalance(response.wallet?.balance ?? "0");
//     } catch (error) {
//       toast.error(getErrorMessage(error));
//       console.error("Failed to load wallet:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadWallet();
//   }, []);

//   const handlePay = () => {
//     router.push("/customer/bills");
//   };

//   return (
//     <div className="relative w-full overflow-hidden rounded-[22px] border border-white/10 bg-blue-800 px-6 py-8 text-white shadow-sm">
//       {/* Background glow */}
//       <div className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl" />

//       {/* Header */}
//       <div className="relative flex items-center justify-between">
//         <p className="text-[11px] font-medium tracking-wide text-white">
//           Wallet balance
//         </p>

//         {meterType==="prepaid"?(
//           <button
//           type="button"
//           onClick={handlePay}
//           className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/20 active:scale-95"
//         >
//           <AccountBalanceWalletOutlinedIcon
//             sx={{ fontSize: 13 }}
//           />
//           buy power
//           <ArrowForwardRoundedIcon
//             sx={{ fontSize: 12 }}
//           />
//         </button>
//         ):(
//           <button
//           type="button"
//           onClick={handlePay}
//           className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/20 active:scale-95"
//         >
//           <AccountBalanceWalletOutlinedIcon
//             sx={{ fontSize: 13 }}
//           />
//           Pay bill
//           <ArrowForwardRoundedIcon
//             sx={{ fontSize: 12 }}
//           />
//         </button>
//         )}
//       </div>

//       {/* Wallet Balance */}
//       <div className="relative mt-2">
//         <h2 className="text-[28px] font-bold leading-tight tracking-tight">
//           {loading ? (
//             <span className="inline-block h-8 w-32 animate-pulse rounded bg-white/20" />
//           ) : (
//             formatCurrency(balance)
//           )}
//         </h2>

//         {/* Account information */}
//         <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
//           <div>
//             <p className="text-[11px] text-white/70">
//               A/C
//               <span className="ml-1 text-sm font-bold text-white">
//                 ••• {accountNumber?.slice(-4) || "—"}
//               </span>
//             </p>

//             <p className="mt-2 text-[11px] text-white/70">
//               Meter Number:
//               <span className="ml-1 text-sm font-bold text-white">
//                 {meterNumber || "—"}
//               </span>
//             </p>

//           </div>

//           <div>
//             <p className="text-[11px] text-white/70">
//               Acc Name:
//               <span className="ml-1 text-sm font-bold text-white">
//                 {accountName || "—"}
//               </span>
//             </p>

//             <p className="mt-2 text-[11px] text-white/70">
//               Meter Type:
//               <span className="ml-1 text-sm font-bold capitalize text-white">
//                 {meterType || "—"}
//               </span>
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="my-5 h-px bg-white/[0.08]" />

//       {/* Wallet Statistics */}
//       <div className="grid grid-cols-3 divide-x divide-white/10">
//         {/* Monthly Spend */}
//         <div className="min-w-0 pr-2">
//           <p className="truncate text-[12px] font-semibold text-white">
//             {formatCurrency(monthlySpent)}
//           </p>

//           <p className="mt-0.5 truncate text-[10px] text-white/60">
//             Spent this month
//           </p>
//         </div>

//         {/* Last Payment */}
//         <div className="min-w-0 px-2">
//           <p className="truncate text-[12px] font-semibold text-white">
//             {formatCurrency(lastPayment)}
//           </p>

//           <p className="mt-0.5 truncate text-[10px] text-white/60">
//             Last payment
//           </p>
//         </div>

//         {/* Energy Used */}
//         <div className="min-w-0 pl-2">
//           <div className="flex items-center gap-1">
//             <BoltRoundedIcon
//               sx={{
//                 fontSize: 13,
//                 color: "#FACC15",
//               }}
//             />

//             <p className="truncate text-[12px] font-semibold text-white">
//               {typeof energyUsed === "number"
//                 ? `${energyUsed} kWh`
//                 : energyUsed || "—"}
//             </p>
//           </div>

//           <p className="mt-0.5 truncate text-[10px] text-white/60">
//             Energy used
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


