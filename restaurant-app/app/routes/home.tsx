import { Link } from "react-router";
import { MetaFunction } from "@react-router/node";
import { restaurantInfo } from "~/data/restaurant";

export const meta: MetaFunction = () => {
  return [{ title: restaurantInfo.name }];
};

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-5xl font-bold mb-6">{restaurantInfo.name}</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        {restaurantInfo.description}
      </p>
      <Link
        to="/menu"
        className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
      >
        Посмотреть меню
      </Link>
    </div>
  );
}