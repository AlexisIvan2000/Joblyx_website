import React from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Features } from "../components/Features";
import { Download } from "../components/Download";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <div className="home">
      <Header />
      <Hero />
      <About />
      <Features />
      <Download />
      <Footer />
    </div>
  );
}
