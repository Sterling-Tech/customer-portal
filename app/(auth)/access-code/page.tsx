
"use client";

import { FormEvent, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

import {
  ArrowBack,
  EmailOutlined,
  LockOutlined,
  Shield,
  InfoOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  ArrowForwardRounded,
  VerifiedUserOutlined,
  SecurityOutlined,
  PersonSearchOutlined,
  LoginRounded,
  CheckCircleOutlineRounded,
} from "@mui/icons-material";

import { useRouter } from "next/navigation";
import axios from "axios";
import { securityLogin } from "@/app/services/authService";

interface GateSignInProps {
  onSignIn?: (email: string, password: string) => void;
  onBack?: () => void;
  onBackToCustomer?: () => void;
}

export default function GateSignIn({
  onSignIn,
  onBack,
  onBackToCustomer,
}: GateSignInProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await securityLogin({
        email: email.trim(),
        password,
      });

      console.log("SECURITY LOGIN RESPONSE:", response);

      const data = response || {};

      if (!data?.access || !data?.refresh) {
        setError(
          "Login failed. The server did not return valid login tokens."
        );
        return;
      }

      localStorage.setItem("security_access", data.access);
      localStorage.setItem("security_refresh", data.refresh);

      onSignIn?.(email.trim(), password);

      router.push("/security/dashboard");
    } catch (err: unknown) {
      console.error("SECURITY LOGIN ERROR:", err);

      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const serverMessage =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.response?.data?.error;

        if (status === 202) {
          setError(
            "Two-factor authentication is currently not supported."
          );
        } else if (status === 400 || status === 401) {
          setError(serverMessage || "Invalid email or password.");
        } else if (status === 403) {
          setError(
            serverMessage ||
              "You are not authorized to access the security portal."
          );
        } else if (!err.response) {
          setError(
            "Unable to connect to the server. Please check your network connection."
          );
        } else {
          setError(
            serverMessage || "Something went wrong while signing in."
          );
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  const handleCustomerLogin = () => {
    if (onBackToCustomer) {
      onBackToCustomer();
    } else {
      router.push("/login");
    }
  };

  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      minHeight: "54px",
      borderRadius: "12px",
      backgroundColor: "#fff",
      fontSize: "14px",

      "& fieldset": {
        borderColor: "#E2E8F0",
      },

      "&:hover fieldset": {
        borderColor: "#94A3B8",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#2864E8",
        borderWidth: "1.5px",
      },
    },

    "& .MuiInputBase-input": {
      paddingTop: "15px",
      paddingBottom: "15px",
    },
  };

  return (
    <Box className="min-h-screen bg-[#F5F7FB] lg:grid lg:grid-cols-2">

      {/* LEFT BRANDING PANEL */}
      <Box className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101D3D] via-[#142D59] to-[#1D4E91] px-12 py-10 text-white lg:flex xl:px-20 xl:py-14">

        {/* Background decorations */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute right-10 top-40 h-64 w-64 rounded-full border border-white/10" />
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
            <h2 className="text-xl font-bold tracking-wide">
              STERLING
            </h2>
            <p className="text-[11px] tracking-[3px] text-blue-200">
              SECURITY PORTAL
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 my-16 max-w-xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-blue-100">
            <Shield fontSize="small" />
            Authorized personnel only
          </div>

          <h1 className="text-4xl font-bold leading-[1.2] xl:text-5xl">
            Secure your estate,
            <span className="block text-blue-300">
              one entry at a time.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-blue-100/80">
            Access the Sterling Gate Security Portal to manage visitor
            verification and help maintain a safe and organized estate.
          </p>

          {/* Features */}
          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <PersonSearchOutlined className="text-blue-300" />
              </div>

              <div>
                <h3 className="font-semibold">
                  Visitor verification
                </h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  Check visitor information before granting access.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <VerifiedUserOutlined className="text-blue-300" />
              </div>

              <div>
                <h3 className="font-semibold">
                  Controlled estate access
                </h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  Support a safer and more controlled entry process.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <SecurityOutlined className="text-blue-300" />
              </div>

              <div>
                <h3 className="font-semibold">
                  Authorized security access
                </h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  Dedicated sign-in for estate security personnel.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-blue-100/70">
          <p>© {new Date().getFullYear()} Sterling. All rights reserved.</p>

          <div className="flex items-center gap-2">
            <Shield fontSize="small" />
            Secure access portal
          </div>
        </div>
      </Box>

      {/* RIGHT SIGN-IN PANEL */}
      <Box className="flex min-h-screen flex-col justify-center px-5 py-8 sm:px-8 lg:px-12">

        <div className="mx-auto w-full max-w-[440px]">

          {/* Back button */}
          <button
            type="button"
            onClick={handleBack}
            className="mb-8 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
          >
            <ArrowBack fontSize="small" />
            Go back
          </button>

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

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Shield fontSize="medium" />
            </div>

            <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600">
              SECURITY PORTAL
            </p>

            <Typography
              component="h1"
              className="!text-3xl !font-bold !tracking-tight !text-slate-900"
            >
              Gate sign in
            </Typography>

            <Typography
              component="p"
              className="!mt-3 !text-sm !leading-6 !text-slate-500"
            >
              Welcome back. Sign in with your authorized security
              account to manage estate visitor access.
            </Typography>
          </div>

          {/* Security badge */}
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
              <VerifiedUserOutlined />
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-800">
                Restricted access
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                For authorized estate security personnel only.
              </p>
            </div>
          </div>

          {/* Error */}
          {error && (
            <Alert
              severity="error"
              className="!mb-5 !rounded-xl"
            >
              {error}
            </Alert>
          )}

          {/* Form */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Work email address
              </label>

              <TextField
                fullWidth
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                type="email"
                required
                autoComplete="email"
                disabled={loading}
                sx={textFieldStyles}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined className="text-slate-400" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
              </div>

              <TextField
                fullWidth
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                disabled={loading}
                sx={textFieldStyles}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined className="text-slate-400" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowPassword((prev) => !prev)
                          }
                          edge="end"
                          size="small"
                          aria-label={
                            showPassword
                              ? "Hide password"
                              : "Show password"
                          }
                        >
                          {showPassword ? (
                            <VisibilityOffOutlined className="text-slate-400" />
                          ) : (
                            <VisibilityOutlined className="text-slate-400" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading || !email.trim() || !password}
              endIcon={
                !loading ? <ArrowForwardRounded /> : undefined
              }
              className="!mt-7 !h-[54px] !rounded-xl !bg-[#2864e8] !text-sm !font-semibold !normal-case !shadow-lg !shadow-blue-600/20 hover:!bg-[#1d58d8] disabled:!opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in...
                </span>
              ) : (
                "Sign in to security portal"
              )}
            </Button>
          </Box>

          {/* Information */}
          <Alert
            icon={<InfoOutlined fontSize="small" />}
            severity="info"
            className="!mt-7 !rounded-xl !border !border-slate-200 !bg-slate-50 !text-slate-600"
            sx={{
              "& .MuiAlert-icon": {
                color: "#64748B",
              },
            }}
          >
            <Typography className="!text-xs !leading-5">
              Residents should not sign in here. Use the customer
              portal with your meter or account number instead.
            </Typography>
          </Alert>

          {/* Customer login link */}
          <div className="mt-8 border-t border-slate-100 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Are you a resident?
            </p>

            <Button
              onClick={handleCustomerLogin}
              endIcon={<ArrowForwardRounded />}
              className="!mt-2 !normal-case !font-semibold !text-blue-600 hover:!bg-blue-50"
            >
              Go to customer sign in
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
            <CheckCircleOutlineRounded fontSize="small" />
            Sterling secure access
          </div>

        </div>
      </Box>
    </Box>
  );
}


// "use client";

// import { FormEvent, useState } from "react";
// import {
//     Box,
//     Button,
//     IconButton,
//     InputAdornment,
//     TextField,
//     Typography,
//     Alert,
// } from "@mui/material";

// import {
//     ArrowBack,
//     EmailOutlined,
//     LockOutlined,
//     Shield,
//     InfoOutlined,
// } from "@mui/icons-material";

// import { useRouter } from "next/navigation";
// import axios from "axios";
// import { securityLogin } from "@/app/services/authService";


// interface GateSignInProps {
//     onSignIn?: (email: string, password: string) => void;
//     onBack?: () => void;
//     onBackToCustomer?: () => void;
// }

// export default function GateSignIn({
//     onSignIn,
//     onBack,
//     onBackToCustomer,
// }: GateSignInProps) {
//     const router = useRouter();

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     const [showPassword, setShowPassword] = useState(false);
//     const [loading, setLoading] = useState(false);

//     const [error, setError] = useState("");


//     const handleSubmit = async (
//         e: FormEvent<HTMLFormElement>
//     ) => {
//         e.preventDefault();
//         setError("");

//         if (!email.trim() || !password) {
//             setError("Please enter your email and password.");
//             return;
//         }

//         try {
//             setLoading(true);

//             const response = await securityLogin({
//                 email: email.trim(),
//                 password,
//             });

//             console.log("SECURITY LOGIN RESPONSE:", response);

//             /*
//              * The API documentation says:
//              *
//              * 200 → Login successful
//              * 202 → OTP required
//              *
//              * Since 2FA/OTP is disabled for now, we handle this as an error path
//              * from the Axios response rather than from the typed login payload.
//              */

//             const data = response || {};

//             if (!data?.access || !data?.refresh) {
//                 setError("Login failed. The server did not return valid login tokens.");
//                 return;
//             }

//             /*
//              * Save the tokens if your security portal needs
//              * authenticated API requests after login.
//              */
//             localStorage.setItem("security_access", data.access);
//             localStorage.setItem("security_refresh", data.refresh);

//             /*
//              * Optional callback to parent.
//              */
//             onSignIn?.(email.trim(), password);

//             /*
//              * Redirect to your security dashboard.
//              *
//              * Change this route if your actual dashboard
//              * has a different path.
//              */
//             router.push("/security/dashboard");
//         } catch (err) {
//             console.error("SECURITY LOGIN ERROR:", err);

//             if (axios.isAxiosError(err)) {
//                 const status = err.response?.status;
//                 const serverMessage =
//                     err.response?.data?.detail ||
//                     err.response?.data?.message ||
//                     err.response?.data?.error;

//                 if (status === 202) {
//                     setError(
//                         "Two-factor authentication is currently not supported."
//                     );
//                     return;
//                 }

//                 if (status === 400) {
//                     setError(serverMessage || "Invalid email or password.");
//                 } else if (status === 401) {
//                     setError(serverMessage || "Invalid email or password.");
//                 } else if (status === 403) {
//                     setError(
//                         serverMessage ||
//                         "You are not authorized to access the security portal."
//                     );
//                 } else if (!err.response) {
//                     setError(
//                         "Unable to connect to the server. Please check your network connection."
//                     );
//                 } else {
//                     setError(
//                         serverMessage ||
//                         "Something went wrong while signing in."
//                     );
//                 }
//             } else {
//                 setError("Something went wrong. Please try again.");
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <Box className="min-h-screen bg-[#F8FAFC] flex flex-col">
//             {/* Top App Bar */}
//             <Box className="flex items-center gap-3 px-4 py-1s bg-white border-b border-gray-100">
//                 <IconButton
//                     onClick={() => {
//                         if (onBack) {
//                             onBack();
//                         } else {
//                             router.back();
//                         }
//                     }}
//                     size="small"
//                     // className="bg-indigo-400 hover:bg-indigo-500"
//                     aria-label="Go back"
//                 >
//                     <ArrowBack fontSize="small" className="text-indigo-500"/>
//                 </IconButton>

//                 <Box>
//                     <Typography
//                         variant="subtitle1"
//                         className="font-bold text-gray-900 leading-tight"
//                     >
//                         Gate access
//                     </Typography>

//                     <Typography
//                         variant="caption"
//                         className="text-indigo-500"
//                     >
//                         Security sign in
//                     </Typography>
//                 </Box>
//             </Box>

//             {/* Main Content */}
//             <Box className="flex-1 flex flex-col items-center px-6 pt-4 pb-8">

//                 <div className="flex justify-center mb-5">
//                     <div className="h-20 w-32 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center">
//                         <img
//                             src="/sterlingLogo2.jpeg"
//                             alt="Company logo"
//                             className="h-20 w-20 object-contain"
//                         />
//                     </div>
//                 </div>

//                 <Typography
//                     variant="overline"
//                     className="tracking-widest text-gray-500 mb-1"
//                 >
//                     SECURITY PORTAL
//                 </Typography>

//                 <Typography
//                     variant="h5"
//                     className="font-bold text-gray-900 mb-2 text-center"
//                 >
//                     Gate sign in
//                 </Typography>

//                 <Typography
//                     variant="body2"
//                     className="text-gray-500 text-center max-w-xs mb-8 leading-relaxed"
//                 >
//                     For estate security only. Sign in with the account
//                     the estate issued you to check and admit visitors.
//                 </Typography>

//                 {/* Error */}
//                 {error && (
//                     <Alert
//                         severity="error"
//                         className="w-full max-w-sm mb-5 !rounded-xl"
//                     >
//                         {error}
//                     </Alert>
//                 )}

//                 {/* Form */}
//                 <Box
//                     component="form"
//                     onSubmit={handleSubmit}
//                     className="w-full max-w-sm mt-5 space-y-5"
//                 >
//                     <div className="flex items-center gap-2">
//                         <TextField
//                             fullWidth
//                             placeholder="Work email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             type="email"
//                             required
//                             autoComplete="email"
//                             slotProps={{
//                                 input: {
//                                     startAdornment: (
//                                         <InputAdornment position="start">
//                                             <EmailOutlined className="text-gray-400" />
//                                         </InputAdornment>
//                                     ),
//                                 },
//                             }}
//                             sx={{
//                                 "& .MuiOutlinedInput-root": {
//                                     borderRadius: "9999px",
//                                     backgroundColor: "white",

//                                     "& fieldset": {
//                                         borderColor: "#E2E8F0",
//                                     },

//                                     "&:hover fieldset": {
//                                         borderColor: "#CBD5E1",
//                                     },

//                                     "&.Mui-focused fieldset": {
//                                         borderColor: "#6366F1",
//                                         borderWidth: "1.5px",
//                                     },
//                                 },
//                             }}
//                         />
//                     </div>

//                     <div className="flex items-center gap-2">
//                         <TextField
//                             fullWidth
//                             placeholder="Password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             type={showPassword ? "text" : "password"}
//                             required
//                             autoComplete="current-password"
//                             slotProps={{
//                                 input: {
//                                     startAdornment: (
//                                         <InputAdornment position="start">
//                                             <LockOutlined className="text-gray-400" />
//                                         </InputAdornment>
//                                     ),

//                                     endAdornment: (
//                                         <InputAdornment position="end">
//                                             <Button
//                                                 type="button"
//                                                 size="small"
//                                                 onClick={() =>
//                                                     setShowPassword((prev) => !prev)
//                                                 }
//                                                 className="text-indigo-600 font-medium normal-case min-w-0 px-2"
//                                             >
//                                                 {showPassword ? "Hide" : "Show"}
//                                             </Button>
//                                         </InputAdornment>
//                                     ),
//                                 },
//                             }}
//                             sx={{
//                                 "& .MuiOutlinedInput-root": {
//                                     borderRadius: "9999px",
//                                     backgroundColor: "white",

//                                     "& fieldset": {
//                                         borderColor: "#E2E8F0",
//                                     },

//                                     "&:hover fieldset": {
//                                         borderColor: "#CBD5E1",
//                                     },

//                                     "&.Mui-focused fieldset": {
//                                         borderColor: "#6366F1",
//                                         borderWidth: "1.5px",
//                                     },
//                                 },
//                             }}
//                         />
//                     </div>
//                     <Button
//                         type="submit"
//                         fullWidth
//                         variant="contained"
//                         disabled={
//                             loading ||
//                             !email.trim() ||
//                             !password
//                         }
//                         endIcon={
//                             !loading ? (
//                                 <span className="text-lg">→</span>
//                             ) : undefined
//                         }
//                         className="!rounded-full !py-3 !text-base !font-semibold !normal-case !bg-[#6366F1] hover:!bg-[#4F46E5] !shadow-md"
//                     >
//                         {loading ? "Signing in..." : "Sign in"}
//                     </Button>

//                 </Box>

//                 {/* Info Banner */}
//                 <Alert
//                     icon={<InfoOutlined fontSize="small" />}
//                     severity="info"
//                     className="mt-8 w-full max-w-sm !rounded-xl !bg-gray-50 !text-gray-600 border border-gray-100"
//                     sx={{
//                         "& .MuiAlert-icon": {
//                             color: "#64748B",
//                         },
//                     }}
//                 >
//                     Residents do not sign in here. Go back and use your
//                     meter or account number instead.
//                 </Alert>

//                 {/* Footer */}
//                 <Button
//                     onClick={() => {
//                         if (onBackToCustomer) {
//                             onBackToCustomer();
//                         } else {
//                             router.push("/login");
//                         }
//                     }}
//                     className="mt-6 !normal-case !text-indigo-600 !font-medium"
//                 >
//                     Back to customer sign in
//                 </Button>
//             </Box>
//         </Box>
//     );
// }
