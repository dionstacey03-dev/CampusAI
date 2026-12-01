import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", icon: "⌂", end: true },
  { to: "/subjects", label: "Subjects", icon: "▤" },
  { to: "/study-planner", label: "Planner", icon: "▦" },
  { to: "/assignments", label: "Tasks", icon: "✓" },
  { to: "/ai-assistant", label: "AI", icon: "✦" },
];

function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
        >
          <span className="mobile-nav-icon" aria-hidden="true">{link.icon}</span>
          <span>{link.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default MobileNav;
