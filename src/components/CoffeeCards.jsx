import React from "react";
import { Link } from "react-router-dom";
import c1 from "../assets/c1.jpg";
import c2 from "../assets/c2.jpg";
import c3 from "../assets/c3.jpg";
import c4 from "../assets/c4.jpg";
import c5 from "../assets/c5.jpg";
import c6 from "../assets/c6.jpg";
import c7 from "../assets/c7.jpg";
import c8 from "../assets/c8.jpg";


const coffees = [
  { id: 1, name: "Classic Espresso", image: c1 },
  { id: 2, name: "Cappuccino Delight", image: c2 },
  { id: 3, name: "Cappuccino Delight", image: c3 },
  { id: 4, name: "Vanilla Latte", image: c4 },
  { id: 5, name: "Caramel Coffee", image: c5 },
  { id: 6, name: "Hazelnut Brew", image: c6 },
  { id: 7, name: "Dark Roast", image: c7 },
  { id: 8, name: "Cold Coffee", image: c8 },
];

const CoffeeCards = () => {
  return (
    <section className="px-6 py-16 bg-[#fff7f2]">
      <h2 className="text-3xl font-bold text-center mb-10 text-brown-700">
        Coffee Varieties ☕
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {coffees.map((coffee) => (
          <Link to={"/CustomizeProducte"}>
          <div
            key={coffee.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300"
          >
            <img
              src={coffee.image}
              alt={coffee.name}
              className="w-full h-48 object-cover rounded-t-xl"
            />

            <div className="p-4 text-center">
              <h3 className="font-semibold text-lg">
                {coffee.name}
              </h3>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CoffeeCards;

