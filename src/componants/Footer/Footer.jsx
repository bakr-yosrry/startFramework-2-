import React from "react";

export default function Footer() {
  return (
    <>
     <div className="bg-[#2c3e50] text-white">
  <div className="container mx-auto  px-4 py-10">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-center">
      
      <div>
        <h3 className="text-xl font-semibold mb-3">LOCATION</h3>
        <p>2215 John Daniel Drive</p>
        <p>Clark, MO 65243</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">AROUND THE WEB</h3>

        <div className="flex justify-center items-center gap-3">
  <span className="w-10 h-10 border border-white rounded-full flex items-center justify-center cursor-pointer transition">
    <i className="fa-brands fa-facebook-f text-white"></i>
  </span>

  <span className="w-10 h-10 border border-white rounded-full flex items-center justify-center cursor-pointer transition">
    <i className="fa-brands fa-twitter text-white"></i>
  </span>

  <span className="w-10 h-10 border border-white rounded-full flex items-center justify-center cursor-pointer transition">
    <i className="fa-brands fa-linkedin-in text-white"></i>
  </span>

  <span className="w-10 h-10 border border-white rounded-full flex items-center justify-center cursor-pointer transition">
    <i className="fa-solid fa-globe text-white"></i>
  </span>
</div>
      </div>

     
      <div>
        <h3 className="text-xl font-semibold mb-3">ABOUT FREELANCER</h3>
        <p className="leading-relaxed">
          Freelance is a free to use, licensed Bootstrap theme created by Route
        </p>
      </div>

    </div>
  </div>
</div>

{/* Footer Bottom */}
<div className="bg-[#1a252f] text-white text-center py-4">
  <p>Copyright © Your Website 2021</p>
</div>
    </>
  );
}
