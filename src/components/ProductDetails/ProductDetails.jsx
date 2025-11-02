import React, { use, useEffect, useRef, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const product = useLoaderData();
  const [bids, setBids] = useState([]);
  const bidModalRef = useRef(null);
  const { user } = use(AuthContext);
  const {
    image,
    condition,
    usage,
    description,
    title,
    category,
    price_max,
    price_min,
    created_at,
    _id,
    seller_name,
    email,
    location,
    seller_contact,
    status,
  } = product;
  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(" Bids for this product", data);
        setBids(data);
      });
  }, [_id]);

  const handleModalOpen = () => {
    bidModalRef.current.showModal();
  };
  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;
    console.log(_id, name, email, bid);
    const newBid = {
      product: _id,
      buyer_image: user.photoURL,
      buyer_name: name,
      buyer_email: email,
      bid_price: bid,
      status: "pending",
    };
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            icon: "success",
            title: "Your bid has been placed",
            showConfirmButton: false,
            timer: 1500,
          });
          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          newBids.sort((a, b) => b.bid_price - a.bid_price);
          setBids(newBids);
        }
      });
  };
  return (
    <div className="container mx-auto my-20">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="space-y-7.5 flex-1">
          <img
            className="w-full max-h-[500px] object-cover rounded-2xl"
            src={image}
            alt=""
          />
          <div className="bg-white p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-5">Product Description</h3>
            <div className="flex justify-between font-medium">
              <p>
                <span className="text-gradient">Condition : </span>
                {condition}{" "}
              </p>
              <p>
                <span className="text-gradient">Usage Time : </span>
                {usage}{" "}
              </p>
            </div>
            <div className="divider"></div>
            <p className="text-[#969A9D]">
              {description} readable content of a page when looking at its
              layout. The point of using Lorem Ipsum is that it has a
              more-or-less normal distribution of letters, as opposed to using
              'Content here, content here', making it look like readable
              English. Many desktop publishing packages and web page editors now
              use Lorem Ipsum as their default model text, and a search for
              'lorem ipsum' will uncover many web sites still in their infancy.
              Various versions have evolved over the years, sometimes by
              accident, sometimes on purpose (injected humour and the like).
            </p>
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <Link to={-1} className="flex items-center gap-2 text-lg font-medium">
            <FaArrowLeft />
            Back to Products
          </Link>
          <h1 className="font-bold text-4xl md:text-5xl">{title}</h1>
          <div className="badge badge-soft badge-secondary font-medium text-base ">
            {category}
          </div>
          <div className="p-6 rounded-2xl bg-white">
            <span className="font-bold text-3xl text-[#4CAF50]">
              ৳{price_min} - ৳{price_max}
            </span>
            <p className="text-base mt-2">Price starts from </p>
          </div>
          <div className="p-6 rounded-2xl bg-white">
            <h3 className="text-xl font-semibold mb-5">Product Details</h3>
            <p className="text-base">
              <span className="font-semibold">Product ID:</span> {_id}
            </p>
            <p className="text-base">
              <span className="font-semibold">Posted: </span>
              {new Date(created_at).toLocaleDateString()}
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white space-y-3">
            <h3 className="text-xl font-semibold mb-3">Seller Information</h3>
            <div className="flex items-center gap-4">
              <img
                className="w-14"
                src="https://cdn-icons-png.flaticon.com/512/6858/6858504.png"
                alt=""
              />
              <div>
                <h5 className="text-base font-semibold">{seller_name}</h5>
                <p className="">{email}</p>
              </div>
            </div>
            <p>
              <span className="font-semibold">Location: </span>
              {location}
            </p>
            <p>
              <span className="font-semibold">Contact: </span>
              {seller_contact}
            </p>
            <div className="flex items-center gap-3">
              <p className="font-semibold">Status: </p>
              <div className="badge badge-warning text-black rounded-full py-3">
                {status}
              </div>
            </div>
          </div>
          <button onClick={handleModalOpen} className="btn bg-gradient w-full">
            I want Buy This Product
          </button>

          <dialog
            ref={bidModalRef}
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg"> Give the best offer! </h3>
              <p className="py-4">Offer something seller cannot resist</p>
              <form onSubmit={handleBidSubmit}>
                <fieldset className="fieldset">
                  <label className="label">Buyer Name</label>
                  <input
                    type="text"
                    name="name"
                    className="input w-full"
                    readOnly
                    defaultValue={user.displayName}
                  />
                  <label className="label">Buyer Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input w-full"
                    readOnly
                    defaultValue={user.email}
                  />
                  <label className="label">Place your Price</label>
                  <input
                    type="number"
                    name="bid"
                    className="input w-full"
                    placeholder=""
                  />

                  <button className="btn mt-4 bg-gradient">Submit Bid</button>
                </fieldset>
              </form>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn">Cancel</button>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>
      <div className="mt-30">
        <h2 className="font-bold text-4xl md:text-5xl ">
          {" "}
          Bids For This Products:{" "}
          <span className=" text-gradient ">{bids.length}</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL NO.</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr key={bid._id}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img src={bid?.buyer_image} />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
