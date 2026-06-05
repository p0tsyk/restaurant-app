import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { MetaFunction } from "@react-router/node";
import { useCart } from "~/hooks/useCart";
import Modal from "~/components/ui/Modal";
import Button from "~/components/ui/Button";
import { restaurantInfo } from "~/data/restaurant";

export const meta: MetaFunction = () => {
  return [{ title: `Оформление заказа | ${restaurantInfo.name}` }];
};

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Корзина пуста</h1>
        <p className="text-gray-600 mb-6">
          Добавьте блюда из нашего меню перед оформлением заказа
        </p>
        <Link to="/menu" className="text-green-600 hover:underline">
          Перейти к меню →
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert("Пожалуйста, заполните имя и телефон");
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsModalOpen(true);
    }, 2000);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate("/");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Оформление заказа</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">Ваше имя *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              placeholder="Иван Иванов"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Телефон *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              placeholder="+7 (999) 999-99-99"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Комментарий к заказу</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              placeholder="Дополнительная информация..."
            />
          </div>

          <div>
            <label className="block font-semibold mb-4">Способ оплаты</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="w-4 h-4"
                />
                <span>Банковской картой</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                  className="w-4 h-4"
                />
                <span>Наличными при получении</span>
              </label>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={isProcessing}
          >
            {isProcessing ? "Обработка платежа..." : "Оплатить заказ"}
          </Button>
        </form>

        <div className="bg-gray-50 p-6 rounded-lg h-fit">
          <h2 className="text-2xl font-bold mb-4">Ваш заказ</h2>
          <div className="space-y-3 mb-4">
            {items.map((item) => (
              <div key={item.menuItem.id} className="flex justify-between">
                <span>
                  {item.menuItem.name} × {item.quantity}
                </span>
                <span className="font-semibold">
                  {item.menuItem.price * item.quantity} ₽
                </span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between items-center">
            <span className="text-xl font-semibold">Итого:</span>
            <span className="text-2xl font-bold text-green-600">
              {totalAmount} ₽
            </span>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Заказ оформлен!">
        <div className="text-center">
          <p className="mb-4">
            Спасибо, <strong>{name}</strong>!
          </p>
          <p className="mb-4">
            Ваш заказ на сумму <strong>{totalAmount} ₽</strong> успешно оформлен.
          </p>
          <p className="mb-4">
            Мы свяжемся с вами по телефону <strong>{phone}</strong> для подтверждения.
          </p>
          <Button variant="primary" onClick={handleCloseModal}>
            Закрыть
          </Button>
        </div>
      </Modal>
    </div>
  );
}