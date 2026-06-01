import star from "../../assets/frame41/star.svg";
import icon from "../../assets/frame41/icon.svg";
import Frame36 from "../../components/Frame36";
import LeftArrow from "../../assets/frame40/leftarrow.svg"
import RightArrow from "../../assets/frame40/rightarrow.svg"

export default function Frame41() {
    const scale = 0.85;
    const verticalOffset = `${((1 - scale) / 2) * 100}%`;


    return (
        <div className="flex flex-col items-center max-w-[1440px] h-[820px] mx-auto px-6 md:px-12  pt-[45px]">
            <p className="font-normal text-[53px] leading-[1.2] trailing-[0.01rem] text-center">Our Case Studies</p>
            <div className="mt-12">

                <div className="relative">
                       {/* left side card */}
                    <div className="absolute mt-7 opacity-50 -translate-x-1/6 flex p-[24px] bg-[#01141B] rounded-[18px] max-w-[1020px] -z-10" style={{ transform: "scale(0.85)", transformOrigin: "top center" }}>
                        <div className="grid grid-cols-2 gap-x-[90px] gap-y-[25px] rounded-[12px] bg-[#07193C] p-[40px]">
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                        </div>
                        <div className="flex flex-col justify-between ml-16 max-w-[480px]">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-col gap-[11px]">
                                    <p className="font-chivo font-normal text-xs text-[#2490BB]/80 leading-[1.3] uppercase mt-8">getting started</p>
                                    <p className="font-normal text-[43px] leading-[1.2] text-[#E9F4F9] max-w-[420px]">How we help brand reach out to more people</p>
                                </div>
                                <div className="flex gap-[8px] mt-6">
                                    <img src={icon} />
                                    <p className="font-bold text-[22px] leading-[1.1] text-[#586E84]">Zoomerr</p>
                                </div>
                            </div>
                            <div className="mb-4 max-w-[430px]">
                                <Frame36 text={["Read", "More"]} />
                            </div>
                        </div>
                    </div>
                     {/* right side card */}
                    <div className="absolute mt-7 opacity-50 translate-x-1/6 flex p-[24px] bg-[#01141B] rounded-[18px] max-w-[1020px] -z-10" style={{ transform: "scale(0.85)", transformOrigin: "top center" }} >
                        <div className="grid grid-cols-2 gap-x-[90px] gap-y-[25px] rounded-[12px] bg-[#07193C] p-[40px]">
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                        </div>
                        <div className="flex flex-col justify-between ml-16 max-w-[480px]">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-col gap-[11px]">
                                    <p className="font-chivo font-normal text-xs text-[#2490BB]/80 leading-[1.3] uppercase mt-8">getting started</p>
                                    <p className="font-normal text-[43px] leading-[1.2] text-[#E9F4F9] max-w-[420px]">How we help brand reach out to more people</p>
                                </div>
                                <div className="flex gap-[8px] mt-6">
                                    <img src={icon} />
                                    <p className="font-bold text-[22px] leading-[1.1] text-[#586E84]">Zoomerr</p>
                                </div>
                            </div>
                            <div className="mb-4 max-w-[430px]">
                                <Frame36 text={["Read", "More"]} />
                            </div>
                        </div>
                    </div>


                    <div className="flex p-[24px] bg-[#01141B] rounded-[18px] max-w-[1020px]">
                        <div className="grid grid-cols-2 gap-x-[90px] gap-y-[25px] rounded-[12px] bg-[#07193C] p-[40px]">
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                            <img src={star} height="140px" />
                        </div>
                        <div className="flex flex-col justify-between ml-16 max-w-[480px]">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-col gap-[11px]">
                                    <p className="font-chivo font-normal text-xs text-[#2490BB]/80 leading-[1.3] uppercase mt-8">getting started</p>
                                    <p className="font-normal text-[43px] leading-[1.2] text-[#E9F4F9] max-w-[420px]">How we help brand reach out to more people</p>
                                </div>
                                <div className="flex gap-[8px] mt-6">
                                    <img src={icon} />
                                    <p className="font-bold text-[22px] leading-[1.1] text-[#586E84]">Zoomerr</p>
                                </div>
                            </div>
                            <div className="mb-4 max-w-[430px]">
                                <Frame36 text={["Read", "More"]} />
                            </div>
                        </div>
                    </div>

                </div>

                <div className="flex justify-center gap-[31px] mt-6">
                    <div className="p-2 rounded-full border border-[#00B4FD]">
                        <img src={LeftArrow} />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full border border-[#0B4B63]"></div>
                        <div className="w-3 h-3 rounded-full border border-[#0B4B63]"></div>
                        <div className="w-3 h-3 rounded-full border border-[#0B4B63]"></div>
                    </div>
                    <div className="p-2 rounded-full border border-[#00B4FD]">
                        <img src={RightArrow} />
                    </div>
                </div>
            </div>


        </div>
    )
}