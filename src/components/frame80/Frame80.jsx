import Frame105 from "./Frame105"
import image from "../../assets/frame80/Frame80.svg"

export default function Frame80() {
    return (
        <div className="relative h-[670px]">
            <img className="absolute left-0 top-1/2 -translate-y-1/2" src={image} />
            <div className="flex items-center h-full max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="ml-auto w-1/2">
                    <Frame105 />
                </div>

            </div>

        </div>
    )
}