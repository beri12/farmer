
import Link from "next/link"
import Banner from "./components/Banner"
import CartSlider from "./components/CartSlider"
import HomeSlider from "./components/HomeSlider"
import PopularProduct from "./components/PopularProduct"
import ProductSlider from "./components/ProductSlider"
import { MdOutlineArrowRightAlt } from "react-icons/md";
import ProductRow from "./components/ProductRow"

export default function Home() {
    return (
        <>
        <div className="slideerWrapper bg-[#f1f1f1] py-5 pb-0">
         <HomeSlider />
         <CartSlider />
         <PopularProduct />
         <Banner />


         <ProductRow title={"Latest Products"} />
          <ProductRow title={"Feautured Products"} />
           <ProductRow title={"Breakfast & Diary"} />

          

        </div>
        
        </>
    )
}