import Component3 from "../Component3";
import Frame1 from "../Frame1";

export default function Frame93() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-[36px]">
                <div className="flex flex-col gap-4">
                    <p className="text-normal text-[54px] leading-[1.2] tracking-[-0.01em]">A complete cloud-based core banking.</p>
                    <p className="text-normal text-base leading-[1.3] opacity-80 ">Faster time to market with our cloud-based <br></br> core banking services</p>
                </div>
                <div className="self-start">
                <Frame1 text={["request", "demo"]} />
                </div>
            </div>
            <Component3 />
        </div>
    )
}