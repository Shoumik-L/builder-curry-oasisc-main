import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Join as Volunteer", path: "/volunteer-signup" },
    { label: "Post Opportunity", path: "/post-opportunity" },
    { label: "Dashboard", path: "/dashboard" },
  ];

  return (
    <header className="w-full h-16 md:h-20 bg-care-gray-light bg-opacity-63 border-b border-black relative">
      <div className="w-full h-full flex items-center justify-between px-4 md:px-8 lg:px-12">
        {/* Logo */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <h1 className="font-righteous text-2xl md:text-3xl lg:text-4xl text-care-blue font-normal">
            Care Crew
          </h1>
        </Link>

        {/* Navigation - Hidden on mobile, shown on tablet+ */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-roboto text-sm lg:text-xl font-normal text-black hover:text-care-blue-light transition-colors ${
                location.pathname === item.path ? "text-care-blue" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Sign In Button */}
        <Link
          to="/signin"
          className="bg-care-purple rounded-lg px-3 py-2 md:px-6 md:py-3 font-roboto text-lg md:text-2xl lg:text-3xl font-normal text-white hover:bg-opacity-90 transition-colors flex-shrink-0"
        >
          Sign in
        </Link>
      </div>

      {/* Mobile Navigation - Could be implemented as hamburger menu */}
      <nav className="md:hidden bg-care-gray-light bg-opacity-80 border-t border-black px-4 py-2">
        <div className="flex flex-wrap gap-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-roboto text-sm font-normal text-black hover:text-care-blue-light transition-colors ${
                location.pathname === item.path
                  ? "text-care-blue font-medium"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
