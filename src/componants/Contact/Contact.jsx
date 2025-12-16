import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    userName: "",
    userAge: "",
    userEmail: "",
    userPassword: "",
  });

  const [focus, setFocus] = useState({
    userName: false,
    userAge: false,
    userEmail: false,
    userPassword: false,
  });

  const inputs = [
    { label: "userName", type: "text" },
    { label: "userAge", type: "text" },
    { label: "userEmail", type: "email" },
    { label: "userPassword", type: "password" },
  ];

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFocus = (field) => {
    setFocus((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocus((prev) => ({ ...prev, [field]: false }));
  };

  return (
    <div className="flex flex-col items-center mt-[120px] text-[#2c3e50]">
      <h2 className="mt-3 text-4xl font-semibold">ABOUT COMPONENT</h2>

   
      <div className="flex items-center justify-around mt-2">
        <div className="bg-[#2c3e50] w-[80px] h-[4px] mr-3"></div>
        <i className="fa-solid fa-star"></i>
        <div className="bg-[#2c3e50] w-[80px] h-[4px] ml-3"></div>
      </div>

      <form className="w-full md:w-1/2 mt-6 px-4">
        {inputs.map((input, idx) => {
          const value = form[input.label];
          const isFocused = focus[input.label];
          const floatLabel = isFocused || value !== "";

          return (
            <div key={idx} className="relative mt-8">
              <input
                type={input.type}
                value={value}
                onChange={(e) => handleChange(input.label, e.target.value)}
                onFocus={() => handleFocus(input.label)}
                onBlur={() => handleBlur(input.label)}
                placeholder=" "
                className="w-full border-0 border-b-2 border-gray-300 focus:border-[#1abc9c] focus:outline-none py-2"
              />

              <label
                className={`
                  absolute left-0 transition-all duration-300
                  ${floatLabel ? "-top-4 text-[#1abc9c] text-sm" : "top-2 text-gray-400 text-base"}
                `}
              >
                {input.label}
              </label>
            </div>
          );
        })}
      </form>

      <button className="mb-5 mt-6 bg-[#1abc9c] text-white px-6 py-2 rounded hover:bg-[#17a589] transition">
        Send Message
      </button>
    </div>
  );
}
