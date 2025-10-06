import React from "react";

const Carousel = () => {
  return (
    <div className="w-full relative">
      <img
        src="/images/Carousel.png"
        alt="Carousel"
        className="w-full h-[400px] object-cover"
      />
      {/* Chữ đè lên hình */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40">
        <h2 className="text-3xl md:text-5xl font-bold">Khóa học lập trình</h2>
        <p className="mt-4 text-lg md:text-xl">Học mọi lúc, mọi nơi</p>
      </div>
    </div>
  );
};

export default Carousel;
