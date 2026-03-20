import { Link, useLocation } from "react-router-dom";
import { Home, Compass, User } from "lucide-react";

const tabs = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/discover", icon: Compass, label: "Discover" },
  { path: "/my", icon: User, label: "My" },
];

export function TabBar() {
  const location = useLocation();

  // Hide tab bar on full player page
  if (location.pathname === "/player") return null;

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40"
      style={{
        background: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid #E8ECF1",
        boxShadow: "0 -1px 8px rgba(0,0,0,0.04)",
      }}
    >
      <div className="flex items-center justify-around h-[56px] pb-safe">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive =
            path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(path);
          return (
            <Link
              key={path}
              to={path}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors duration-200"
            >
              <Icon
                className="transition-all duration-200"
                size={22}
                strokeWidth={isActive ? 2.2 : 1.6}
                style={{ color: isActive ? "#5B7DB1" : "#9EAAB8" }}
              />
              <span
                className="text-[10px] font-medium transition-colors duration-200"
                style={{ color: isActive ? "#5B7DB1" : "#9EAAB8" }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
