export const SUMMARY_CARDS = [
  {
    id: "balance",
    title: "Total Balance",
    amount: "$48,920.50",
    badge: "+6.8%",
    variant: "yellow",
    icon: "wallet",
  },
  {
    id: "income",
    title: "Monthly Income",
    amount: "$8,450.00",
    badge: "+4.2%",
    variant: "income",
    icon: "arrowDown",
  },
  {
    id: "expenses",
    title: "Monthly Expenses",
    amount: "$4,185.40",
    badge: "-2.8%",
    variant: "expense",
    icon: "arrowUp",
  },
  {
    id: "savings",
    title: "Total Savings",
    amount: "$18,640.00",
    badge: "+12.4%",
    variant: "savings",
    icon: "savings",
  },
];

export const PERIOD_CHART_DATA = {
  weekly: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    income: [1200, 950, 1400, 1100, 2100, 1700],
    expense: [420, 680, 510, 740, 890, 945],
    yLabels: ["$2.5k", "$1.9k", "$1.3k", "$0.6k"],
  },
  monthly: {
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    income: [7600, 7950, 8100, 8200, 8110, 8450],
    expense: [4350, 4620, 4120, 4490, 4305, 4185],
    yLabels: ["$10k", "$7.5k", "$5k", "$2.5k"],
  },
  yearly: {
    labels: ["2021", "2022", "2023", "2024", "2025", "2026"],
    income: [74000, 81000, 86500, 92000, 96400, 101400],
    expense: [48000, 51200, 49800, 52100, 50400, 49200],
    yLabels: ["$120k", "$90k", "$60k", "$30k"],
  },
};

export const EXPENSE_BREAKDOWN = [
  { label: "Housing", percent: 38, color: "#B2AEF8", dotClass: "bg-lavender", dashArray: "172 452.4", dashOffset: 0 },
  { label: "Groceries", percent: 22, color: "#9FB09B", dotClass: "bg-sage", dashArray: "99.5 452.4", dashOffset: -172 },
  { label: "Utilities", percent: 16, color: "#F5DC89", dotClass: "bg-pale-yellow", dashArray: "72.4 452.4", dashOffset: -271.5 },
  { label: "Dining", percent: 24, color: "#232326", dotClass: "bg-charcoal dark:bg-dark-on-surface", dashArray: "108.5 452.4", dashOffset: -343.9 },
];

export const RECENT_TRANSACTIONS = [
  {
    id: "tx-1",
    name: "Trader Joe's Market",
    category: "Groceries",
    date: "Dec 10, 2026",
    amount: "-$118.40",
    type: "expense",
    icon: "shopping",
  },
  {
    id: "tx-2",
    name: "Atelier Design Retainer",
    category: "Freelance",
    date: "Dec 09, 2026",
    amount: "+$1,850.00",
    type: "income",
    icon: "payments",
  },
  {
    id: "tx-3",
    name: "Nori Ramen House",
    category: "Dining",
    date: "Dec 08, 2026",
    amount: "-$46.20",
    type: "expense",
    icon: "dining",
  },
  {
    id: "tx-4",
    name: "Pacific Gas & Electric",
    category: "Utilities",
    date: "Dec 06, 2026",
    amount: "-$142.80",
    type: "expense",
    icon: "utilities",
  },
  {
    id: "tx-5",
    name: "Northstar Payroll Deposit",
    category: "Salary",
    date: "Dec 01, 2026",
    amount: "+$6,600.00",
    type: "income",
    icon: "bank",
  },
  {
    id: "tx-6",
    name: "Oakwood Residence Rent",
    category: "Housing",
    date: "Dec 01, 2026",
    amount: "-$1,590.00",
    type: "expense",
    icon: "home",
  },
];
