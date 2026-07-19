"use client";

import React, { useContext } from "react";
import Link from "next/link";
import Image from "next/image";

import { LiaShippingFastSolid } from "react-icons/lia";
import { PiKeyReturnLight } from "react-icons/pi";
import { BsWallet2 } from "react-icons/bs";
import { LiaGiftsSolid } from "react-icons/lia";
import { BiSupport } from "react-icons/bi";
import { IoChatboxOutline } from "react-icons/io5";
import { FaInstagram, FaFacebookF, FaTiktok, FaTelegram } from "react-icons/fa";

import { Button, Drawer } from "@mui/material";

import { MyContext } from "../context/ThemeProvider";

interface ContextType {
  isOpenAddressBox: boolean;
  isOpenAddressPanel: (open: boolean) => void;
}

const Footer = () => {
  const context = useContext(MyContext) as ContextType;

  return (
    <>
      <footer className="bg-[#fafafa] py-8">
        <div className="container">
          <div className="flex items-center justify-center gap-2 py-3 lg:py-8 pb-0 lg:pb-8 px-0 lg:px-5">
            
            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <LiaShippingFastSolid className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
              <h3 className="text-[12px] font-[500]">Free shipping</h3>
              <p className="text-[13px] font-[500] text-gray-600">
                For all Orders Over $100
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <PiKeyReturnLight className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
              <h3 className="text-[16px] font-[600] mt-3">
                30 Days Returns
              </h3>
              <p className="text-[13px] font-[500] text-gray-600">
                For Exchange product
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <BsWallet2 className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
              <h3 className="text-[16px] font-[600] mt-3">
                Secured Payment
              </h3>
              <p className="text-[13px] font-[500] text-gray-600">
                Payment Cards Accepted
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <LiaGiftsSolid className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
              <h3 className="text-[16px] font-[600] mt-3">Special Gifts</h3>
              <p className="text-[13px] font-[500] text-gray-600">
                Our First Product Order
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <BiSupport className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
              <h3 className="text-[16px] font-[600] mt-3">Support 24/7</h3>
              <p className="text-[13px] font-[500] text-gray-600">
                Contact us Any Time
              </p>
            </div>
          </div>

          <hr />

          <div className="flex justify-between py-8">
            <div className="col1 w-[20%] flex flex-col gap-4 border-r border-[rgba(0,0,0,0.1)]">
              <h3 className="text-[20px] font-[600] text-gray-600">
                Contact Us
              </h3>

              <p className="text-[14px] font-normal pb-4">
                Addis Ababa - Bole Store
                <br />
                Bole Gabon Street Addis Ababa
              </p>

              <Link
                href="mailto:bekerberiso@gmail.com"
                className="text-gray-700 font-[600] text-[15px] hover:text-primary"
              >
                <span>(251) 934419219</span>

                <div className="flex items-center gap-3 mt-3">
                  <IoChatboxOutline className="text-[40px] text-primary" />

                  <div className="flex flex-col">
                    <span className="text-[16px] font-[600]">
                      Online Chat
                    </span>

                    <span className="text-[14px] text-gray-500">
                      Get Expert Help
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col2 w-[35%] flex justify-between gap-5 pl-10">
              <div className="box">
                <h3 className="text-[20px] font-[600] text-gray-600">
                  Products
                </h3>

                <ul className="list mt-5">
                  {[
                    "Price drop",
                    "New Products",
                    "Best Sales",
                    "Contact Us",
                    "Sitemap",
                    "Stores",
                  ].map((item, index) => (
                    <li key={index} className="mb-2">
                      <Link
                        href="/"
                        className="text-[15px] font-[600] text-gray-600 hover:text-primary"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="box">
                <h3 className="text-[20px] font-[600] text-gray-600">
                  Our Companies
                </h3>

                <ul className="list mt-5">
                  {[
                    "Delivery",
                    "Legal Notice",
                    "Terms and condition of use",
                    "About Us",
                    "Secure Payment",
                    "Stores",
                  ].map((item, index) => (
                    <li key={index} className="mb-2">
                      <Link
                        href="/"
                        className="text-[15px] font-[600] text-gray-600 hover:text-primary"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col3 w-[45%] pl-20">
              <h3 className="text-[20px] font-[600] text-gray-600">
                Subscribe to newsletter
              </h3>

              <p className="text-[14px] mt-3">
                Subscribe to our latest newsletter to get news about special
                discounts.
              </p>

              <form className="flex flex-col gap-5 w-[500px] mt-5">
                <input
                  type="email"
                  className="w-full h-[40px] bg-white border border-[rgba(0,0,0,0.1)] outline-none rounded-lg px-4"
                  placeholder="your email address"
                />

                <div className="btn">
                  <Button className="btn-g">Subscribe</Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <hr />

        <div className="bottomstrip py-3">
          <div className="container flex items-center justify-between">
            <div className="socials flex items-center gap-4">
              {[FaFacebookF, FaInstagram, FaTiktok, FaTelegram].map(
                (Icon, index) => (
                  <Link
                    key={index}
                    href="/"
                    className="flex items-center justify-center bg-white rounded-full border border-[rgba(0,0,0,0.1)] w-[40px] h-[40px] hover:bg-primary group transition"
                  >
                    <Icon
                      size={20}
                      className="text-gray-600 group-hover:text-white"
                    />
                  </Link>
                )
              )}
            </div>

            <p className="text-center">&copy; Oncarts E-commerce</p>

            <div className="flex justify-end gap-3">
              <Image
                src="/mastercard.png"
                alt="Mastercard"
                width={80}
                height={80}
              />

              <Image
                src="/paypal.png"
                alt="PayPal"
                width={80}
                height={80}
              />

              <Image
                src="/telebirr.png"
                alt="Telebirr"
                width={80}
                height={80}
              />

              <Image
                src="/mpesa.png"
                alt="Mpesa"
                width={80}
                height={80}
              />
            </div>
          </div>
        </div>

        <br />
        <br />
        <br />
      </footer>

    </>
  );
};

export default Footer;