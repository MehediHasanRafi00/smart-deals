import React from "react";
import Banner from "../Banner/Banner";
import LatestProduct from "../LatestProduct/LatestProduct";
const latestProductsPromise = fetch('http://localhost:3000/latest-products').then(res=>res.json())

const Home = () => {
  return <div>
    
        <Banner></Banner>
        <LatestProduct latestProductsPromise={latestProductsPromise}></LatestProduct>
   
  </div>;
};

export default Home;
