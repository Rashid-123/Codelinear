import Frame31 from "./Frame31"
import Frame87 from "./Frame87"

export default function Frame13() {
    return (
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-[100px]">
            <div className="flex w-full mt-[150px]">
                <div className="w-1/2">
                    <Frame31 />
                </div>
                <div className="w-1/2 ">
                    <Frame87 />
                </div>
            </div>
        </div>
    )
}