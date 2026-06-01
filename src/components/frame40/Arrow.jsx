import arrow from "../../assets/arrow.svg"

export default function Arrow() {
    return (<div className="group relative flex w-max gap-1 pb-1 text-[#00B4FD] cursor-pointer">
        <p className="font-chivo text-normal text-[14px] leading-[1.3] uppercase">
          read all insights
        </p>

        <img src={arrow} width="13px" height="12px" alt="arrow" />

        {/* The animated bottom border */}
        <span className="absolute bottom-0 left-0 h-[2px] w-10 bg-[#00B4FD] transition-all duration-300 group-hover:w-full" />
    </div>)
}