import React from "react";

function SliderItems({ image, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <img src={image} alt={title} className=" object-cover w-[70%] h-[300px] mx-auto flex flex-col items-center justify-center" />
      <h2 className="text-3xl font-bold mt-4">{title}</h2>
    </div>
   
  );
}

export default SliderItems;