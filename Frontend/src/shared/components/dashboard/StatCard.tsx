import type { DashboardStat } from "../../types/dashboard";
import Card from "./Card";
import { CARD_INTERACTIVE, CARD_SURFACE } from "./cardStyles";

type StatCardProps = DashboardStat;

export default function StatCard({
  label,
  value,
  icon: Icon,
  accentClassName,
  onClick,
}: StatCardProps) {
  const content = (
    <>
      <div className="space-y-2">
        <div
          className={[
            "inline-flex rounded-xl p-3 transition-transform duration-200 group-hover:scale-105",
            accentClassName,
          ].join(" ")}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
        <p className="text-sm text-gray-600">{label}</p>
      </div>
      <span className="text-3xl font-bold text-gray-900">{value}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={[
          CARD_SURFACE,
          CARD_INTERACTIVE,
          "group flex w-full cursor-pointer items-center justify-between p-5 text-left",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01411C] focus-visible:ring-offset-2",
        ].join(" ")}
      >
        {content}
      </button>
    );
  }

  return <Card className="group flex items-center justify-between">{content}</Card>;
}
