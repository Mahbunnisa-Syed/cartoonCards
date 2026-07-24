import React from "react";
import RightCard from "./RightCard";

const RightContent = ({ user }) => {
  return (
    <div id="remove" className="h-full w-2/3 p-6 flex gap-6 overflow-x-auto bg-yellow-300 rounded-2xl">
      {user.map((item) => (
        <RightCard
          key={item.id} 
          imageUrl={item.imageUrl}
          number={item.number}
          button={item.button}
        />
      ))}
    </div>
  );
};

export default RightContent;