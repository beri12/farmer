import React from "react";

export const metadata = {
    title: "PRODUCTS PAGE",
    description: "PRODUCTS",

};

interface ProductsPageLayoutProps {
    children: React.ReactNode;
}

const ProductsPageLayout = ({ children }: ProductsPageLayoutProps) => {
    return (
        <>
            {children}
        </>
    );
};

export default ProductsPageLayout; 