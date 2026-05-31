import CB7 from "../../assets/frame79/frame34/CB7.svg";
import N7 from "../../assets/frame79/frame34/N7.svg";
import hand from "../../assets/frame79/frame34/hand.gif";
import star from "../../assets/frame79/frame34/star.svg";

export default function Frame34() {
    return (
        <div>
            <style>{`
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-25%); }
    }
    .animate-marquee {
      animation: marquee 10s linear infinite;
    }
  `}
            </style>
            <div className="bg-white py-6 overflow-hidden">
                <div className="animate-marquee flex gap-6 items-center ">
                    <div className="flex gap-6 items-center shrink-0">
                        <img src={star} className="max-w-[50px]" />
                        <img src={N7} />
                        <img src={star} className="max-w-[50px]" />
                        <p className="font-semibold text-[48px] text-[#000D12] leading-[1.2]">say</p>
                        <img src={hand} className="h-[60px]" />
                        <p className="font-semibold text-[48px] text-[#000D12] leading-[1.2]">to the new way of banking</p>
                    </div>
                    <div className="flex gap-6 items-center shrink-0">
                        <img src={star} className="max-w-[50px]" />
                        <img src={CB7} />
                        <img src={star} className="max-w-[50px]" />
                        <p className="font-semibold text-[48px] text-[#000D12] leading-[1.2]">say</p>
                        <img src={hand} className="h-[60px]" />
                        <p className="font-semibold text-[48px] text-[#000D12] leading-[1.2]">to the new way of banking</p>
                    </div>
                </div>
            </div></div>
    )
}