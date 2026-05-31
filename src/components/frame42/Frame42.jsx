import N7 from "../../assets/frame42/N7.svg"
import Frame120 from "./Frame120"
export default function Frame42() {
    return (
        <div className="relative overflow-hidden ">
            <div className="absolute top-[750px] w-[1400px] h-[500px] rounded-full"
                style={{
                    background: "linear-gradient(103.43deg, #00B4FD -1.02%, #003ACE 70.53%)",
                    filter: "blur(200px)",
                    opacity: 0.3
                }}
            />
            <div className="flex items-start max-w-[1440px] h-[790px] mx-auto px-6 md:px-12 py-[50px] md:py-[130px] ">
                <img src={N7} className="w-1/3" />
                <div className="w-2/3 ml-[40px] ">
                    <Frame120 />
                    <p className="font-normal text-[14px] leading-[1.3] mt-[100px] opacity-30">Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]</p>
                </div>
            </div>


        </div>

    )
}