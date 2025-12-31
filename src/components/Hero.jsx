import React from "react";
import CoffeeCards from "./CoffeeCards";
export default function Hero(){
  
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center bg-[#f7efe5] px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-brown-700">
        Fresh Coffee, Fresh Mood ☕
      </h1>
      <p className="mt-4 text-gray-600 max-w-xl">
        Experience premium coffee blends made with love.
        Start your day with Coffeeeco.
      </p>

      <button className="mt-6 bg-brown-700 text-white px-6 py-3 rounded-full hover:bg-brown-600">
        Shop Now
      </button>
      <CoffeeCards/>
    </section>
  );
};