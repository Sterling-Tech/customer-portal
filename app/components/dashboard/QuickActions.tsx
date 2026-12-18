
"use client";

import Link from "next/link";

import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const quickActions = [
  {
    title: "Buy Power",
    description: "Purchase electricity for your meter.",
    href: "/customer/bills/buypower",
    icon: ElectricBoltRoundedIcon,
    accent: "blue",
    featured: true,
  },
  {
    title: "Fund Wallet",
    description: "Add money to your wallet securely.",
    href: "/customer/wallet/fund",
    icon: AddCircleOutlineRoundedIcon,
    accent: "green",
    featured: false,
  },
  {
    title: "Transactions",
    description: "View your payments and transaction history.",
    href: "/customer/transactions",
    icon: AccountBalanceWalletOutlinedIcon,
    accent: "purple",
    featured: false,
  },
  {
    title: "View Bills",
    description: "Check your bills and outstanding payments.",
    href: "/customer/bills",
    icon: ReceiptLongOutlinedIcon,
    accent: "orange",
    featured: false,
  },
];

const accentStyles = {
  blue: {
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    arrowBg: "bg-blue-50",
    arrowColor: "text-blue-600",
    hoverBorder: "group-hover:border-blue-200",
  },
  green: {
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    arrowBg: "bg-emerald-50",
    arrowColor: "text-emerald-600",
    hoverBorder: "group-hover:border-emerald-200",
  },
  purple: {
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    arrowBg: "bg-violet-50",
    arrowColor: "text-violet-600",
    hoverBorder: "group-hover:border-violet-200",
  },
  orange: {
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    arrowBg: "bg-orange-50",
    arrowColor: "text-orange-600",
    hoverBorder: "group-hover:border-orange-200",
  },
};

export default function QuickActions() {
  return (
    <section className="mt-7 w-full">

      {/* Section Header */}
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold tracking-tight text-[#172033]">
            Quick Actions
          </h2>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600">
            SHORTCUTS
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Access your most-used electricity services in one place.
        </p>
      </div>

      {/* Actions Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {quickActions.map((action) => {
          const Icon = action.icon;
          const styles = accentStyles[action.accent as keyof typeof accentStyles];

          return (
            <Link
              key={action.title}
              href={action.href}
              className={`
                group relative flex min-h-[165px] flex-col
                justify-between overflow-hidden rounded-[22px]
                border border-gray-100 bg-white p-5
                shadow-[0_2px_8px_rgba(15,23,42,0.03)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_12px_30px_rgba(15,23,42,0.07)]
                sm:p-6
                ${styles.hoverBorder}
              `}
            >

              {/* Top section */}
              <div className="flex items-start justify-between gap-3">

                <div className="min-w-0">
                  <h3 className="text-base font-bold tracking-tight text-[#172033] sm:text-lg">
                    {action.title}
                  </h3>

                  <p className="mt-2 max-w-[210px] text-xs leading-5 text-gray-500 sm:text-[13px]">
                    {action.description}
                  </p>
                </div>

                {/* Icon */}
                <div
                  className={`
                    flex h-12 w-12 shrink-0 items-center
                    justify-center rounded-[15px]
                    transition-transform duration-300
                    group-hover:scale-110
                    ${styles.iconBg} ${styles.iconColor}
                  `}
                >
                  <Icon sx={{ fontSize: 25 }} />
                </div>

              </div>

              {/* Bottom section */}
              <div className="mt-5 flex items-center justify-between">

                <span
                  className={`
                    text-xs font-semibold transition-colors
                    ${action.featured ? "text-blue-600" : "text-gray-500"}
                    group-hover:text-[#172033]
                  `}
                >
                  {action.featured ? "Get started" : "Explore service"}
                </span>

                <span
                  className={`
                    flex h-8 w-8 items-center justify-center
                    rounded-full transition-all duration-300
                    group-hover:translate-x-1
                    ${styles.arrowBg} ${styles.arrowColor}
                  `}
                >
                  <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </span>

              </div>

              {/* Subtle featured accent */}
              {action.featured && (
                <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-blue-500 via-blue-400 to-transparent opacity-80" />
              )}

            </Link>
          );
        })}

      </div>
    </section>
  );
}


// "use client";

// import Link from "next/link";

// import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
// import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
// import QrCodeScannerRoundedIcon from "@mui/icons-material/QrCodeScannerRounded";
// import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
// import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
// import { Money } from "@mui/icons-material";

// const quickActions = [
//   {
//     title: "Buy power",
//     href: "/customer/bills/buypower",
//     icon: ElectricBoltRoundedIcon,
//     featured: true,
//   },
//   {
//     title: "Fund wallet",
//     href: "/customer/wallet/fund",
//     icon: AddCircleOutlineRoundedIcon,
//     featured: false,
//   },
//   {
//     title: "Transactions",
//     href: "/customer/transactions",
//     // icon: QrCodeScannerRoundedIcon,
//     icon: Money,
//     featured: false,
//   },
//   {
//     title: "View bills",
//     href: "/customer/bills",
//     icon: DescriptionOutlinedIcon,
//     featured: false,
//   },
// ];

// export default function QuickActions() {
//   return (
//     <section className="w-full mt-6">
//       {/* Section Header */}
//       <div className="mb-4">
//         <h2 className="text-lg font-semibold text-gray-900">
//           Quick Actions
//         </h2>

//         <p className="mt-1 text-sm text-gray-500">
//           What would you like to do today?
//         </p>
//       </div>

//       {/* Quick Actions Grid */}
//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
//         {quickActions.map((action) => {
//           const Icon = action.icon;

//           return (
//             <Link
//               key={action.title}
//               href={action.href}
//               className={`
//                 group relative flex min-h-[100px] flex-col
//                 justify-between overflow-hidden rounded-[15px]
//                 border p-4 transition-all duration-200
//                 hover:-translate-y-1 hover:shadow-lg
//                 sm:min-h-[100px] sm:p-4
//                 ${
//                   action.featured
//                     ? "border-blue-500 bg-[#5865F2] text-white shadow-sm hover:bg-[#4B58E8]"
//                     : "border-gray-100 bg-white text-gray-900 shadow-sm hover:border-blue-200"
//                 }
//               `}
//             >
//               {/* Icon Container */}
//               <div
//                 className={`
//                   flex h-10 w-10 items-center justify-center
//                   rounded-2xl transition-colors sm:h-12 sm:w-12
//                   ${
//                     action.featured
//                       ? "bg-white/15 text-white"
//                       : "bg-[#F0F3FF] text-[#5865F2] group-hover:bg-blue-100"
//                   }
//                 `}
//               >
//                 <Icon sx={{ fontSize: 30 }} />
//               </div>

//               {/* Card Footer */}
//               <div className="mt-5 flex items-center justify-between gap-2">
//                 <h3
//                   className={`
//                     text-base font-semibold tracking-tight
//                     sm:text-lg
//                     ${
//                       action.featured
//                         ? "text-white"
//                         : "text-gray-900"
//                     }
//                   `}
//                 >
//                   {action.title}
//                 </h3>

//                 {/* Arrow */}
//                 <span
//                   className={`
//                     flex h-8 w-8 shrink-0 items-center justify-center
//                     rounded-full transition-all duration-200
//                     group-hover:translate-x-1
//                     ${
//                       action.featured
//                         ? "bg-white/15 text-white"
//                         : "bg-[#F0F3FF] text-[#5865F2]"
//                     }
//                   `}
//                 >
//                   <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
//                 </span>
//               </div>
//             </Link>
//           );
//         })}
//       </div>
//     </section>
//   );
// }