import { NavLink } from "react-router-dom";
import { useAPPStore } from "../../stores/store";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects", end: false },
  { to: "/about-me", label: "About me", end: false },
  { to: "/contact", label: "Contact", end: false },
];

export default function Header() {
  const hamburgerMenu = useAPPStore((state) => state.hamburgerMenu);
  const setHamburgerMenu = useAPPStore((state) => state.setHamburgerMenu);

  return (
    <header className="fixed z-20 flex h-[100px] w-full animate-[desplazar_2s_ease-out] bg-white shadow-[1px_6px_30px_0_rgba(0,0,0,0.38)]">
      <nav className="flex w-full items-center justify-between gap-5 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-lg font-bold text-white">
            E
          </div>
        </div>

        <ul className="hidden items-center gap-4 md:flex">
          {navItems.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `text-base font-medium transition hover:text-sky-600 ${
                    isActive ? "text-sky-600 underline" : "text-zinc-900"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <span className="hidden h-6 w-6 rounded-full bg-[url('/icons/moon.svg')] bg-cover bg-center md:block" />
          </li>
        </ul>

        <button
          type="button"
          aria-label="Open menu"
          className="block rounded-lg p-1 transition hover:bg-slate-100 md:hidden"
          onClick={setHamburgerMenu}
        >
          <img src="/icons/menu-hamburguesa.svg" alt="Menu icon" className="h-10 w-10" />
        </button>

        {hamburgerMenu ? (
          <ul className="absolute right-5 top-[72px] flex w-36 flex-col items-center gap-4 rounded-xl border border-slate-300 bg-white p-5 shadow-lg">
            {navItems.map(({ to, label }) => (
              <li key={to} className="w-full text-center">
                <NavLink
                  to={to}
                  onClick={setHamburgerMenu}
                  className={({ isActive }) =>
                    `block text-base font-medium transition hover:text-sky-600 ${
                      isActive ? "text-sky-600 underline" : "text-zinc-900"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        ) : null}
      </nav>
    </header>
  );
}
