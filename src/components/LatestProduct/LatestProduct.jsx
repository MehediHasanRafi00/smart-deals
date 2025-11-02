import React, { use } from "react";
import Product from "../Product/Product";

const LatestProduct = ({ latestProductsPromise }) => {
  const Products = use(latestProductsPromise);
  console.log(Products);
  return (
    <div className="my-20">
      <h2 className="font-bold text-5xl text-center mb-10">
        Recent <span className=" text-gradient">Products</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 container mx-auto gap-5">
        {Products.map((product) => (
          <Product key={product._id} product={product}></Product>
        ))}
      </div>
    </div>
  );
};

export default LatestProduct;
