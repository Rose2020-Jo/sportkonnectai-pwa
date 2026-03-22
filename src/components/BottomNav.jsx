import { NavLink } from "react-router-dom";

export default function BottomNav() {
  const base =
    "flex-1 flex flex-col items-center justify-center text-xs py-2";
  const active = "text-red-400";
  const inactive = "text-slate-400";

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 flex">
      <NavLink to="/" className={({ isActive }) => `${base} ${isActive ? active : inactive}`}>
        <span>Accueil</span>
      </NavLink>
      <NavLink to="/offers" className={({ isActive }) => `${base} ${isActive ? active : inactive}`}>
        <span>Contrats</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => `${base} ${isActive ? active : inactive}`}>
        <span>Profil</span>
      </NavLink>
      <NavLink to="/protection" className={({ isActive }) => `${base} ${isActive ? active : inactive}`}>
        <span>Protection</span>
      </NavLink>
    </nav>
  );
}
