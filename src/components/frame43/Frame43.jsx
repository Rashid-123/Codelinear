import Frame1 from "../Frame1";
import Frame2 from "../Frame2";

export default function Frame43() {
    return (
        <div className="flex items-center max-w-[1440px] mx-auto h-[320px] px-6 md:px-12">
            <div className="flex flex-col gap-8 w-1/2">
                <p className="text-normal text-[53px] leading-[1.2] trailing-[0.01rem]">Take the full advantage of going paper-less now.</p>
                <p className="text-normal text-base leading-[1.3] opacity-70">CB7 helps your financial institution improve the client experience, <br></br> automate and optimize procedures, simplify banking operations </p>
            </div>
            <div className="w-1/2">
                <div className="flex gap-[40px] justify-end">   <Frame2 text={["contact", "us"]} />
                    <Frame1 text={["request", "demo"]} />
                </div>
            </div>

        </div>
    )
}