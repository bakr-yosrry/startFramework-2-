import React from 'react'
import img1 from'../../assets/avataaars.svg'

export default function StartFrmework() {
  return <>
  <div className="pb-4 flex flex-col items-center justify-center bg-[#1abc9c]">
  <img
    src={img1}
    alt="#"
    className="w-[250px] mt-[170px]"
  />

  <h2 className="text-white mt-3 text-4xl font-semibold">
    START FRAMEWORK
  </h2>

  {/* Star Divider */}
  <div className="flex items-center justify-around mt-2">
    <div className="bg-white w-[80px] h-[4px] mr-3"></div>

    <i className="fa-solid fa-star text-white"></i>

    <div className="bg-white w-[80px] h-[4px] ml-3"></div>
  </div>

  <p className="text-white my-5 text-center">
    Graphic Artist - Web Designer - Illustrator
  </p>
</div>
  </>
}
