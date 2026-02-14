import React from "react";
import { FaHeart } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import Button from "../Button/Button";

const Cards = ({ image, title, price }) => {
  return (
    <div className="bg-zinc-100 p-5 rounded-xl">
      
      {/* Card icons */}
      <div className="flex justify-between items-center">
        <span className="text-2xl text-zinc-300 cursor-pointer">
          <FaHeart />
        </span>

        <button className="bg-gradient-to-b from-green-400 to-green-500 text-white text-lg px-4 py-3 rounded-lg">
          <FaPlus />
        </button>
      </div>

      {/* Card image */}
      <div className="w-full h-[200px] flex items-center justify-center mt-4">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Card content */}
      <div className="text-center">
        <h3 className="text-xl font-semibold mt-3">{title}</h3>
        <p className="text-2xl font-bold mt-4 mb-3">{price}</p>
        <Button content="Shop Now" />
      </div>
    </div>
  );
};

export default Cards;
