import phone1 from "../../assets/frame79/frame85/phone1.svg";
import phone2 from "../../assets/frame79/frame85/phone2.svg";
import phone3 from "../../assets/frame79/frame85/phone3.svg";
import icon from "../../assets/frame79/frame85/icon.svg";

const data = [
    {
        image: phone1,
        title: "Fully compliant with regulatory requirement",
        description: "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank’s operational-risk protocols and procedures.",
        list: ["Pre-integrated Security System", "Fully Compliant With Regulatory Requirement", "Digitally Connected Core"]
    },
    {
        image: phone2,
        title: "No legacy IT systems",
        description: "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
        list: ["Adaptive & Intelligent API monetization", "Ambient User Experience", "Cloud-native With lower TCO"]
    },
    {
        image: phone3,
        title: "No traditional branches",
        description: "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.’",
        list: ["Branchless & Paperless Banking", "Digital Transformation Capability", "Optimized, Adoptable and Scalable"]
    }
]
export default function Frame85() {
    return (
        <div className="flex flex-col max-w-[650px] gap-[110px]">
            {data.map((item, index) => {
                return (
                    <div className= {`flex items-center gap-[80px] ${index === 1 ? "flex-row-reverse" : ""}`}>
                        <img src={item.image} className="max-h-[540px]" />
                        <div className="flex flex-col gap-[42px]">
                            <div className="flex flex-col gap-6 max-w-[280px]">
                                <p className="font-medium text-base leading-[1.3] text-[#000D12]">{item.title}</p>
                                <p className="font-normal text-base leading-[1.3] text-[#000D12] opacity-70">{item.description}</p>
                            </div>
                            <ul className="flex flex-col gap-3 max-w-[270px]">

                                {
                                    item.list.map((list_item) => {
                                        return (
                                            <li className="flex gap-[5px]">  
                                                <img src={icon} className=""/>
                                                <p className="font-medium mt-[2px] text-base text-[#000D12] opacity-70">{list_item}</p>                                  
                                            </li>
                                        )
                                    })
                                }

                            </ul>
                        </div>

                    </div>
                )
            })}

        </div>
    )
}