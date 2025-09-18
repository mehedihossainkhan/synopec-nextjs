// Mark this component as a client component
"use client";
import dynamic from 'next/dynamic';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { useEffect } from 'react';
import Header from "@/components/common/Header/Header";
import Hero from "@/components/common/Hero/Hero";
import ProductDetails from "@/components/common/Product_details/ProductDetails";

export default function Home() {
    useEffect(() => {
    }, []);

    return (
        <>
                <Header />
                <Hero />
                <ProductDetails />
        </>
    );
}
