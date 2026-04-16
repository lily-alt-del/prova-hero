import Image from "next/image";
import hero from "@/public/Hero.png";

export default function Hero() {
    return (
        <section className="flex flex-col px-[8%] py-12 lg:px-[10%] lg:flex-row justify-around">
            {/* Coluna da esquerda */}
            <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:text-left lg:gap-10 items-center justify-center "> 
                <h1 className="max-w-xl text-4xl font-bold sm:text-9xl text-white">
                    No Pain, No Gain. 
                </h1>
                <p className="max-w-xl text-lg text-gray-600 ">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">
                    <button className="flex h-12 w-full items-center justify-center rounded-xl bg-emerald-500 px-5 text-white transition-colors hover:bg-emerald-800  md:w-39.5">
                        Saiba mais
                    </button>
                    <button className="flex h-12 w-full items-center justify-center rounded-xl border border-solid border-gray-300 px-5 transition-colors hover:border-transparent hover:bg-gray-200 hover:text-black md:w-39.5">
                        Planos
                    </button>
                </div>
            </div>
            {/* Coluna da direita */}
            <div className="w-full lg:w-1/2">
                <Image
                    src={hero}
                    alt="Imagem do Hero"
                    className="relatiuve z-10 w-full md:w-[80%] lg:w-[80%"
                ></Image>
            </div>
        </section>
    )
}