import type { QuickActionItem } from "../../types/dashboard";
import Card from "./Card";
import { CARD_INTERACTIVE, CARD_SURFACE } from "./cardStyles";

type QuickActionsProps = {
  actions: QuickActionItem[];
  onNavigate: (to: string) => void;
};

/**
 * Quick actions are navigation, not status. Solid colour-blocking every tile
 * gave six buttons of equal visual weight and no hierarchy; a calm shared
 * surface with a coloured icon chip carries the same meaning, matches the stat
 * cards above it, and lets the badge actually stand out.
 */
export default function QuickActions({ actions, onNavigate }: QuickActionsProps) {
  return (
    <Card hoverable={false}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[#01411C]">Quick Actions</h3>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              onClick={() => onNavigate(action.to)}
              className={[
                CARD_SURFACE,
                CARD_INTERACTIVE,
                "group relative flex h-full cursor-pointer flex-col items-center justify-center gap-2.5 px-4 py-4 text-sm font-semibold text-gray-800",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01411C] focus-visible:ring-offset-2",
              ].join(" ")}
            >
              {action.badge !== undefined && action.badge > 0 && (
                <span className="absolute top-2 right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                  {action.badge > 99 ? "99+" : action.badge}
                </span>
              )}
              <span
                className={[
                  "grid h-11 w-11 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                  action.accentClassName,
                ].join(" ")}
              >
                <Icon className="h-5 w-5 text-white" />
              </span>
              <span className="text-center leading-tight">{action.label}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
