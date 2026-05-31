import Frame93 from "./Frame93"
import cb7 from "../../assets/frame12/CB7.svg"
import frame92 from "../../assets/frame12/Frame92.svg";
export default function Frame12() {
    return (
        <div className="relative h-[600px]">
            
            <img className="absolute top-1/2 -translate-y-1/2 left-0 -z-2000" src={cb7} />
            <img className=" right-0 top-1/2 -translate-y-1/2 absolute" src={frame92} />
            
            <div className="flex items-center h-full  max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="w-1/2">
                    <Frame93 />
                </div>
            </div>

        </div>
    )
}