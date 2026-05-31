import icon from "../../assets/frame80/icon.svg"

const list_1 = [
    "Customer-On Boarding",
    "Managing deposits and withdrawals",
    "Transaction management",
    "Transaction management",
    "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)"
]

const list_2 = [
    "CRM Activities",
    "Configuring New Banking Products",
    "Configuring New Banking Products",
    "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on."
]

export default function Frame105() {
    return (
        <div className="flex flex-col gap-[34px] ">
            <p className="text-normal text-[27px] leading-[1.3]">Run a more efficient, flexible,and digitally connected corebanking system</p>
            <div className="flex flex-col gap-[14px]">
                <p className="text-semibold">What you will get :</p>
                <div className="flex gap-[30px]">
                    <ul className="flex flex-col gap-1">
                        {list_1.map((item) => {
                            return (
                                <li >
                                    <div className="flex items-start gap-[6px]">
                                        <img src={icon} />
                                        <p className="text-normal text-base translate-y-[5px] leading-[1.3] opacity-80">{item}</p>
                                    </div>

                                </li>
                            )
                        })}
                    </ul>
                    <ul className="flex flex-col gap-1">
                        {list_2.map((item) => {
                            return (
                                <li >
                                    <div className="flex items-start gap-[6px]">
                                        <img src={icon} />
                                        <p className="text-normal text-base translate-y-[5px] leading-[1.3] opacity-80">{item}</p>
                                    </div>

                                </li>
                            )
                        })}
                    </ul>
                </div>

            </div>
        </div>
    )
}