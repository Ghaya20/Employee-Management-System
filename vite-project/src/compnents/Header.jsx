import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Check, Menu, X } from "lucide-react";
import axios from "axios";

// Change the paths to match your routes
const links = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "My team", to: "/team" },
  { label: "Leave", to: "/leave" },
  { label: "Profile", to: "/profile" },
];

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function AppHeader() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setOpen(false);

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to logout?")) return;

    try {
      const token = sessionStorage.getItem("token");
      await axios.post("https://employee-management-system-wy8m.onrender.com/auth/logout", null, {
        headers: { Authorization: `Bearer ${token}` },
      });
      sessionStorage.removeItem("token");
      closeMenu();
      navigate("/logout");
    } catch (err) {
      console.log(err);
    }
  };

  const linkClass = ({ isActive }) =>
    `rounded-lg text-sm font-medium transition-colors ${focusRing} ${
      isActive
        ? "bg-[#C4D8CF] text-[#16423C]"
        : "text-[#DCE8E2] hover:bg-white/10"
    }`;

  const logoutClass = `rounded-xl bg-[#C4D8CF] text-sm font-semibold text-[#16423C] hover:bg-[#EAF1ED] ${focusRing}`;

  return (
    <header className="relative z-20 bg-[#16423C]">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link
          to="/dashboard"
          onClick={closeMenu}
          className={`flex items-center gap-2 rounded-lg ${focusRing}`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6A9C89]">
            <Check size={18} className="text-[#16423C]" />
          </span>
          <span className="whitespace-nowrap font-bold text-white">EmpMan</span>
        </Link>

        {/* Desktop navigation: md and up */}
        <nav className="hidden items-center justify-around md:flex lg:gap-7">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={(state) =>
                `${linkClass(state)} whitespace-nowrap px-2 py-2 lg:px-3`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className={`${logoutClass} hidden whitespace-nowrap px-3 py-2 md:block lg:px-4`}
        >
          Log out
        </button>

        {/* Menu button: below md */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`rounded-lg p-2 text-white hover:bg-white/10 md:hidden ${focusRing}`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Small dropdown menu: below md */}
      {open && (
        <div className="absolute right-3 top-full mt-2 w-52 rounded-xl border border-white/10 bg-[#16423C] p-2 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={(state) => `${linkClass(state)} px-3 py-2`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className={`${logoutClass} mt-2 w-full px-4 py-2`}
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}