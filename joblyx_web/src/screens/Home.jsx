import React from "react";
import { Features } from "../components/Features";
import { Download } from "../components/Download";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import {About} from "../components/About";

export function Home() {
    return (
        <div className="home"> 
        <Header />
        <About />
        <Features />
        <Download />
        <Footer />
        
        
        </div>
    )
}