import logo1 from "../../assets/trusted1.svg";
import logo2 from "../../assets/trusted2.svg";
import logo3 from "../../assets/trusted3.svg";
import logo4 from "../../assets/trusted4.svg";
import logo5 from "../../assets/trusted5.svg";

export default function Frame75() {
    return (
        <div className="flex flex-col gap-4">
            <p className="font-medium text-current/70 text-base leading-[1.3]  ">Trusted By :</p>
            <ul className="flex gap-[20px]  font-roborto  font-bold text-[#586E84] text-[14px] leading-[1.1] ">
                <li className="flex gap-1 items-center "><img src={logo1} /> <span>SHELLS</span></li>
                <li className="flex gap-1 items-center "><img src={logo2} /> <span>SmartFinder</span></li>
                <li className="flex gap-1 items-center "><img src={logo3} /> <span>Zoomerr</span></li>
                <li className="flex gap-1 items-center "><img src={logo4} /> <span>Artvenue</span></li>
                <li className="flex gap-1 items-center "><img src={logo5} /> <span>WATESMARATHON</span></li>
            </ul>
        </div>
    )
}

