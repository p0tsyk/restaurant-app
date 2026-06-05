import { Link } from "react-router";
import { MetaFunction } from "@react-router/node";
import { useCart } from "~/hooks/useCart";
import { restaurantInfo } from "~/data/restaurant";

export const meta: MetaFunction = () => {
  return [{ title: `Корзина | ${restaurantInfo.name}` }];
};

export default function CartPage() {
  const { items, totalAmount, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Корзина пуста</h1>
        <p className="text-gray-600 mb-6">Добавьте блюда из нашего меню</p>
        <Link to="/menu" className="text-green-600 hover:underline">
          Перейти к меню →
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Ваша корзина</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div
            key={item.menuItem.id}
            className="flex items-center gap-4 bg-white p-4 rounded-lg shadow"
          >
            <img
              src={item.menuItem.image}
              alt={item.menuItem.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{item.menuItem.name}</h3>
              <p className="text-gray-600">{item.menuItem.price} ₽</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  updateQuantity(item.menuItem.id, item.quantity - 1)
                }
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                −
              </button>
              <span className="font-semibold">{item.quantity}</span>
              <button
                onClick={() =>
                  updateQuantity(item.menuItem.id, item.quantity + 1)
                }
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
            </div>
            <div className="font-bold text-lg">
              {item.menuItem.price * item.quantity} ₽
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xl font-semibold">Итого:</span>
          <span className="text-3xl font-bold text-green-600">{totalAmount} ₽</span>
        </div>
        <Link
          to="/checkout"
          className="block text-center bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Оформить заказ
        </Link>
      </div>
    </div>
  );
}