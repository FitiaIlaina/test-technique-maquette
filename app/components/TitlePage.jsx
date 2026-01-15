import Image from "next/image";
export default function TitlePage(){
return(

    <div data-aos="fade-down" className="flex justify-center mb-12 animate-fade-in">
        <div className="inline-flex items-center gap-3 bg-white text-gray-800 px-8 py-4 rounded-full font-extrabold text-lg">
            <div className=" w-10 h-10 flex items-center justify-center">
                <Image src="/assets/img/2_Logo_Bulle.png" alt="Bulle" width={500} height={500}/>
            </div>
            <span>CREER UN SITE WEB <span className="underline decoration-3 underline-offset-4">VRAIMENT</span> UNIQUE</span>
        </div>
    </div>
)
}