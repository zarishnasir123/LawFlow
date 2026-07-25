import {
  Bot,
  CalendarDays,
  CheckCircle2,
  CornerUpLeft,
  FileText,
  MessageSquare,
  Sparkles,
} from "lucide-react";

/**
 * Small drawn dashboards, one per role. Deliberately built from divs rather
 * than screenshots so they stay sharp, follow the brand tokens, and never go
 * stale against the real UI.
 */

const SHELL =
  "overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-[0_20px_50px_-34px_rgba(1,65,28,0.55)]";
const BAR = "flex items-center gap-2 bg-brand-900 px-4 py-3 text-white";

function WindowBar({ label }: { label: string }) {
  return (
    <div className={BAR}>
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
      </span>
      <span className="ml-1 text-xs font-semibold">{label}</span>
    </div>
  );
}

function ClientMock() {
  return (
    <div className={SHELL}>
      <WindowBar label="Client dashboard" />
      <div className="space-y-3 bg-gray-50 p-4">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { value: "2", label: "Active cases" },
            { value: "1", label: "Hearing soon" },
            { value: "0", label: "To sign" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-brand-100 bg-white p-2.5"
            >
              <p className="text-lg leading-none font-bold text-brand-900">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-brand-100 bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold text-gray-900">
              Recovery of Money
            </p>
            <span className="shrink-0 rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-semibold text-brand-800">
              Accepted / Filed
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-1" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={
                  i < 3 ? "h-1 flex-1 rounded-full bg-brand-600" : "h-1 flex-1 rounded-full bg-brand-100"
                }
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-seal-500/25 bg-seal-100/50 p-3">
          <CalendarDays className="h-4 w-4 shrink-0 text-seal-700" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-gray-900">
              Next hearing · Thu 14 Aug
            </p>
            <p className="truncate text-[10px] text-gray-500">
              Court Room 2 · 10:00 AM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LawyerMock() {
  return (
    <div className={SHELL}>
      <WindowBar label="Case document editor" />
      <div className="bg-gray-50 p-4">
        <div className="flex items-center gap-1.5 rounded-lg border border-brand-100 bg-white px-2.5 py-1.5">
          {["B", "I", "U"].map((tool) => (
            <span
              key={tool}
              className="grid h-5 w-5 place-items-center rounded text-[10px] font-bold text-gray-500"
            >
              {tool}
            </span>
          ))}
          <span className="mx-1 h-4 w-px bg-gray-200" aria-hidden="true" />
          <span className="flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-800">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            AI Refine
          </span>
          <span className="ml-auto text-[10px] text-gray-400">Saved</span>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="rounded-lg border border-brand-100 bg-white p-3">
            <p className="text-center text-[10px] font-bold tracking-wide text-gray-800 uppercase">
              In the Court of the Civil Judge
            </p>
            <div className="mt-2.5 space-y-1.5" aria-hidden="true">
              <span className="block h-1.5 w-full rounded-full bg-gray-200" />
              <span className="block h-1.5 w-11/12 rounded-full bg-gray-200" />
              <span className="block h-1.5 w-full rounded-full bg-gray-200" />
              <span className="block h-1.5 w-4/6 rounded-full bg-brand-200" />
              <span className="block h-1.5 w-full rounded-full bg-gray-200" />
              <span className="block h-1.5 w-9/12 rounded-full bg-gray-200" />
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 rounded-lg border border-brand-100 bg-white p-3 sm:w-36">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-900">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              AI Assistant
            </span>
            <span className="rounded-lg rounded-tl-sm bg-brand-50 p-2 text-[10px] leading-snug text-gray-700">
              Grounded in Pakistani civil &amp; family law.
            </span>
            <span className="ml-auto rounded-lg rounded-br-sm bg-gray-100 p-2 text-[10px] text-gray-600">
              What must I plead?
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RegistrarMock() {
  return (
    <div className={SHELL}>
      <WindowBar label="Review queue · Gujranwala" />
      <div className="space-y-2.5 bg-gray-50 p-4">
        {[
          { title: "Khula", party: "Ayesha B. v Kamran A.", state: "pending" },
          { title: "Permanent Injunction", party: "Rizwan M. v Tariq S.", state: "accepted" },
          { title: "Custody of Minors", party: "Sana K. v Bilal K.", state: "returned" },
        ].map((row) => (
          <div
            key={row.title}
            className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white p-3"
          >
            <FileText className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-gray-900">
                {row.title}
              </p>
              <p className="truncate text-[10px] text-gray-500">{row.party}</p>
            </div>
            {row.state === "pending" && (
              <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                To review
              </span>
            )}
            {row.state === "accepted" && (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-brand-600"
                aria-hidden="true"
              />
            )}
            {row.state === "returned" && (
              <CornerUpLeft
                className="h-4 w-4 shrink-0 text-rose-500"
                aria-hidden="true"
              />
            )}
          </div>
        ))}

        <div className="flex items-center gap-2.5 rounded-xl border border-brand-100 bg-brand-50/60 p-3">
          <MessageSquare className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
          <p className="text-[10px] leading-snug text-gray-600">
            Optimal slot proposed — <span className="font-semibold text-gray-800">Mon 18 Aug, 11:00, Court Room 1</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RoleMock({ role }: { role: string }) {
  if (role === "lawyer") return <LawyerMock />;
  if (role === "registrar") return <RegistrarMock />;
  return <ClientMock />;
}
