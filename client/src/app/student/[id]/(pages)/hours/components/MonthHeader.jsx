import { useState } from "react";

const MonthHeader = ({ month, status}) => {

    const monthStatuses = ["Beregnet", "Udbetalt", "Igangværende"];

    const [monthStatus, setMonthStatus] = useState(status || "Igangværende") 

    let statusColor = "";
    switch (monthStatus) {
        case "Beregnet":
            statusColor = "bg-yellow";
            break;
        case "Udbetalt":
            statusColor = "bg-textlightblack";
            break;
        case "Igangværende":
            statusColor = "bg-green-trailblaze"
            break;

    }

    function handleChange(e) {
        setMonthStatus(e.target.value)
    }

    return (
        <div className={`flex justify-around ${statusColor} h-3rem items-center rounded-xl`}>
                <h4> {month} </h4>
                <h4> TAL </h4>
                <select onChange={handleChange} value={monthStatus}>
                    {monthStatuses.map(s => (
                        <option key={s}>{s}</option>
                    ))}
                </select>
            </div>
    )
}

export default MonthHeader;