import Frame1 from "../Frame1"
import Frame2 from "../Frame2"
export default function Frame5() {
    return (
        <div className="flex flex-col gap-[52px]">
            <div className="flex flex-col gap-[16px]">
                <p className="font-medium text-[67px] leading-[1.2] tracking-[-0.01em]">The new foundation<br /> of modern banking</p>
                <p className="font-normal text-base text-current/80 leading[1.3]">We drive innovation and growth, provide seamless<br /> customer experience and operational excellence</p>
            </div>
            <div className="flex gap-5">
                <Frame1 text={["request", "demo"]} />
                <Frame2 text={["contact", "us"]} />
            </div>
        </div>
    )
}