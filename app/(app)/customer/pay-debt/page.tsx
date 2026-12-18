


"use client";

import { useState } from "react";
import {
  ArrowBack,
  AccountBalanceWalletOutlined,
  CheckCircleOutlined,
  ErrorOutlined,
  FlashOn,
  ReceiptLongOutlined,
  ShieldOutlined,
  ArrowForward,
  Replay,
  TrendingDown,
  CreditScoreOutlined,
  ContentCopyOutlined,
} from "@mui/icons-material";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useRouter } from "next/navigation";

import {
  payDebt,
  type DebtPayoffResponse,
} from "@/app/services/debtService";

const PRESET_AMOUNTS = [1000, 2000, 5000, 10000, 20000];

const formatAmount = (value: string | number) => {
  const number = Number(value || 0);

  return number.toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

export default function ClearArrears() {
  const router = useRouter();

  const [amount, setAmount] = useState("1000");
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "failed"
  >("idle");
  const [paymentError, setPaymentError] = useState("");
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [transaction, setTransaction] =
    useState<DebtPayoffResponse | null>(null);

  const numericAmount = Number(amount || 0);

  const handleAmountChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "");

    setAmount(numericValue);
    setPaymentError("");
    setPaymentStatus("idle");
  };

  const handlePayDebt = () => {
    setPaymentError("");

    if (!numericAmount || numericAmount <= 0) {
      setPaymentError("Please enter a valid amount.");
      return;
    }

    if (numericAmount < 100) {
      setPaymentError("Minimum payment amount is ₦100.");
      return;
    }

    setConfirmationOpen(true);
  };

  const handleConfirmPayment = async () => {
    if (!numericAmount || numericAmount < 100) {
      setPaymentError("Please enter a valid payment amount.");
      return;
    }

    try {
      setPaymentError("");
      setPaymentStatus("processing");

      const response = await payDebt({
        amount: amount,
      });

      console.log("DEBT PAYMENT RESPONSE:", response);

      setTransaction(response);
      setConfirmationOpen(false);

      if (
        response.status === "successful" ||
        response.settled === true
      ) {
        setPaymentStatus("success");
      } else {
        setPaymentStatus("failed");
        setPaymentError(
          "Your debt payment could not be completed."
        );
      }
    } catch (error) {
      console.error("Debt payment failed:", error);

      setPaymentStatus("failed");
      setPaymentError(
        error instanceof Error
          ? error.message
          : "Unable to process your arrears payment. Please try again."
      );

      setConfirmationOpen(false);
    }
  };

  const handleNewPayment = () => {
    setAmount("1000");
    setPaymentError("");
    setPaymentStatus("idle");
    setTransaction(null);
    setConfirmationOpen(false);
  };

  const handleCopyReference = async () => {
    if (transaction?.transaction_reference) {
      try {
        await navigator.clipboard.writeText(
          transaction.transaction_reference
        );
      } catch (error) {
        console.error("Unable to copy reference:", error);
      }
    }
  };

  /* =========================
     SUCCESS SCREEN
  ========================= */

  if (paymentStatus === "success" && transaction) {
    const breakdown = [
      {
        label: "Amount paid",
        value: transaction.amount,
      },
      {
        label: "Applied to arrears",
        value: transaction.to_debt,
      },
      {
        label: "Excess credit",
        value: transaction.excess_to_credit,
        highlight: true,
      },
      {
        label: "Discount",
        value: transaction.discount,
      },
    ];

    return (
      <main className="min-h-screen bg-[#f5f7fc]">
        <header className="sticky top-0 z-20 flex h-[65px] items-center justify-center border-b border-gray-100 bg-white px-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="absolute left-4 flex h-10 w-10 items-center justify-center rounded-full text-[#263653] transition hover:bg-gray-100"
          >
            <ArrowBack fontSize="small" />
          </button>

          <h1 className="text-[15px] font-bold text-[#172b4d]">
            Payment confirmation
          </h1>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
          <section className="overflow-hidden rounded-[26px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(15,35,75,0.06)]">
            <div className="bg-gradient-to-br from-[#123c7a] via-[#1756a6] to-[#2478cf] px-6 py-10 text-center text-white sm:px-10">
              <div className="mx-auto flex h-[76px] w-[76px] items-center justify-center rounded-full border border-white/20 bg-white/15">
                <CheckCircleOutlined sx={{ fontSize: 45 }} />
              </div>

              <p className="mt-5 text-sm font-medium text-blue-100">
                Arrears payment completed
              </p>

              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                ₦{formatAmount(transaction.amount)}
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-blue-100">
                Your payment has been processed successfully
                and applied to your outstanding electricity arrears.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold">
                <CheckCircleOutlined sx={{ fontSize: 15 }} />
                Successful transaction
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1756a6]">
                  <ReceiptLongOutlined />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#172b4d]">
                    Payment breakdown
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Details of your arrears payment
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-100">
                {breakdown.map((item, index) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between gap-4 px-4 py-4">
                      <span className="text-xs text-gray-500 sm:text-sm">
                        {item.label}
                      </span>

                      <span
                        className={`text-sm font-bold ${
                          item.highlight
                            ? "text-emerald-600"
                            : "text-[#172b4d]"
                        }`}
                      >
                        ₦{formatAmount(item.value)}
                      </span>
                    </div>

                    {index !== breakdown.length - 1 && (
                      <Divider />
                    )}
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4 bg-blue-50/70 px-4 py-4">
                  <div>
                    <p className="text-xs font-semibold text-[#334b70]">
                      Remaining arrears
                    </p>
                    <p className="mt-1 text-[10px] text-gray-400">
                      Outstanding balance after payment
                    </p>
                  </div>

                  <span className="text-base font-extrabold text-[#1756a6]">
                    ₦{formatAmount(transaction.remaining_debt)}
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-gray-100 bg-[#f8fafc] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Transaction reference
                    </p>
                    <p className="mt-2 break-all text-xs font-semibold text-[#334b70]">
                      {transaction.transaction_reference}
                    </p>
                  </div>

                  <Tooltip title="Copy reference">
                    <IconButton
                      onClick={handleCopyReference}
                      size="small"
                      sx={{
                        color: "#1756a6",
                        bgcolor: "white",
                        border: "1px solid #e5eaf2",
                        borderRadius: "10px",
                      }}
                    >
                      <ContentCopyOutlined sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Tooltip>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => router.push("/customer/transactions")}
                  className="flex h-[50px] items-center justify-center gap-2 rounded-xl bg-[#1756a6] px-4 text-sm font-bold text-white transition hover:bg-[#124681]"
                >
                  View transactions
                  <ArrowForward sx={{ fontSize: 17 }} />
                </button>

                <button
                  type="button"
                  onClick={handleNewPayment}
                  className="flex h-[50px] items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-bold text-[#263653] transition hover:bg-gray-50"
                >
                  <Replay sx={{ fontSize: 18 }} />
                  Make another payment
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  /* =========================
     MAIN PAYMENT SCREEN
  ========================= */

  return (
    <main className="min-h-screen bg-[#f5f7fc]">
      {/* HEADER */}

      <header className="sticky top-0 z-20 flex h-[65px] items-center justify-center border-b border-gray-100 bg-white px-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="absolute left-4 flex h-10 w-10 items-center justify-center rounded-full text-[#263653] transition hover:bg-gray-100"
        >
          <ArrowBack fontSize="small" />
        </button>

        <h1 className="text-[15px] font-bold text-[#172b4d]">
          Clear arrears
        </h1>
      </header>

      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:pt-9">
        {/* PAGE INTRO */}

        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1756a6]">
            Account payments
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172b4d] sm:text-3xl">
            Clear your outstanding arrears
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
            Make a payment toward your outstanding electricity
            debt and keep your account in good standing.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_350px]">
          {/* PAYMENT FORM */}

          <div className="space-y-5">
            {/* INFORMATION BANNER */}

            <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#123c7a] via-[#1756a6] to-[#2478cf] p-5 text-white shadow-[0_10px_25px_rgba(23,86,166,0.15)] sm:p-7">
              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />
              <div className="absolute -bottom-20 right-28 h-44 w-44 rounded-full bg-white/5" />

              <div className="relative z-10 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                  <AccountBalanceWalletOutlined sx={{ fontSize: 25 }} />
                </div>

                <div>
                  <h3 className="text-base font-bold">
                    Pay your electricity arrears
                  </h3>

                  <p className="mt-2 max-w-lg text-xs leading-6 text-blue-100">
                    Enter an amount to reduce your outstanding
                    debt. Your payment will be allocated according
                    to the applicable arrears payment rules.
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-[11px] text-blue-100">
                <span className="flex items-center gap-2">
                  <ShieldOutlined sx={{ fontSize: 15 }} />
                  Secure payment
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircleOutlined sx={{ fontSize: 15 }} />
                  Transaction confirmation
                </span>
              </div>
            </section>

            {/* AMOUNT FORM */}

            <section className="rounded-[22px] border border-gray-100 bg-white p-5 shadow-[0_5px_20px_rgba(15,35,75,0.035)] sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#172b4d]">
                    Enter payment amount
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Choose how much you want to pay.
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1756a6]">
                  <CreditScoreOutlined />
                </div>
              </div>

              <label className="mb-2 block text-xs font-semibold text-[#475569]">
                Amount (NGN)
              </label>

              <div
                className={`flex h-[68px] items-center gap-3 rounded-2xl border bg-[#f8fafc] px-4 transition ${
                  paymentError
                    ? "border-red-300"
                    : "border-[#e7edf5] focus-within:border-[#1756a6]"
                }`}
              >
                <span className="text-2xl font-extrabold text-[#64748b]">
                  ₦
                </span>

                <input
                  type="text"
                  inputMode="numeric"
                  value={formatAmount(amount)}
                  onChange={(event) =>
                    handleAmountChange(event.target.value)
                  }
                  placeholder="0"
                  disabled={paymentStatus === "processing"}
                  className="w-full bg-transparent text-2xl font-extrabold text-[#172b4d] outline-none placeholder:text-gray-300"
                />
              </div>

              <div className="mt-2 flex items-center justify-between">
                <p className="text-[11px] text-gray-400">
                  Minimum payment: ₦100
                </p>

                <p className="text-[11px] font-medium text-[#1756a6]">
                  Nigerian Naira
                </p>
              </div>

              {/* PRESETS */}

              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold text-[#475569]">
                  Quick select amount
                </p>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {PRESET_AMOUNTS.map((preset) => {
                    const selected = numericAmount === preset;

                    return (
                      <button
                        key={preset}
                        type="button"
                        disabled={paymentStatus === "processing"}
                        onClick={() => {
                          setAmount(String(preset));
                          setPaymentError("");
                          setPaymentStatus("idle");
                        }}
                        className={`rounded-xl border px-3 py-3 text-xs font-bold transition ${
                          selected
                            ? "border-[#1756a6] bg-blue-50 text-[#1756a6] ring-1 ring-[#1756a6]"
                            : "border-gray-200 bg-white text-[#475569] hover:border-[#1756a6] hover:bg-blue-50/50"
                        }`}
                      >
                        ₦{formatAmount(preset)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ERROR */}

              {paymentError && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-3 text-red-600">
                  <ErrorOutlined sx={{ fontSize: 19 }} />

                  <p className="text-xs leading-5">
                    {paymentError}
                  </p>
                </div>
              )}

              {/* CTA */}

              <button
                type="button"
                onClick={handlePayDebt}
                disabled={
                  paymentStatus === "processing" ||
                  !numericAmount
                }
                className="mt-7 flex h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#1756a6] text-sm font-bold text-white shadow-[0_5px_15px_rgba(23,86,166,0.15)] transition hover:bg-[#124681] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FlashOn sx={{ fontSize: 20 }} />
                Continue to payment
                <ArrowForward sx={{ fontSize: 17 }} />
              </button>

              <p className="mt-4 text-center text-[11px] leading-5 text-gray-400">
                You will be asked to confirm your payment before
                it is submitted.
              </p>
            </section>
          </div>

          {/* RIGHT SIDEBAR */}

          <aside className="space-y-5">
            {/* PAYMENT SUMMARY */}

            <section className="rounded-[22px] border border-gray-100 bg-white p-5 shadow-[0_5px_20px_rgba(15,35,75,0.035)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1756a6]">
                  <ReceiptLongOutlined />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#172b4d]">
                    Payment summary
                  </h3>
                  <p className="mt-1 text-[11px] text-gray-400">
                    Review your payment
                  </p>
                </div>
              </div>

              <Divider sx={{ my: 3 }} />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-gray-500">
                    Payment purpose
                  </span>

                  <span className="text-xs font-semibold text-[#334b70]">
                    Electricity arrears
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-gray-500">
                    Payment amount
                  </span>

                  <span className="text-xs font-bold text-[#172b4d]">
                    ₦{formatAmount(amount)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-gray-500">
                    Minimum amount
                  </span>

                  <span className="text-xs font-semibold text-[#334b70]">
                    ₦100
                  </span>
                </div>
              </div>

              <Divider sx={{ my: 3 }} />

              <div className="rounded-xl bg-blue-50/80 p-4">
                <p className="text-[11px] font-semibold text-[#475569]">
                  Total payment
                </p>

                <p className="mt-2 text-2xl font-extrabold text-[#1756a6]">
                  ₦{formatAmount(amount)}
                </p>

                <p className="mt-2 text-[10px] leading-5 text-gray-500">
                  This is the amount you are submitting toward
                  your outstanding arrears.
                </p>
              </div>
            </section>

            {/* PAYMENT INFORMATION */}

            <section className="rounded-[22px] border border-gray-100 bg-white p-5 shadow-[0_5px_20px_rgba(15,35,75,0.035)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldOutlined />
                </div>

                <h3 className="text-sm font-bold text-[#172b4d]">
                  Important information
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <CheckCircleOutlined
                    sx={{
                      color: "#16a34a",
                      fontSize: 17,
                      mt: "1px",
                    }}
                  />

                  <p className="text-xs leading-5 text-gray-500">
                    Payments are applied toward your outstanding
                    electricity arrears.
                  </p>
                </div>

                <div className="flex gap-3">
                  <TrendingDown
                    sx={{
                      color: "#1756a6",
                      fontSize: 17,
                      mt: "1px",
                    }}
                  />

                  <p className="text-xs leading-5 text-gray-500">
                    Any excess payment may be credited to your
                    account based on applicable payment rules.
                  </p>
                </div>

                <div className="flex gap-3">
                  <ReceiptLongOutlined
                    sx={{
                      color: "#1756a6",
                      fontSize: 17,
                      mt: "1px",
                    }}
                  />

                  <p className="text-xs leading-5 text-gray-500">
                    Keep your transaction reference for future
                    enquiries.
                  </p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>

      {/* CONFIRMATION DIALOG */}

      <Dialog
        open={confirmationOpen}
        onClose={() => {
          if (paymentStatus !== "processing") {
            setConfirmationOpen(false);
          }
        }}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "22px",
              overflow: "hidden",
              mx: 2,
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
            fontWeight: 800,
            color: "#172b4d",
          }}
        >
          Confirm your payment
        </DialogTitle>

        <DialogContent sx={{ px: 3, py: 2 }}>
          <p className="text-xs leading-5 text-gray-500">
            Please review the payment details below before
            proceeding.
          </p>

          <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#123c7a] to-[#2478cf] px-4 py-6 text-center text-white">
            <p className="text-xs font-medium text-blue-100">
              Amount to pay
            </p>

            <p className="mt-2 text-3xl font-extrabold">
              ₦{formatAmount(amount)}
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-semibold text-blue-50">
              <FlashOn sx={{ fontSize: 14 }} />
              Electricity arrears payment
            </div>
          </div>

          <div className="mt-4 flex gap-3 rounded-xl border border-orange-100 bg-orange-50 p-3">
            <AccountBalanceWalletOutlined
              sx={{
                fontSize: 19,
                color: "#ea580c",
                mt: "1px",
              }}
            />

            <p className="text-[11px] leading-5 text-[#475569]">
              This amount will be applied toward your outstanding
              electricity arrears. Any excess may be credited
              to your account according to the applicable
              payment rules.
            </p>
          </div>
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
            onClick={() => setConfirmationOpen(false)}
            sx={{
              height: 46,
              borderRadius: "12px",
              borderColor: "#e2e8f0",
              color: "#475569",
              textTransform: "none",
              fontWeight: 700,
            }}
          >
            Cancel
          </Button>

          <Button
            fullWidth
            variant="contained"
            disabled={paymentStatus === "processing"}
            onClick={handleConfirmPayment}
            sx={{
              height: 46,
              borderRadius: "12px",
              backgroundColor: "#1756a6",
              textTransform: "none",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#124681",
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

// "use client";

// import { useState } from "react";

// import {
//   ArrowBack,
//   AccountBalanceWalletOutlined,
//   CheckCircleOutlined,
//   ErrorOutlined,
//   FlashOn,
//   Refresh,
// } from "@mui/icons-material";

// import {
//   Button,
//   CircularProgress,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Divider,
// } from "@mui/material";

// import { useRouter } from "next/navigation";

// import {
//   payDebt,
//   type DebtPayoffResponse,
// } from "@/app/services/debtService";

// const PRESET_AMOUNTS = [
//   1000,
//   2000,
//   5000,
//   10000,
//   20000,
// ];

// const formatAmount = (value: string | number) => {
//   const number = Number(value || 0);

//   return number.toLocaleString("en-NG", {
//     minimumFractionDigits: 0,
//     maximumFractionDigits: 2,
//   });
// };

// export default function ClearArrears() {
//   const router = useRouter();

//   const [amount, setAmount] = useState("1000");

//   const [paymentStatus, setPaymentStatus] = useState<
//     "idle" | "processing" | "success" | "failed"
//   >("idle");

//   const [paymentError, setPaymentError] = useState("");

//   const [confirmationOpen, setConfirmationOpen] =
//     useState(false);

//   const [transaction, setTransaction] =
//     useState<DebtPayoffResponse | null>(null);

//   const handleAmountChange = (value: string) => {
//     const numericValue = value.replace(/\D/g, "");

//     setAmount(numericValue);
//     setPaymentError("");
//     setPaymentStatus("idle");
//   };

//   const handlePayDebt = () => {
//     setPaymentError("");

//     const numericAmount = Number(amount);

//     if (!numericAmount || numericAmount <= 0) {
//       setPaymentError("Please enter a valid amount.");
//       return;
//     }

//     if (numericAmount < 100) {
//       setPaymentError("Minimum payment amount is ₦100.");
//       return;
//     }

//     setConfirmationOpen(true);
//   };

//   const handleConfirmPayment = async () => {
//     const numericAmount = Number(amount);

//     if (!numericAmount || numericAmount <= 0) {
//       setPaymentError("Please enter a valid amount.");
//       return;
//     }

//     try {
//       setPaymentError("");
//       setPaymentStatus("processing");

//       const response = await payDebt({
//         amount: amount,
//       });

//       console.log("DEBT PAYMENT RESPONSE:", response);

//       setTransaction(response);

//       setConfirmationOpen(false);

//       if (
//         response.status === "successful" ||
//         response.settled === true
//       ) {
//         setPaymentStatus("success");
//       } else {
//         setPaymentStatus("failed");

//         setPaymentError(
//           "Your debt payment could not be completed."
//         );
//       }
//     } catch (error) {
//       console.error("Debt payment failed:", error);

//       setPaymentStatus("failed");

//       setPaymentError(
//         error instanceof Error
//           ? error.message
//           : "Unable to process your arrears payment. Please try again."
//       );

//       setConfirmationOpen(false);
//     }
//   };

//   const handleNewPayment = () => {
//     setAmount("1000");
//     setPaymentError("");
//     setPaymentStatus("idle");
//     setTransaction(null);
//   };

//   /*
//    * =========================================================
//    * SUCCESS
//    * =========================================================
//    */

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
//             className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full text-[#1e293b] transition hover:bg-gray-100"
//           >
//             <ArrowBack fontSize="small" />
//           </button>

//           <h1 className="text-[16px] font-bold text-[#1e293b]">
//             Payment successful
//           </h1>
//         </header>

//         <div className="mx-auto max-w-5xl px-4 py-8">
//           <section className="rounded-[24px] bg-white p-6 text-center shadow-sm">

//             {/* SUCCESS ICON */}

//             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
//               <CheckCircleOutlined
//                 sx={{ fontSize: 50 }}
//               />
//             </div>

//             <h2 className="mt-5 text-2xl font-bold text-[#1e293b]">
//               Payment successful
//             </h2>

//             <p className="mt-2 text-sm text-gray-500">
//               Your arrears payment of{" "}
//               <strong>
//                 ₦{formatAmount(transaction.amount)}
//               </strong>{" "}
//               has been processed successfully.
//             </p>

//             {/* PAYMENT BREAKDOWN */}

//             <div className="mt-6 overflow-hidden rounded-2xl border border-[#edf0f5]">

//               {/* Amount */}

//               <div className="flex items-center justify-between px-4 py-3">
//                 <span className="text-sm text-gray-500">
//                   Amount paid
//                 </span>

//                 <span className="font-bold text-[#1e293b]">
//                   ₦{formatAmount(transaction.amount)}
//                 </span>
//               </div>

//               <Divider />

//               {/* Debt */}

//               <div className="flex items-center justify-between px-4 py-3">
//                 <span className="text-sm text-gray-500">
//                   Applied to arrears
//                 </span>

//                 <span className="font-bold text-[#1e293b]">
//                   ₦{formatAmount(transaction.to_debt)}
//                 </span>
//               </div>

//               <Divider />

//               {/* Excess */}

//               <div className="flex items-center justify-between px-4 py-3">
//                 <span className="text-sm text-gray-500">
//                   Excess credit
//                 </span>

//                 <span className="font-bold text-green-600">
//                   ₦{formatAmount(
//                     transaction.excess_to_credit
//                   )}
//                 </span>
//               </div>

//               <Divider />

//               {/* Discount */}

//               <div className="flex items-center justify-between px-4 py-3">
//                 <span className="text-sm text-gray-500">
//                   Discount
//                 </span>

//                 <span className="font-bold text-[#1e293b]">
//                   ₦{formatAmount(transaction.discount)}
//                 </span>
//               </div>

//               <Divider />

//               {/* Remaining Debt */}

//               <div className="flex items-center justify-between bg-[#f8fafc] px-4 py-3">
//                 <span className="text-sm font-medium text-gray-600">
//                   Remaining arrears
//                 </span>

//                 <span className="font-bold text-[#6175f5]">
//                   ₦{formatAmount(
//                     transaction.remaining_debt
//                   )}
//                 </span>
//               </div>
//             </div>

//             {/* REFERENCE */}

//             <p className="mt-5 text-xs text-gray-400">
//               Transaction reference
//             </p>

//             <p className="mt-1 break-all text-xs font-medium text-gray-600">
//               {transaction.transaction_reference}
//             </p>

//             {/* ACTIONS */}

//             <div className="mt-6 space-y-3">

//               <button
//                 type="button"
//                 onClick={() =>
//                   router.push(
//                     "/customer/transactions"
//                   )
//                 }
//                 className="flex h-12 w-full items-center justify-center rounded-xl bg-[#6175f5] text-sm font-semibold text-white transition hover:bg-[#4f63e6]"
//               >
//                 View transactions
//               </button>

//               <button
//                 type="button"
//                 onClick={handleNewPayment}
//                 className="flex h-12 w-full items-center justify-center rounded-xl border border-gray-200 bg-white text-sm font-semibold text-[#1e293b] transition hover:bg-gray-50"
//               >
//                 Make another payment
//               </button>
//             </div>
//           </section>
//         </div>
//       </main>
//     );
//   }

//   /*
//    * =========================================================
//    * MAIN FORM
//    * =========================================================
//    */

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
//           Clear arrears
//         </h1>
//       </header>

//       <div className="mx-auto w-full max-w-7xl px-3 pb-8 pt-4">

//         {/* INFORMATION CARD */}

//         <section className="rounded-[20px] border border-[#edf0f5] bg-white p-5">

//           <div className="flex items-start gap-3">

//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-orange-50 text-orange-500">
//               <AccountBalanceWalletOutlined
//                 sx={{ fontSize: 22 }}
//               />
//             </div>

//             <div>
//               <h2 className="text-[16px] font-bold text-[#1e293b]">
//                 Pay outstanding arrears
//               </h2>

//               <p className="mt-1 text-[12px] leading-5 text-gray-500">
//                 Enter the amount you want to pay toward
//                 your outstanding electricity debt.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* AMOUNT */}

//         <section className="mt-3 rounded-[20px] border border-[#edf0f5] bg-white p-4">

//           <h3 className="mb-2 text-[14px] font-semibold text-[#1e293b]">
//             Payment amount
//           </h3>

//           <div className="flex h-[55px] items-center gap-2 rounded-[14px] border border-[#edf0f5] bg-[#f7f8fc] px-4">

//             <span className="text-[22px] font-bold text-[#64748b]">
//               ₦
//             </span>

//             <input
//               type="text"
//               inputMode="numeric"
//               value={formatAmount(amount)}
//               onChange={(event) =>
//                 handleAmountChange(
//                   event.target.value
//                 )
//               }
//               placeholder="Enter amount"
//               className="w-full bg-transparent text-[22px] font-bold text-[#1e293b] outline-none"
//             />
//           </div>

//           {/* PRESETS */}

//           <div className="mt-3 flex flex-wrap gap-2">

//             {PRESET_AMOUNTS.map((preset) => {

//               const selected =
//                 Number(amount) === preset;

//               return (
//                 <button
//                   key={preset}
//                   type="button"
//                   onClick={() => {
//                     setAmount(String(preset));
//                     setPaymentError("");
//                     setPaymentStatus("idle");
//                   }}
//                   className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
//                     selected
//                       ? "border-[#6175f5] bg-[#6175f5] text-white"
//                       : "border-[#edf0f5] bg-white text-[#1e293b] hover:border-[#6175f5]"
//                   }`}
//                 >
//                   ₦{formatAmount(preset)}
//                 </button>
//               );
//             })}
//           </div>

//           {/* ERROR */}

//           {paymentError && (
//             <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-3 py-3 text-xs font-medium text-red-600">

//               <ErrorOutlined
//                 sx={{ fontSize: 16 }}
//               />

//               <span>{paymentError}</span>
//             </div>
//           )}

//           {/* BUTTON */}

//           <button
//             type="button"
//             onClick={handlePayDebt}
//             disabled={
//               paymentStatus === "processing"
//             }
//             className="mt-5 flex h-[51px] w-full items-center justify-center gap-2 rounded-[15px] bg-[#6175f5] text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#4f63e6] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             <FlashOn sx={{ fontSize: 20 }} />

//             Pay ₦{formatAmount(amount)}
//           </button>

//           <p className="mt-3 text-center text-[11px] leading-5 text-gray-400">
//             Your payment will be applied to your
//             outstanding arrears.
//           </p>
//         </section>
//       </div>

//       {/* =====================================================
//           CONFIRMATION DIALOG
//       ===================================================== */}

//       <Dialog
//         open={confirmationOpen}
//         onClose={() => {
//           if (
//             paymentStatus !== "processing"
//           ) {
//             setConfirmationOpen(false);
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
//           Confirm arrears payment
//         </DialogTitle>

//         <DialogContent sx={{ px: 3, py: 2 }}>

//           <div className="space-y-4">

//             {/* AMOUNT */}

//             <div className="rounded-2xl bg-[#f6f7fb] px-4 py-5 text-center">

//               <p className="text-[12px] font-medium text-[#718096]">
//                 Amount to pay
//               </p>

//               <p className="mt-1 text-[30px] font-bold text-[#1e293b]">
//                 ₦{formatAmount(amount)}
//               </p>
//             </div>

//             {/* NOTICE */}

//             <div className="flex gap-2 rounded-xl bg-orange-50 px-3 py-3">

//               <AccountBalanceWalletOutlined
//                 sx={{
//                   fontSize: 18,
//                   color: "#f97316",
//                 }}
//               />

//               <p className="text-[11px] leading-5 text-[#475569]">
//                 This amount will be applied toward
//                 your outstanding electricity arrears.
//                 Any excess may be credited to your
//                 account according to the payment
//                 rules.
//               </p>
//             </div>

//           </div>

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
//             disabled={
//               paymentStatus === "processing"
//             }
//             onClick={() =>
//               setConfirmationOpen(false)
//             }
//             sx={{
//               height: 46,
//               borderRadius: "13px",
//               borderColor: "#e2e8f0",
//               color: "#475569",
//               textTransform: "none",
//               fontWeight: 600,
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             fullWidth
//             variant="contained"
//             disabled={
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

