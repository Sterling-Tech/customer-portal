

"use client";

import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  Chip,
} from "@mui/material";

import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import {
  admitVisitor,
  verifyAccessCode,
  VisitorAccessCodeResponse,
} from "@/app/services/accessCode";

import AccessCodeResultCard from "@/app/components/accessCode/Visitors";
import { InfoOutlined } from "@mui/icons-material";

export default function AccessCodePage() {
  const router = useRouter();

  const [code, setCode] = useState("");

  const [result, setResult] =
    useState<VisitorAccessCodeResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [admitting, setAdmitting] = useState(false);
  const [admitted, setAdmitted] = useState(false);

  // ==================================
  // VERIFY ACCESS CODE
  // ==================================

  const handleVerify = async () => {
    const cleanCode = code.trim();

    if (!cleanCode) {
      toast.error("Please enter an access code.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);
      setAdmitted(false);

      const response = await verifyAccessCode({
        code: cleanCode,
      });

      setResult(response);

      toast.success("Access code verified successfully.");
    } catch (error) {
      console.error("ACCESS CODE VERIFICATION ERROR:", error);
      toast.error("Unable to verify this access code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ==================================
  // ADMIT VISITOR
  // ==================================

  const handleAdmit = async () => {
    const cleanCode = code.trim();

    if (!cleanCode) {
      toast.error("Please enter an access code.");
      return;
    }

    try {
      setAdmitting(true);

      const response = await admitVisitor({
        code: cleanCode,
      });

      setResult(response);
      setAdmitted(true);

      toast.success("Visitor admitted successfully.");
    } catch (error) {
      console.error("VISITOR ADMISSION ERROR:", error);
      toast.error("Unable to admit visitor. Please try again.");
    } finally {
      setAdmitting(false);
    }
  };

  // ==================================
  // KEYBOARD HANDLING
  // ==================================

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter" && !loading && !admitting) {
      handleVerify();
    }
  };

  // ==================================
  // RESET FORM
  // ==================================

  const handleReset = () => {
    setCode("");
    setResult(null);
    setAdmitted(false);
    setLoading(false);
    setAdmitting(false);
  };

  const handleCodeChange = (value: string) => {
    setCode(value);

    // Clear previous result when the code changes.
    if (result) {
      setResult(null);
      setAdmitted(false);
    }
  };

  return (
    <Box className="min-h-screen bg-[#F5F7FB]">

      {/* ================================== */}
      {/* TOP NAVIGATION */}
      {/* ================================== */}

      <Box className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-md sm:px-8 lg:px-12">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142D59] shadow-sm">
              <ShieldOutlinedIcon className="text-white" />
            </div>

            <div>
              <Typography className="!text-base !font-bold !text-slate-900">
                Sterling Security
              </Typography>

              <Typography className="!text-xs !text-slate-500">
                Estate Access Management
              </Typography>
            </div>

          </div>

          <Button
            onClick={() => router.push("/login")}
            variant="outlined"
            startIcon={<ArrowBackRoundedIcon />}
            className="!rounded-xl !border-slate-200 !px-3 !py-2 !text-xs !font-semibold !normal-case !text-slate-600 hover:!bg-slate-50 sm:!px-4 sm:!text-sm"
          >
            Back to Login
          </Button>

        </div>

      </Box>

      {/* ================================== */}
      {/* MAIN CONTENT */}
      {/* ================================== */}

      <Box className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10 lg:px-12">

        {/* PAGE HEADING */}
        <div className="mb-8">

          <div className="mb-3 flex items-center gap-2">
            <Chip
              icon={<SecurityOutlinedIcon />}
              label="SECURITY OPERATIONS"
              size="small"
              className="!rounded-lg !bg-blue-50 !font-semibold !text-blue-700"
            />
          </div>

          <Typography
            component="h1"
            className="!text-2xl !font-bold !tracking-tight !text-slate-900 sm:!text-3xl"
          >
            Visitor Access Management
          </Typography>

          <Typography className="!mt-2 !max-w-2xl !text-sm !leading-6 !text-slate-500">
            Verify visitor access codes and securely record visitor
            admissions at your estate gate.
          </Typography>

        </div>

        {/* ================================== */}
        {/* DASHBOARD SUMMARY */}
        {/* ================================== */}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Verification */}
          <Card
            elevation={0}
            className="!rounded-2xl !border !border-slate-200 !bg-white"
          >
            <CardContent className="!flex !items-center !gap-4 !p-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <PersonSearchOutlinedIcon />
              </div>

              <div>
                <Typography className="!text-xs !font-medium !text-slate-500">
                  Verification
                </Typography>

                <Typography className="!mt-1 !text-sm !font-bold !text-slate-900">
                  Check visitor codes
                </Typography>
              </div>

            </CardContent>
          </Card>

          {/* Admission */}
          <Card
            elevation={0}
            className="!rounded-2xl !border !border-slate-200 !bg-white"
          >
            <CardContent className="!flex !items-center !gap-4 !p-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <VerifiedUserOutlinedIcon />
              </div>

              <div>
                <Typography className="!text-xs !font-medium !text-slate-500">
                  Admission
                </Typography>

                <Typography className="!mt-1 !text-sm !font-bold !text-slate-900">
                  Record visitor entry
                </Typography>
              </div>

            </CardContent>
          </Card>

          {/* Security */}
          <Card
            elevation={0}
            className="!rounded-2xl !border !border-slate-200 !bg-white"
          >
            <CardContent className="!flex !items-center !gap-4 !p-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <LockOutlinedIcon />
              </div>

              <div>
                <Typography className="!text-xs !font-medium !text-slate-500">
                  Security
                </Typography>

                <Typography className="!mt-1 !text-sm !font-bold !text-slate-900">
                  Authorized access
                </Typography>
              </div>

            </CardContent>
          </Card>

        </div>

        {/* ================================== */}
        {/* MAIN DASHBOARD GRID */}
        {/* ================================== */}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

          {/* ACCESS CODE CARD */}
          <div className="lg:col-span-2">

            <Card
              elevation={0}
              className="overflow-hidden !rounded-2xl !border !border-slate-200 !bg-white"
            >

              {/* Card Header */}
              <div className="bg-gradient-to-r from-[#142D59] to-[#2864A5] px-6 py-6 text-white sm:px-8">

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                    <ConfirmationNumberOutlinedIcon className="!text-3xl" />
                  </div>

                  <div>
                    <Typography className="!text-lg !font-bold !text-white">
                      Verify Visitor Access
                    </Typography>

                    <Typography className="!mt-1 !text-xs !text-blue-100 sm:!text-sm">
                      Enter the access code provided by the visitor.
                    </Typography>
                  </div>

                </div>

              </div>

              <CardContent className="!p-6 sm:!p-8">

                <Stack spacing={3}>

                  <div>
                    <Typography className="!mb-2 !text-sm !font-semibold !text-slate-800">
                      Visitor access code
                    </Typography>

                    <TextField
                      fullWidth
                      placeholder="Enter visitor access code"
                      variant="outlined"
                      value={code}
                      onChange={(event) =>
                        handleCodeChange(event.target.value)
                      }
                      onKeyDown={handleKeyDown}
                      disabled={loading || admitting}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchRoundedIcon className="text-slate-400" />
                            </InputAdornment>
                          ),
                        },
                        htmlInput: {
                          maxLength: 20,
                          autoComplete: "off",
                          "aria-label": "Visitor access code",
                        },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          minHeight: 58,
                          borderRadius: "12px",
                          backgroundColor: "#F8FAFC",
                          fontSize: "14px",

                          "& fieldset": {
                            borderColor: "#E2E8F0",
                          },

                          "&:hover fieldset": {
                            borderColor: "#94A3B8",
                          },

                          "&.Mui-focused fieldset": {
                            borderColor: "#2864E8",
                          },
                        },
                      }}
                    />

                    <Typography className="!mt-2 !text-xs !text-slate-400">
                      Enter the code exactly as provided by the visitor.
                    </Typography>
                  </div>

                  <Divider />

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={handleVerify}
                      disabled={
                        loading ||
                        admitting ||
                        !code.trim()
                      }
                      startIcon={<SearchRoundedIcon />}
                      className="!h-[52px] !rounded-xl !border-blue-600 !font-semibold !normal-case !text-blue-600 hover:!bg-blue-50 disabled:!border-slate-200 disabled:!text-slate-400"
                    >
                      {loading ? "Verifying..." : "Verify Access Code"}
                    </Button>

                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleAdmit}
                      disabled={
                        admitting ||
                        loading ||
                        !code.trim() ||
                        !result ||
                        admitted
                      }
                      startIcon={
                        admitted ? (
                          <CheckCircleOutlineRoundedIcon />
                        ) : (
                          <LoginRoundedIcon />
                        )
                      }
                      className="!h-[52px] !rounded-xl !bg-[#2864E8] !font-semibold !normal-case !shadow-md !shadow-blue-600/20 hover:!bg-[#1D58D8] disabled:!bg-slate-200 disabled:!text-slate-400 disabled:!shadow-none"
                    >
                      {admitting
                        ? "Admitting visitor..."
                        : admitted
                          ? "Visitor Admitted"
                          : "Admit Visitor"}
                    </Button>

                  </div>

                  {/* Reset */}
                  {(result || code) && (
                    <div className="flex justify-end">
                      <Button
                        onClick={handleReset}
                        disabled={loading || admitting}
                        className="!text-xs !font-semibold !normal-case !text-slate-500 hover:!text-blue-600"
                      >
                        Clear and start again
                      </Button>
                    </div>
                  )}

                </Stack>

              </CardContent>

            </Card>

            {/* VERIFICATION NOTICE */}
            {!admitted && result && (
              <Alert
                severity="info"
                icon={<InfoOutlined />}
                className="!mt-5 !rounded-xl !border !border-blue-100 !bg-blue-50 !text-blue-800"
              >
                <Typography className="!text-sm !leading-6">
                  Access code verified. Verification alone does not admit
                  the visitor. Click <strong>Admit Visitor</strong> to
                  consume the code and record the admission.
                </Typography>
              </Alert>
            )}

            {/* ADMISSION SUCCESS */}
            {admitted && (
              <Alert
                severity="success"
                icon={<CheckCircleOutlineRoundedIcon />}
                className="!mt-5 !rounded-xl"
              >
                <Typography className="!text-sm !font-semibold">
                  Visitor successfully admitted.
                </Typography>
                <Typography className="!mt-1 !text-xs">
                  The admission has been recorded successfully.
                </Typography>
              </Alert>
            )}

            {/* VISITOR RESULT */}
            {result && (
              <Box className="mt-6">
                <AccessCodeResultCard
                  data={result}
                  admitted={admitted}
                />
              </Box>
            )}

          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-5">

            {/* Security Information */}
            <Card
              elevation={0}
              className="!rounded-2xl !border !border-slate-200 !bg-white"
            >
              <CardContent className="!p-6">

                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <ShieldOutlinedIcon />
                  </div>

                  <Typography className="!font-bold !text-slate-900">
                    Security Guidelines
                  </Typography>
                </div>

                <div className="space-y-5">

                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                      1
                    </div>

                    <div>
                      <Typography className="!text-sm !font-semibold !text-slate-800">
                        Verify the code
                      </Typography>
                      <Typography className="!mt-1 !text-xs !leading-5 !text-slate-500">
                        Enter the visitor's access code and verify
                        that it is valid.
                      </Typography>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                      2
                    </div>

                    <div>
                      <Typography className="!text-sm !font-semibold !text-slate-800">
                        Confirm visitor details
                      </Typography>
                      <Typography className="!mt-1 !text-xs !leading-5 !text-slate-500">
                        Review the verification result before
                        proceeding.
                      </Typography>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-xs font-bold text-green-600">
                      3
                    </div>

                    <div>
                      <Typography className="!text-sm !font-semibold !text-slate-800">
                        Admit the visitor
                      </Typography>
                      <Typography className="!mt-1 !text-xs !leading-5 !text-slate-500">
                        Record the admission only after successful
                        verification.
                      </Typography>
                    </div>
                  </div>

                </div>

              </CardContent>
            </Card>

            {/* Important Notice */}
            <Card
              elevation={0}
              className="!rounded-2xl !border !border-amber-200 !bg-amber-50"
            >
              <CardContent className="!p-6">

                <div className="mb-3 flex items-center gap-2">
                  <InfoOutlinedIcon className="text-amber-600" />

                  <Typography className="!font-bold !text-amber-900">
                    Important Notice
                  </Typography>
                </div>

                <Typography className="!text-xs !leading-6 !text-amber-800">
                  Never admit a visitor based solely on a displayed
                  access code. Always complete verification and
                  follow your estate's visitor admission procedures.
                </Typography>

              </CardContent>
            </Card>

            {/* Portal Status */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
                <CheckCircleOutlineRoundedIcon fontSize="small" />
              </div>

              <div>
                <Typography className="!text-xs !font-semibold !text-slate-800">
                  Security portal
                </Typography>

                <Typography className="!mt-0.5 !text-xs !text-slate-500">
                  Access management workspace
                </Typography>
              </div>

            </div>

          </div>

        </div>

        {/* FOOTER */}
        <div className="mt-12 border-t border-slate-200 pt-6 text-center">
          <Typography className="!text-xs !text-slate-400">
            © {new Date().getFullYear()} Sterling. All rights reserved.
            Secure estate access management.
          </Typography>
        </div>

      </Box>

    </Box>
  );
}


// 'use client';

// import {
//   useState,
// } from "react";

// import {
//   Alert,
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Divider,
//   InputAdornment,
//   Stack,
//   TextField,
//   Typography,
// } from "@mui/material";

// import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
// import SearchIcon from "@mui/icons-material/Search";
// import LoginIcon from "@mui/icons-material/Login";

// import { toast } from "react-toastify";



// import { admitVisitor, verifyAccessCode, VisitorAccessCodeResponse } from "@/app/services/accessCode";
// import AccessCodeResultCard from "@/app/components/accessCode/Visitors";
// import { routerServerGlobal } from "next/dist/server/lib/router-utils/router-server-context";
// import { useRouter } from "next/navigation";

// // import { getErrorMessage } from "../../utils/getErrorMessage";

// export default function AccessCodePage() {
//   const router = useRouter();
//   const [code, setCode] = useState("");

//   const [result, setResult] =
//     useState<VisitorAccessCodeResponse | null>(
//       null
//     );
//   const [loading, setLoading] = useState(false);
//   const [admitting, setAdmitting] = useState(false);
//   const [admitted, setAdmitted] = useState(false);


//   // ==================================
//   // VERIFY
//   // ==================================

//   const handleVerify = async () => {

//     const cleanCode =
//       code.trim();

//     if (!cleanCode) {

//       toast.error(
//         "Please enter an access code."
//       );

//       return;
//     }

//     try {

//       setLoading(true);
//       setResult(null);
//       setAdmitted(false);
//       const response =
//         await verifyAccessCode({
//           code: cleanCode,
//         });

//       setResult(response);

//       toast.success(
//         "Access code verified successfully."
//       );

//     } catch (error) {

//       console.error(error);

//       // toast.error(
//       //     getErrorMessage(error)
//       // );

//     } finally {

//       setLoading(false);

//     }
//   };


//   // ==================================
//   // ADMIT
//   // ==================================

//   const handleAdmit = async () => {

//     const cleanCode =
//       code.trim();

//     if (!cleanCode) {

//       toast.error(
//         "Please enter an access code."
//       );

//       return;
//     }

//     try {

//       setAdmitting(true);

//       const response =
//         await admitVisitor({
//           code: cleanCode,
//         });

//       setResult(response);

//       setAdmitted(true);

//       toast.success(
//         "Visitor admitted successfully."
//       );

//     } catch (error) {

//       console.error(error);

//       // toast.error(
//       //     getErrorMessage(error)
//       // );

//     } finally {

//       setAdmitting(false);

//     }
//   };


//   const handleKeyDown = (
//     event: React.KeyboardEvent
//   ) => {

//     if (
//       event.key === "Enter"
//     ) {
//       handleVerify();
//     }

//   };


//   return (

//     <Box
//       className="min-h-screen w-full bg-white overflow-y-auto p-4 sm:p-6 md:p-12 lg:px-20"
//     >

//       {/* ========================= */}
//       {/* HEADER */}
//       {/* ========================= */}

//       <Box sx={{ mb: 3 }} className="flex items-center justify-between gap-3 shadow-sm rounded-lg border border-gray-100 bg-white p-4">
//         <div>
//           <Typography
//             sx={{ fontWeight: 700 }}
//             className="font-bold text-7xl text-black"
//           >
//             Visitor Access
//           </Typography>

//           <Typography
//             sx={{ fontSize: 13}}
//             className="text-sm text-indigo-500"
//           >
//             Verify visitor access codes and
//             admit visitors at the gate.
//           </Typography>
//         </div>
//         <Button onClick={() => {
//           router.push("/access-code")
//         }}>

//          Back to Login
//         </Button>
//       </Box>


//       {/* ========================= */}
//       {/* CODE CARD */}
//       {/* ========================= */}

//       <Card
//         sx={{
//           borderRadius: 3,
//           py: 5
//         }}

//       >

//         <CardContent>

//           <Stack
//             spacing={3}
//           >

//             <Stack
//               direction="row"
//               sx={{ spacing: 3, alignItems: "center" }}
//               className="flex items-center gap-4"
//             >

//               <ConfirmationNumberIcon
//                 // color="primary"
//                 fontSize={"large"}
//                 className="text-indigo-500"
//               />

//               <Box>

//                 <Typography
//                   sx={{ fontWeight: 700 }}
//                 >
//                   Enter Access Code
//                 </Typography>

//                 <Typography
//                   sx={{ fontSize: 13, color: "text.secondary" }}
//                 >
//                   Enter the visitor's
//                   six-digit access code.
//                 </Typography>

//               </Box>

//             </Stack>


//             <Divider />


//             <TextField
//               fullWidth
//               label="Access Code"
//               placeholder="e.g. 093023"
//               variant="outlined"
//               className="text-indigo-500"
//               value={code}
//               onChange={(event) => setCode(event.target.value)}
//               onKeyDown={handleKeyDown}
//               slotProps={{
//                 input: {
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon />
//                     </InputAdornment>
//                   ),
//                 },
//                 htmlInput: {
//                   maxLength: 20,
//                 },
//               }}
//             />


//             <Stack
//               direction={{
//                 xs: "column",
//                 sm: "row",
//               }}
//               sx={{ spacing: 2, height: 50 }}
//               className="flex flex-col gap-2 sm:flex-row"
//             >

//               <Button
//                 fullWidth
//                 variant="outlined"
//                 className="border border-indigo-500 border-solid text-indigo-500 hover:bg-indigo-50"
//                 onClick={
//                   handleVerify
//                 }
//                 disabled={
//                   loading ||
//                   admitting ||
//                   !code.trim()
//                 }
//               >
//                 {loading
//                   ? "Verifying..."
//                   : "Verify Code"}
//               </Button>


//               <Button
//                 fullWidth
//                 variant="contained"
//                 startIcon={
//                   <LoginIcon />
//                 }
//                 onClick={
//                   handleAdmit
//                 }
//                 disabled={
//                   admitting ||
//                   loading ||
//                   !code.trim() ||
//                   admitted
//                 }
//               >
//                 {admitting
//                   ? "Admitting..."
//                   : admitted
//                     ? "Visitor Admitted"
//                     : "Admit Visitor"}
//               </Button>

//             </Stack>

//           </Stack>

//         </CardContent>

//       </Card>


//       {/* ========================= */}
//       {/* WARNING */}
//       {/* ========================= */}

//       {!admitted && result && (

//         <Alert
//           severity="info"
//           sx={{
//             mt: 2,
//           }}
//         >
//           Verification only checks the
//           visitor's access code. Click
//           <strong>
//             {" Admit Visitor "}
//           </strong>
//           to consume the code and record
//           the admission.
//         </Alert>

//       )}


//       {/* ========================= */}
//       {/* RESULT */}
//       {/* ========================= */}

//       {result && (

//         <AccessCodeResultCard
//           data={result}
//           admitted={admitted}
//         />

//       )}

//     </Box>
//   );
// }