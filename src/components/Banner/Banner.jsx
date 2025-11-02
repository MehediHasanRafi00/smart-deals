import React from "react";
import { FiSearch } from "react-icons/fi";
import bgimg1 from "../../assets/bg-hero-left.png"
import bgimg2 from "../../assets/bg-hero-right.png"

const Banner = () => {
  return (
    <section className=" relative text-center space-y-10 py-20 bg-linear-to-r from-[#FFE6FD] to-[#E0F8F5]">
        <img className="-z-10 absolute left-0 -top-12 hidden md:block" src={bgimg1} alt="" />
        <img className="-z-10 absolute right-0 -top-12" src={bgimg2} alt="" />
        
      <h1 className="font-bold text-5xl mx-auto max-w-[450px]">
        Deal your <span className="text-gradient">Products</span> in a <span className="text-gradient">Smart</span> way !
      </h1>
      <p className="text-[#627382]">
        SmartDeals helps you sell, resell, and shop from trusted local sellers —
        all in one place!
      </p>
      <div className="flex items-center justify-center ">
        <label className="input rounded-s-full shadow-2xl">
          <input
            type="search"
            placeholder="search For Products, Categoriees..."
          />
        </label>
        <span className="p-4 bg-gradient btn rounded-e-full"><FiSearch size={19}/></span>
      </div>
      <div className="space-x-3">
        <button className=" btn btn-outline border-[#9F62F2] text-[#9F62F2] btn-secondary hover:text-white">Watch All Products</button>
        <button className="btn bg-gradient">Post an Product</button>
      </div>
    </section>
  );
};

export default Banner;
