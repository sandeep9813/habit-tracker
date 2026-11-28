import { NavLink } from "react-router";

const Navbar = () => {
  // Helper function to apply active vs. inactive styles cleanly
  const linkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-indigo-600 text-white shadow-sm"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand / Logo */}
          <div className="shrink-0">
            <NavLink 
              to="/" 
              className="text-xl font-bold tracking-tight text-indigo-600"
            >
              HabitTracker
            </NavLink>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <NavLink to="/" className={linkClasses} end>
              Dashboard
            </NavLink>
            <NavLink to="/habits" className={linkClasses}>
              Habits
            </NavLink>
            <NavLink to="/statistics" className={linkClasses}>
              Statistics
            </NavLink>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;