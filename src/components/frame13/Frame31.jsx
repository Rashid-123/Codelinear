import Frame2 from "../Frame2"

export default function Frame31() {
    return (
        <div className="flex flex-col gap-[48px] mt-[48px]">
            <p className="text-normal text-4xl leading-[1.2]">All of our solutions are <br />tailor-made to your needs</p>
            {/* <button className="self-start flex gap-2 rounded-xl px-[60px] py-[15px] border border-[#E9F4F9] font-chivo font-normal leading-[1.3] uppercase text-base transition-all duration-300 hover:text-[#003ACE] hover:bg-none hover:bg-white "><span>request</span> < span>demo</span></button>  */}
            <div className="self-start">
                <Frame2 text={["request", "demo"]} />
            </div>

        </div>
    )
}