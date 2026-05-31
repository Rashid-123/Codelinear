import Component3 from "../Component3"
import Frame1 from "../Frame1"

export default function Frame88() {

    return (
        <div className="flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[36px]">
                <div className="flex flex-col gap-[16px]">
                    <p className="font-normal text-[53px] leading-[1.2] trailing-[0.01rem] text-[#000D12] opacity-95">Digital banking out-of-the-box</p>
                    <p className="font-normal text-base leading-[1.3] text-[#000D12] opacity-70">N7 helps your financial institution improve the client experience, automate and optimize procedures</p>
                </div>
                <div>
                    <Frame1 text={["request", "demo"]} />
                </div>
            </div>
            <Component3 />
        </div>
    )

}