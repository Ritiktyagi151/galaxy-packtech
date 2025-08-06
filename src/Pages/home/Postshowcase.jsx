import React from "react";

const Postshowcase = () => {
  return (
    <div
      className="p-4 md:p-10 h-auto min-h-[85vh] bg-fixed"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/thumbnails/049/046/965/small/modern-oil-refinery-plant-processing-fuel-and-gas-using-industrial-equipment-photo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-6 lg:gap-8 rounded-4xl bg-[#D5EBA2]/50 backdrop-blur-sm p-4 md:p-6 lg:p-10 overflow-x-auto">
        <img
          className="h-[300px] md:h-[350px] lg:h-[450px] shadow-[0_0_15px_4px_rgba(190,242,100,0.5)] border-1 hover:rotate-2 transition-all duration-500 rounded-2xl border-gray-500 w-full md:w-[200px] lg:w-[300px] object-cover"
          src="https://i.pinimg.com/1200x/da/48/8c/da488cd003d3c32bae0703d17f899697.jpg"
          alt=""
        />
        <img
          className="h-[300px] md:h-[350px] lg:h-[450px] border-1 shadow-[0_0_15px_4px_rgba(190,242,100,0.5)] rounded-2xl hover:-rotate-2 transition-all duration-500 border-gray-500 w-full md:w-[200px] lg:w-[300px] object-cover"
          src="https://i.pinimg.com/1200x/99/27/4f/99274fa9ed94e15f46aced7cba879cb0.jpg"
          alt=""
        />
        <img
          className="h-[300px] md:h-[350px] lg:h-[450px] border-1 shadow-[0_0_15px_4px_rgba(190,242,100,0.5)] rounded-2xl hover:rotate-2 transition-all duration-500 border-gray-500 w-full md:w-[200px] lg:w-[300px] object-cover"
          src="https://i.pinimg.com/736x/36/7e/00/367e007e125ec2ea124f7ca45d9ee05a.jpg"
          alt=""
        />
        <img
          className="h-[300px] md:h-[350px] lg:h-[450px] border-1 shadow-[0_0_15px_4px_rgba(190,242,100,0.5)] rounded-2xl hover:-rotate-2 transition-all duration-500 border-gray-500 w-full md:w-[200px] lg:w-[300px] object-cover"
          src="https://i.pinimg.com/736x/d9/34/91/d934914e4025c49ca94976c2b4738f7f.jpg"
          alt=""
        />
      </div>
    </div>
  );
};

export default Postshowcase;