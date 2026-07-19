"use client";

import React, { useContext, useState } from "react";
import Image from "next/image";
import { FiPlus } from "react-icons/fi";
import Radio from "@mui/material/Radio";
import Button from "@mui/material/Button";
import { MyContext } from "@/app/context/ThemeProvider";

import AddressDrawer from "./AddressDrawer";

const Checkout = () => {
  const context = useContext(MyContext);

  const [selectedAddress, setSelectedAddress] = useState(0);

  const addresses = [
    {
      id: 1,
      type: "Home",
      city: "Addis Ababa",
      address: "Bole 1000 street Gabon Friendship supermarket near",
      phone: "+251934419219",
    },
    {
      id: 2,
      type: "Office",
      city: "Addis Ababa",
      address: "Mexico Square near Commercial Bank",
      phone: "+251911223344",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Fortune Sunlite...",
      qty: 1,
      price: 99,
      image: "/product1.png",
    },
    {
      id: 2,
      name: "Fresh Oil...",
      qty: 2,
      price: 120,
      image: "/product1.png",
    },
    {
      id: 3,
      name: "Organic Rice...",
      qty: 1,
      price: 55,
      image: "/product1.png",
    },
    {
      id: 4,
      name: "Cooking Pasta...",
      qty: 3,
      price: 80,
      image: "/product1.png",
    },
  ];

  const total = products.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
      <section className="bg-gray-100 py-8 min-h-screen">
        <div className="container mx-auto w-[95%] lg:w-[70%] flex flex-col lg:flex-row gap-5">
          
          {/* LEFT SIDE */}
          <div className="bg-white rounded-md shadow-md w-full lg:w-[70%]">
            
            {/* HEADER */}
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <h2 className="text-[22px] font-[600] text-gray-800">
                Select Delivery Address
              </h2>

              <Button
                className="!text-primary !border !border-primary !capitalize !font-[600] !px-5"
                onClick={() => context?.isOpenAddressPanel(true)}
              >
                <FiPlus size={20} className="mr-1" />
                Add New Address
              </Button>
            </div>

            {/* ADDRESS LIST */}
            <div className="flex flex-col gap-4 p-5">
              {addresses.map((item, index) => (
                <label
                  key={item.id}
                  className={`border rounded-md p-4 flex flex-col md:flex-row gap-4 cursor-pointer transition-all ${
                    selectedAddress === index
                      ? "border-primary bg-primary/5"
                      : "border-gray-200 bg-[#f9f9f9]"
                  }`}
                >
                  <div>
                    <Radio
                      checked={selectedAddress === index}
                      onChange={() => setSelectedAddress(index)}
                    />
                  </div>

                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[15px] font-[600] text-gray-800">
                      {item.type}
                    </span>

                    <span className="text-[14px] text-gray-600">
                      {item.city}
                    </span>

                    <p className="text-[14px] text-gray-700">
                      {item.address}
                    </p>

                    <span className="text-[14px] text-gray-700">
                      {item.phone}
                    </span>
                  </div>

                  <div className="flex items-start md:items-center">
                    <Button className="!text-primary !capitalize !font-[600]">
                      Edit
                    </Button>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[30%]">
            <div className="bg-white rounded-md shadow-md overflow-hidden">
              
              {/* HEADER */}
              <div className="p-5 border-b border-gray-200">
                <h2 className="text-[20px] font-[600] text-gray-700">
                  Your Order
                </h2>
              </div>

              {/* TABLE HEADER */}
              <div className="flex items-center justify-between py-3 px-4 border-b border-gray-200">
                <span className="text-[15px] font-[600] text-gray-700">
                  Product
                </span>

                <span className="text-[15px] font-[600] text-gray-700">
                  Subtotal
                </span>
              </div>

              {/* PRODUCT LIST */}
              <div className="max-h-[350px] overflow-y-auto">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 py-3 px-4 border-b border-gray-100"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={65}
                      height={65}
                      className="rounded-md object-cover"
                    />

                    <div className="flex-1">
                      <h4 className="text-[14px] font-[500] text-gray-800">
                        {product.name}
                      </h4>

                      <span className="text-[13px] text-gray-500">
                        Qty : {product.qty}
                      </span>
                    </div>

                    <span className="text-[14px] font-[600] text-gray-700">
                      ${product.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="p-5 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[17px] font-[600] text-gray-800">
                    Total
                  </span>

                  <span className="text-[18px] font-[700] text-primary">
                    ${total}
                  </span>
                </div>

                <Button className="btn-g !w-full !py-3">
                  Proceed To Checkout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AddressDrawer />
    </>
  );
};

export default Checkout;