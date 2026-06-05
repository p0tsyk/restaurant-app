import { restaurantInfo } from "~/data/restaurant";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-bold mb-4">{restaurantInfo.name}</h3>
        <div className="space-y-2 text-gray-300">
          <p>{restaurantInfo.address}</p>
          <p>{restaurantInfo.phone}</p>
          <p>{restaurantInfo.workHours}</p>
        </div>
      </div>
    </footer>
  );
}