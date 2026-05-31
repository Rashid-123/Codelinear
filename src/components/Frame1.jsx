export default function Frame1({text}) {
    return (
        <button className="flex gap-2 font-chivo uppercase text-[15px] bg-gradient-to-r from-[#00B4FD] to-[#003ACE] rounded-[12px] py-[15px] px-[51px] transition-all duration-500 hover:text-[#003ACE] hover:bg-none hover:bg-white border border-transparent ">
            <span>{text[0]}</span> <span>{text[1]}</span>
        </button>
    )
}