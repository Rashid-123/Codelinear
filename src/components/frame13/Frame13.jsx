import Frame31 from "./Frame31"
import Frame87 from "./Frame87"

export default function Frame13() {
    return (
        <div className="relative">
            {/* Elipse  */}
            <div className="absolute left-[970px] top-[500px] w-[560px] h-[560px] rounded-full -z-10 "
                style={{
                    background: "linear-gradient(105.43deg, #00B4FD -1.02%, #003ACE 70.53%)",
                    filter: "blur(200px)",
                    opacity: 0.15
                }}
            />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-[100px] overflow-hidden">
                <div className="flex w-full mt-[150px]">
                    <div className="w-1/2">
                        <Frame31 />
                    </div>
                    <div className="w-1/2 ">
                        <Frame87 />
                    </div>
                </div>
            </div>
        </div>
    )
}