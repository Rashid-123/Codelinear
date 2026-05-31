import Frame88 from "./Frame88"
import Frame85 from "./Frame85"
import Frame48 from "./Frame48"
import icon_N7 from "../../assets/frame79/N7.svg";
import flower from "../../assets/frame79/flower.svg";
import icon_7 from "../../assets/frame79/7.svg";
export default function Frame39() {
    return (
        <div className="relative py-[100px]">
            <img src={icon_N7} className="absolute z-10 translate-x-1/2 -translate-y-[40px]" />
            <img src={flower} className="absolute z-10 translate-y-1/4" />
            <img src={icon_7} className="absolute z-10 right-0 bottom-0 -translate-y-1/5" />

            {/* Elipse-1 */}
            <div className="absolute -translate-y-1/3 -translate-x-1/3 w-[580px] h-[580px] rounded-full"
                style={{
                    background: "linear-gradient(103.43deg, #FDA700 -1.02%, #CE5700 70.53%)",
                    filter: "blur(200px)",
                    opacity: 0.1
                }}
            />
            {/* Elipse - 2  */}
            <div className="absolute right-0 w-[780px] h-[780px] rounded-full z-10"
                style={{
                    background: "linear-gradient(103.43deg, #FDA700 -1.02%, #CE5700 70.53%)",
                    filter: "blur(200px)",
                    opacity: 0.1
                }}
            />

            {/* Elipse-3  */}
            <div className="absolute bottom-0 -translate-x-1/2 -translate-y-1/6 w-[780px] h-[780px] rounded-full z-10"
                style={{
                    background: "linear-gradient(103.43deg, #00B4FD -1.02%, #003ACE 70.53%)",
                    filter: "blur(100px)",
                    opacity: 0.1
                }}
            />



            <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 z-1000">
                <div className="flex">
                    <div className="w-1/3">
                        <Frame88 />
                    </div>
                    <div className="w-2/3 ml-[200px]" >
                        <Frame85 />
                    </div>
                </div>
                <div className="mt-[100px]">
                    <Frame48 />
                </div>

            </div>
        </div>
    )
}