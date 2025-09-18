"use client"
import "@/assets/css/inter-fonts.css";
import "@/assets/css/bootstrap.min.css";
import "@/assets/css/spacing.css";
import "@/assets/css/fontawesome.min.css";
import "@/assets/scss/main.scss";
import Loading from "@/components/common/Loading/Loading";
import React, {useEffect, useState} from "react";
import {usePathname} from "next/navigation";
import {Metadata} from "@/components/common/Metadata/Metadata";

export default function RootLayout({children}) {

    const [isLoading, setIsLoading] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 200); // Adjust the loading duration as needed

        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <html lang="en">
        <head>
            <title>{Metadata.title}</title>
            <meta name="description" content={Metadata.description}/>
            <link rel="icon" href="/favicon.svg" sizes="any"/>
        </head>
        <body>
        <Loading isLoading={isLoading}/>
        {!isLoading && children}
        </body>
        </html>
    );
}
