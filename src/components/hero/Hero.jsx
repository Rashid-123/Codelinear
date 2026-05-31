import Frame5 from "./Frame5"
import Frame75 from "./Frame75"
import Frame114 from "./Frame114"
export default function Hero() {
    return (
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className=" flex justify-between  mt-[230px]">
                <div className="flex flex-col gap-[130px] ">
                    <Frame5 />
                    <Frame75 />
                </div>
                <Frame114 />
            </div>
        </div>
    )
}