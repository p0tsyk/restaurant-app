import { Link, NavLink } from "react-router";
import { restaurantInfo } from "~/data/restaurant";
import { useCart } from "~/hooks/useCart";

export default function Header() {
  const { totalCount } = useCart();

  return (
    <header className="bg-gray-800 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            {restaurantInfo.name}
          </Link>
          
          <div className="flex items-center gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-green-400" : "hover:text-green-400"
              }
            >
              Главная
            </NavLink>
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                isActive ? "text-green-400" : "hover:text-green-400"
              }
            >
              Меню
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-green-400" : "hover:text-green-400"
              }
            >
              О нас
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `relative ${isActive ? "text-green-400" : "hover:text-green-400"}`
              }
            >
              Корзина
              {totalCount > 0 && (
                <span className="absolute -top-2 -right-6 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}