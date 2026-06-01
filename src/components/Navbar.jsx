import { ChevronDown } from "lucide-react"
export default function Navbar() {
    return (
        <div className="fixed top-[30px] w-max left-1/2 -translate-x-1/2 p-[10px] rounded-[12px] flex gap-[160px] items-center bg-[#2F2F2FB2] backdrop-blur-[15px] z-2000">
            <div>
                <p className="text-[24px] font-medium leading-[1.2]" >N7</p>
            </div>
            <div className="flex gap-[80px]">
                <div className="flex gap-[20px] font-chivo font-light text-xs leading-[130%] uppercase">
                    <div className="flex items-center gap-1">  <button >SOLUTIONS</button > <ChevronDown className="w-5 h-5" /> </div>
                    <div className="flex items-center gap-1">  <button>RESOURCES </button> <ChevronDown className="w-5 h-5" /> </div>
                    <div className="flex items-center gap-1">  <button>ABOUT US</button>  </div>
                </div>
                <button className="py-[5px] px-[36px] rounded-md border font-normal text-xs font-chivo uppercase leading-[1.3] transition-all duration-300 hover:text-[#003ACE] hover:bg-none  hover:bg-white hover:border-transparent">
                    REQUEST DEMO
                </button>
            </div>
        </div>
    )


}