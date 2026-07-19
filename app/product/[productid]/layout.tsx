import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products Details Page",
  description: "Products",
};

type ProductPageLayoutProps = {
  children: React.ReactNode;
};

const ProductPageLayout = ({ children }: ProductPageLayoutProps) => {
  return (
    <>
      {children}
    </>
  );
};

export default ProductPageLayout;