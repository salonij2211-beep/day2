import React, { useState } from "react";

import pink from "../assets/glasses/pink.png";
import red from "../assets/glasses/red-red.png";
import blue from "../assets/glasses/blue.png";
import yellow from "../assets/glasses/yellow.png";

const colors = [
  { name: "Pink", img: pink },
  { name: "Red", img: red },
  { name: "Blue", img: blue },
  { name: "Yellow", img: yellow },
];

const CustomizeProduct = () => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h2 className="text-2xl font-bold">Customize Glasses</h2>

      <img src={selectedColor.img} className="w-96" />

      <div className="flex gap-4">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => setSelectedColor(color)}
            className="w-10 h-10 rounded-full border-2"
            style={{ backgroundColor: color.name.toLowerCase() }}
          />
        ))}
      </div>

      <p>
        Selected Color: <b>{selectedColor.name}</b>
      </p>
    </div>
  );
};

export default CustomizeProduct;
