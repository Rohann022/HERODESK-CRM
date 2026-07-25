import { useNavigate, NavLink } from "react-router-dom";
import { FiGrid, FiUsers, FiLogOut } from "react-icons/fi";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col justify-between">
      <div>
        <div className="p-8 border-b border-slate-800">
          <h1 className="text-3xl font-black text-indigo-500">
            HeroDesk
          </h1>

          <p className="text-sm text-slate-400 mt-2">
            CRM Dashboard
          </p>
        </div>

        <nav className="p-6 space-y-3">
          <NavLink
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
          >
            <FiGrid />
            Dashboard
          </NavLink>

          <NavLink
            to="/leads"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
          >
            <FiUsers />
            Leads
          </NavLink>
        </nav>
      </div>

      <div className="p-6 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-400 hover:text-red-300"
        >
          <FiLogOut />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;