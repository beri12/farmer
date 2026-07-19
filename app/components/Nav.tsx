import Link from "next/link";
import React from "react";
import { FaAngleDown } from "react-icons/fa6";


 const Nav = () => {
  return (

    <nav className="py-4">
      <div className="container flex items-center justify-between gap-5">
        <Link href="/" className="text-[17px] text-gray-800 font-[600] hover:text-primary">Home</Link>
            <Link href="/" className="text-[17px] text-gray-800 font-[600] hover:text-primary">Fruits & Vegrtables</Link>
                <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Meats & Foods </Link>
                                <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Breakfast & Dairy</Link>
                                 <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Breads &Bakery</Link>
                                            <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Beverages</Link>
                                                             <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Frozen Foods </Link>
                                                                              <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Biscuit Snacks</Link>
                                                                                               <Link href="/" className="text-[17px] text-gray-800 font-[600]  hover:text-primary">Grocery & Staples</Link>
  <span className="text-[17px] text-gray-800 font-[600]">More

    <FaAngleDown size={20} />
  </span>

      </div>
    </nav>
  )
 }


 export default Nav