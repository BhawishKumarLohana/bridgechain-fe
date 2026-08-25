export type DemoInvoice = {
  id: string;
  reference: string;
  sme: string;
  buyer: string;
  sector: string;
  location: string;
  faceValue: number;
  listingValue: number;
  targetReturn: number;
  termDays: number;
  totalShares: number;
  allocatedShares: number;
  riskGrade: "A" | "A-" | "B+";
  dueDate: string;
  tokenStandard: string;
  description: string;
};

export const demoInvoices: DemoInvoice[] = [
  {
    id: "harbour-electrical-2408",
    reference: "BC-HK-2408",
    sme: "Harbour Electrical Works Ltd",
    buyer: "Victoria Harbour Developments",
    sector: "Electrical works",
    location: "Hong Kong",
    faceValue: 1_000_000,
    listingValue: 850_000,
    targetReturn: 10.8,
    termDays: 83,
    totalShares: 1_000,
    allocatedShares: 672,
    riskGrade: "A-",
    dueDate: "18 Nov 2026",
    tokenStandard: "ERC-3643",
    description: "Progress payment for completed electrical installation works.",
  },
  {
    id: "metro-scaffolding-1192",
    reference: "BC-HK-1192",
    sme: "Metro Scaffolding Services Ltd",
    buyer: "Central Works Engineering",
    sector: "Construction services",
    location: "Kowloon",
    faceValue: 640_000,
    listingValue: 544_000,
    targetReturn: 9.6,
    termDays: 61,
    totalShares: 1_280,
    allocatedShares: 934,
    riskGrade: "A",
    dueDate: "27 Oct 2026",
    tokenStandard: "ERC-3643",
    description: "Certified scaffolding works for a commercial refurbishment project.",
  },
  {
    id: "evergreen-materials-0751",
    reference: "BC-HK-0751",
    sme: "Evergreen Building Materials Ltd",
    buyer: "New Territories Infrastructure JV",
    sector: "Building materials",
    location: "New Territories",
    faceValue: 1_460_000,
    listingValue: 1_241_000,
    targetReturn: 11.2,
    termDays: 94,
    totalShares: 1_460,
    allocatedShares: 438,
    riskGrade: "B+",
    dueDate: "6 Dec 2026",
    tokenStandard: "ERC-3643",
    description: "Supply of certified low-carbon concrete and related materials.",
  },
];

export const processStages = [
  { title: "Invoice submitted", note: "SME uploads the invoice and supporting evidence." },
  { title: "BridgeChain verifies", note: "Identity, buyer, invoice, and duplicate checks are completed." },
  { title: "Asset tokenized", note: "The verified receivable is represented as a permissioned token." },
  { title: "Marketplace listing", note: "Terms and verification signals are published for review." },
  { title: "Shares created", note: "The listing value is divided into accessible digital shares." },
  { title: "Investor allocates", note: "Eligible investors purchase shares and track the position." },
];

export function formatHKD(value: number) {
  return new Intl.NumberFormat("en-HK", {
    style: "currency",
    currency: "HKD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getDemoInvoice(id: string) {
  return demoInvoices.find((invoice) => invoice.id === id);
}
