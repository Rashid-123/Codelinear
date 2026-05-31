export default function Frame2({text}) {
    return (
        <button className="flex gap-2 font-chivo uppercase text-[15px] border border-white rounded-[12px] py-[15px] px-[51px] transition-all duration-300 hover:text-[#003ACE] hover:bg-none hover:bg-white border border-transparent ">
            <span>{text[0]}</span>
            <span>{text[1]}</span>
        </button>
    )
}