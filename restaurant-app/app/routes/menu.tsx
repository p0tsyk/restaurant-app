import { useState } from "react";
import { MetaFunction } from "@react-router/node";
import { menuData } from "~/data/menu";
import MenuCard from "~/components/MenuCard";
import { useCart } from "~/hooks/useCart";
import { MenuItem } from "~/types";
import { restaurantInfo } from "~/data/restaurant";

export const meta: MetaFunction = () => {
  return [{ title: `Меню | ${restaurantInfo.name}` }];
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Все");
  const { addItem, totalCount } = useCart();

  const categories = ["Все", "starters", "main", "desserts", "drinks"];

  const filteredMenu =
    activeCategory === "Все"
      ? menuData
      : menuData.filter((item) => item.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    addItem(item);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Наше Меню</h1>
        <p className="text-gray-600">В корзине: {totalCount} товаров</p>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              activeCategory === category
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {category === "starters"
              ? "Закуски"
              : category === "main"
              ? "Основные блюда"
              : category === "desserts"
              ? "Десерты"
              : category === "drinks"
              ? "Напитки"
              : "Все"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenu.map((item) => (
          <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}