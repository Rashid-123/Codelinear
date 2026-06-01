import cb7 from "../../assets/frame82/CB7.svg"
import Frame1 from "../Frame1";
import Frame2 from "../Frame2";
export default function Frame82() {
    return (
        <div className="py-[110px] max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex items-center relative rounded-[28px] bg-gradient-to-r from-[#031E2A] to-[#000D12] h-[430px] p-[65px] overflow-hidden">
                <img src={cb7} className="absolute  max-h-[390px] top-0 right-0 " />

                <div className="flex flex-col gap-8 w-1/2 z-10">
                    <p className="text-normal text-[53px] leading-[1.2] trailing-[0.01rem]">Take the full advantage of going paper-less now.</p>
                    <p className="text-normal text-base leading-[1.3] opacity-80">CB7 helps your financial institution improve the client experience,<br></br> automate and optimize procedures, simplify banking operations</p>
                </div>

                <div className="flex justify-around w-1/2 z-10">
                    <Frame2 text={["contact", "us"]} />
                    <Frame1 text={["request", "demo"]} />
                </div>
            </div>
        </div>
    )
}