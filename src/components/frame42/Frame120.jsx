import arrow from "../../assets/frame42/arrow.svg"

const data = [{
    city: "London",
    address: "Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge,TN14 6EP, England, United Kingdom.",
    facility: "Solution",
    list: ["Core Banking CB7", "Digital Banking N7", "Open Banking", "Loan Origination System", "Loan Management System", "Digital Transformation"]
},
{
    city: "Dubai",
    address: "Linktia Infosystems Ltd – CB7,Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates",
    facility: "N7 Banking",
    list: ["Abour Us", "solutions", "contact", "company", "careers", "insights", "core team", "brand center"]
},
{
    city: "London",
    address: "Linktia Infosystems Ltd – CB7,Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India",
    facility: "Our Socials",
    list: ["linkedin", "x"]
}
]

export default function Frame120() {
    return (
        <div className="flex gap-[40px]">
            {data.map((item) => {
                return (
                    <div className="flex flex-col w-1/3">
                        <div className="flex flex-col gap-4 h-[230px]">
                            <p className="font-medium text-base leading-[1.3]">{item.city}</p>
                            <p className="font-normal text-base opacity-70 leading-[1.3]">{item.address}</p>
                        </div>
                        <div className="flex flex-col gap-4 ">
                            <p className="text-medium text-base leading-[1.3]">{item.facility}</p>
                            <ul className="flex flex-col gap-[10px]">
                                {item.list.map((list_item) => {
                                    return (
                                        <li className="flex justify-between max-w-[160px]">
                                            <p className="text-normal text-base opacity-70 leading-[1.3]">{list_item}</p>
                                            <img src={arrow} width="13px" />
                                        </li>
                                    )
                                })}

                            </ul>
                        </div>

                    </div>
                )
            })}

        </div>
    )
}