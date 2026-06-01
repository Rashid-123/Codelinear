import Frame2 from "../Frame2";
import Frame36 from "../../components/Frame36";
import Arrow from "./Arrow";
import star from "../../assets/frame40/star.svg"

export default function Frame40() {
    return (
        <div className="relative">
            <div className="absolute top-[160px] left-[60px] w-[560px] h-[560px] rounded-full -z-10 "
                style={{
                    background: "linear-gradient(105.43deg, #00B4FD -1.02%, #003ACE 70.53%)",
                    filter: "blur(200px)",
                    opacity: 0.14
                }}
            />
            <div className="flex max-w-[1440px] mx-auto px-6 md:px-12 py-[80px]">
                <div className="flex flex-col gap-[80px] w-1/2">
                    <p className="font-normal max-w-[460px] text-[36px] leading-[1.2] trailing-[0.01rem] text-[#E9F4F9]">Get yourself up-to-speed on all the things happening in fintech</p>
                    <div> <Frame2 text={["Insights"]} /></div>
                </div>

                <div className="flex flex-col gap-[40px] w-1/2">
                    <div className="flex gap-[30px] p-[25px] bg-[#01141B] rounded-[18px]">
                        <div className="grid grid-cols-2 w-1/2 gap-[64px] p-[18px] bg-[#07193C] rounded-lg">
                            <img src={star} />
                            <img src={star} />
                            <img src={star} />
                            <img src={star} />
                        </div>
                        <div className="flex flex-col w-1/2 justify-between">
                            <div className="flex flex-col gap-[12px]">
                                <p className="font-chivo font-normal text-xs leading-[1.3] uppercase text-[#2490BB] opacity-80">getting started</p>
                                <p className="font-normal text-[27px] leading-[1.2] text-[#E9F4F9]">How to transition from a traditional to a digital bank</p>
                                <div className="flex gap-[14px] font-normal leading-[1.3] text-[14px] text-[#64A8C4]">
                                    <p>David Grohl</p>
                                    <p>31/05/26</p>
                                </div>
                            </div>
                            <Frame36 text={["READ", "MORE"]} />
                        </div>
                    </div>
                    <div className="flex gap-[30px] min-h-[320px]">
                        <div className="flex flex-col justify-between px-[25px] py-[30px] rounded-[18px] bg-[#01141B]">
                            <div className="flex flex-col gap-[11px]">
                                <p className="font-normal text-xs leading-[1.3] uppercase text-[#2490BB] opcatiy-80">getting started</p>
                                <p className="font-normaal text-[27px] leading-[1.2] text-[#E9F4F9]">How to transition from a traditional to a digital bank</p>
                                <div className="flex gap-[14px] font-normal leading-[1.3] text-[14px] text-[#64A8C4]">
                                    <p>David Grohl</p>
                                    <p>31/05/26</p>
                                </div>
                            </div>
                            <Frame36 text={["READ", "MORE"]} />
                        </div>
                        <div className="flex flex-col justify-between  px-[25px] py-[30px] rounded-[18px] bg-[#01141B]">
                            <div className="flex flex-col gap-[11px]">
                                <p className="font-normal text-xs leading-[1.3] uppercase text-[#2490BB] opcatiy-80">getting started</p>
                                <p className="font-normaal text-[27px] leading-[1.2] text-[#E9F4F9]">How to transition from a traditional to a digital bank</p>
                                <div className="flex gap-[14px] font-normal leading-[1.3] text-[14px] text-[#64A8C4]">
                                    <p>David Grohl</p>
                                    <p>31/05/26</p>
                                </div>
                            </div>

                            <Frame36 text={["READ", "MORE"]} />
                        </div>
                    </div>
                    <div className="flex justify-end -translate-y-[20px]">
                        <Arrow />
                    </div>
                </div>

            </div>

        </div>
    )
}