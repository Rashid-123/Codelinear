export default function Frame36({text}) {
    return (
        <button className="flex justify-center gap-2 w-full font-chivo uppercase text-[12px] text-[#E9F4F9]/50 leading-[1.3]  border border-[#E9F4F9]/50 rounded-[10px] py-[10px] transition-all duration-300 hover:text-[#003ACE] hover:bg-none hover:bg-white  hover:border-transparent">
            <span>{text[0]}</span>
            <span>{text[1]}</span>
        </button>
    )
}