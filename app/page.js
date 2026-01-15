"use client";
import Image from "next/image";
import TitlePage from "./components/TitlePage";
import HeadingPage from "./components/HeadingPage";
import ButtonPage from "./components/ButtonPage";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic"
    });
  }, []);
  return (
    <section className="w-full min-h-screen bg-black flex items-center justify-center py-20 px-6 ">
      <div className="max-w-6xl mx-auto w-full">
        <TitlePage />
        <HeadingPage />
        <ButtonPage />
      </div>
    </section>
  );
}
