"use client";
import React, { useContext } from "react";
import Drawer from "@mui/material/Drawer";
import { MyContext } from "@/app/context/ThemeProvider";

const AddressDrawer = () => {
  const context = useContext(MyContext);
  return (
    <Drawer
      open={context?.isOpenAddressBox}
      onClose={() => context?.isOpenAddressPanel(false)}
      className="adressPanel p-5"
      anchor="right"
    >
      <form className="w-[450px] px-5 py-5">
        <h3 className="text-[18px] font-[500] text-gray-700">
          Add Delivery Address
        </h3>
        {/* Add your address form fields here */}
      </form>
    </Drawer>
  );
};

export default AddressDrawer;
