import { memo } from "react";
import { NavLink } from "react-router-dom";
import { Home, Briefcase, LayoutGrid } from "lucide-react";

const NAV_ITEMS = [
  { path: "/", label: "Home", icon: Home },
  {
    path: "/experience",
    label: "Experience",
    icon: Briefcase,
  },
  {
    path: "/portfolio",
    label: "Portfolio",
    icon: LayoutGrid,
  },
] as const;

export const FloatingDock = memo(() => {
  return (
    <nav
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 px-2.5 py-2.5 rounded-full glass backdrop-blur-xl bg-ink/80"
      aria-label="Main navigation"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          aria-describedby={`tooltip-${item.path}`}
          className={({ isActive }) =>
            `
                            relative flex items-center justify-center p-3 rounded-full transition-all duration-300
                            hover:bg-white/10 group
                            ${
                              isActive
                                ? "bg-accent text-ink"
                                : "text-zinc-500 hover:text-white"
                            }
                        `
          }
        >
          {({ isActive }) => (
            <>
              <item.icon className="relative z-10 w-5 h-5" aria-hidden="true" />
              <span className="sr-only">{item.label}</span>

              {/* Tooltip */}
              <span
                id={`tooltip-${item.path}`}
                className="absolute -top-11 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-paper text-ink font-mono text-[10px] uppercase tracking-[0.2em] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none"
                role="tooltip"
              >
                {item.label}
              </span>

              {/* Active indicator dot */}
              {isActive && (
                <span
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-ink/70 rounded-full"
                  aria-hidden="true"
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
});

FloatingDock.displayName = "FloatingDock";
