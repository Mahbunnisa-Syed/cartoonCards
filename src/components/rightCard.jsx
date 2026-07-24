import React from "react";

const RightCard = ({ imageUrl, number, button }) => {
  return (
    <div
      className="transition duration-300 hover:shadow-2xl hover:shadow-pink-500/50 w-80 h-full shrink-0 bg-cover rounded-2xl flex flex-col justify-between"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <h2 className="bg-white m-2 h-10 w-10 rounded-full font-bold flex justify-center items-center">
        {number}
      </h2>

      <div className="flex justify-center pb-4">
        <button className="bg-white hover:bg-pink-600 hover:text-white text-black font-semibold px-6 py-2 rounded-xl transition-colors duration-300">
          {button}
        </button>
      </div>
    </div>
  );
};

export default RightCard;
