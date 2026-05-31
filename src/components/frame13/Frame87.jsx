import first from "../../assets/frame87/first.svg";
import second from "../../assets/frame87/second.svg";
import third from "../../assets/frame87/third.svg";
import fourth from "../../assets/frame87/fourth.svg";
import fifth from "../../assets/frame87/fifth.svg";
import Component3 from "../Component3";
const Data = [
    {
        icon: first,
        title: "Core Banking CB7",
        description: "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance."

    },
    {
        icon: second,
        title: "Digital Banking N7",
        description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients "
    },
    {
        icon: third,
        title: "Open Banking",
        description: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring."
    },
    {
        icon: fourth,
        title: "Loan Origination System",
        description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients"
    },
    {
        icon: fifth,
        title: "Loan Management System",
        description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients"
    }

]

export default function Frame87() {
    return (
        <div className="grid grid-cols-2 gap-[76px]">

            {Data.map((item) =>
                <div className="flex flex-col gap-[26px]">
                    <img  src={item.icon} width="42px" height="42px" />
                    <p className="text-normal text-[22px] leading-[1.2]">{item.title}</p>
                    <p className="text-normal text-base leading-[1.3] opacity-70">{item.description}</p>
                <Component3 />
                  
                </div>
            )}



        </div>
    )
}