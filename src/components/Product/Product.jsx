import React from "react";
import { Link } from "react-router";

const Product = ({ product }) => {
  const { title, price_min, price_max, image,_id } = product;
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure className="px-4 pt-4">
        <img
          src={image}
          alt={title}
          className="rounded-xl h-70 w-full object-cover"
        />
      </figure>
      <div className="card-body ">
        <h2 className="card-title font-bold">{title} </h2>
        <p className="font-medium text-gradient">
          price: ৳{price_min} - ৳{price_max}
        </p>
        <div className="card-actions">
          <Link to={`/productDetails/${_id}`} className="btn btn-outline border-[#9F62F2] text-[#9F62F2] btn-secondary hover:text-white  w-full">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default Product;
