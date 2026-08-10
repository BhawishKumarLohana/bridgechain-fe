import Link from "next/link";

const actions = [
  {
    title: "Submit Invoice",
    description: "Upload a new invoice for financing.",
    href: "/sme/invoice/new",
  },
  {
    title: "My Invoices",
    description: "View your submitted invoices and their status.",
    href: "/sme/invoices",
  },
  {
    title: "Documents",
    description: "Upload and manage your business documents.",
    href: "/sme/documents",
  },
  {
    title: "Transactions",
    description: "View your financing and payment history.",
    href: "/sme/transactions",
  },
];

export default function SmeDashboard() {
  return (
    <main className="min-h-screen bg-[#102b50] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm text-blue-200">BridgeChain</p>

        <h1 className="mt-2 text-3xl font-bold">
          SME Dashboard
        </h1>

        <p className="mt-3 text-blue-100">
          Manage your invoices, documents and financing applications.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {actions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className="rounded-2xl border border-white/20 bg-white/10 p-6 transition hover:bg-white/15"
            >
              <h2 className="text-lg font-semibold">
                {action.title}
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                {action.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}