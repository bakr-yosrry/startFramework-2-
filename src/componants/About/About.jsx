import React from "react";

export default function About() {
  return (
    <>
      <div
  className="flex flex-col items-center justify-center bg-[#1abc9c] py-[220px]"
>
  <h2 className="text-white mt-3 text-4xl font-semibold">ABOUT COMPONENT</h2>
  <div className="flex items-center justify-around mt-2">
    <div className="bg-white w-[80px] h-[4px] mr-3"></div>
    <i className="fa-solid fa-star text-white"></i>
    <div className="bg-white w-[80px] h-[4px] ml-3"></div>
  </div>


  <div className="container mx-auto text-white mt-6 px-4">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="px-4 mt-4">
        <p>
          Freelancer is a free bootstrap theme created by Route. The download
          includes the complete source files including HTML, CSS, and
          JavaScript as well as optional SASS stylesheets for easy
          customization.
        </p>
      </div>
      <div className="px-4 mt-4">
        <p>
          Freelancer is a free bootstrap theme created by Route. The download
          includes the complete source files including HTML, CSS, and
          JavaScript as well as optional SASS stylesheets for easy
          customization.
        </p>
      </div>
    </div>
  </div>
</div>
      
    </>
  );
}
