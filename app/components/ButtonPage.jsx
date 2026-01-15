
import { FaCalendarAlt } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";

import Image from "next/image";
export default function ButtonPage() {
    return (
        <div className=" flex flex-col sm:flex-row items-center justify-center gap-6 relative">
            <div data-aos="zoom-in-up" className="relative">
                <button className="group bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-800 font-extrabold px-8 py-4 rounded-xl text-lg flex items-center gap-3 hover:shadow-2xl hover:shadow-black-500 transition-all duration-300 hover:scale-105">
                    <FaCalendarAlt className="w-6 h-6" />
                    Prendre RDV
                </button>

                <div className="absolute -bottom-20 -left-10 w-32 h-32 hidden sm:block animate-bounce">
                    <Image className="w-full h-full object-contain" src="/assets/img/3_Un_Ptit_Click.png" alt=" un ptit click " width={500} height={500} />
                </div>
            </div>
            <button data-aos="zoom-in-up" className="border-2 border-emerald-400 font-extrabold text-emerald-400 px-8 py-4 gap-3 rounded-xl text-lg flex items-center hover:shadow-2xl hover:text-gray-800 hover:bg-emerald-400 transition-all duration-300 hover:scale-105">
                Découvrir nos projets
                <FaArrowDown className="w-6 h-6" />
            </button>

        </div>
    )
}