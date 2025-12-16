import React, { useState } from "react";
import img2 from "../../assets/poert1.png";
import img3 from "../../assets/port2.png";
import img4 from "../../assets/port3.png";
import './portfolio.css'

export default function Portfolio() {
  const images = [img2, img3, img4, img2, img3, img4];
  const [selectedImage, setSelectedImage] = useState(null);

  const handleClose = (e) => {
    if (e.target.classList.contains("lightbox")) {
      setSelectedImage(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center mt-[120px] text-[#2c3e50]">
  <h2 className="mt-3 text-4xl font-semibold">PORTFOLIO COMPONENT</h2>

  <div className="container mx-auto my-10 px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((src, index) => (
        <div key={index}>
          <div className="relative group rounded-lg overflow-hidden">
            <img
              src={src}
              alt=""
              className="w-full rounded-lg cursor-pointer"
              onClick={() => setSelectedImage(src)}
            />

            <div
              className="
                absolute inset-0
                bg-[#1abc9c]/90
                flex items-center justify-center
                opacity-0 group-hover:opacity-100
                transition-opacity duration-300
                cursor-pointer
              "
              onClick={() => setSelectedImage(src)}
            >
              <i className="fa-solid fa-plus text-white text-6xl"></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

 {selectedImage && (
  <div
    className="
      fixed inset-0 z-[9999]
      bg-black/80
      flex items-center justify-center
    "
    onClick={() => setSelectedImage(null)}
  >
    <img
      src={selectedImage}
      alt=""
      className="max-h-[70%] max-w-[70%] rounded-lg"
      onClick={(e) => e.stopPropagation()}
    />
  </div>
)}
</div>
  );
}
