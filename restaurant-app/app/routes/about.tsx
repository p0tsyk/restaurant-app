import { MetaFunction } from "@react-router/node";
import { restaurantInfo } from "~/data/restaurant";

export const meta: MetaFunction = () => {
  return [{ title: `О нас | ${restaurantInfo.name}` }];
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">О нашем ресторане</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
          <div>
            <p className="text-lg text-gray-700 mb-4">{restaurantInfo.description}</p>
            <p className="text-gray-600 mb-6">
              Мы предлагаем аутентичные испанские блюда, приготовленные из свежайших 
              ингредиентов по традиционным рецептам. Наши повара — настоящие мастера 
              своего дела с многолетним опытом работы в лучших ресторанах Испании.
            </p>
            
            <div className="space-y-2">
              <p><strong>Адрес:</strong> {restaurantInfo.address}</p>
              <p><strong>Телефон:</strong> {restaurantInfo.phone}</p>
              <p><strong>Режим работы:</strong> {restaurantInfo.workHours}</p>
            </div>
          </div>
          
          <div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600"
              alt="Интерьер ресторана"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}