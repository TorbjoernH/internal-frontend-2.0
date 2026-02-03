"use client"

import { useState } from "react";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import { MonthNames } from "../monthNames";

function calculateHours (workDays) {
    let hoursWorked = 0;
    let minutesWorked = 0;

    
    workDays.forEach(d => {
        hoursWorked += d.hours;
        minutesWorked += d.minutes;
    });

    if (minutesWorked >= 60) {
        hoursWorked += (minutesWorked % 60 === 0 ? (minutesWorked / 60) : (minutesWorked - (minutesWorked % 60)));
    }


    let output = hoursWorked +  " Timer " + ((minutesWorked % 60 === 0) ? 0 : minutesWorked)  + " Minutter";
    
    return output;
}

const MonthHeader = ({id, month, year, status, statusDropdownEnabled = true}) => {
    const store = useHoursStore();
    const index = useHoursStore(state => state.hoursIndex);
    const workDays = index[id][year][month].hours;
    const hoursWorked = calculateHours(workDays);

    const monthStatuses = ["Beregnet", "Udbetalt", "Igangværende"];

    //const [monthStatus, setMonthStatus] = useState(status || "Igangværende")
    const monthStatus = index[id][year][month].status;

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
        store.setMonthStatus(id, year, month, e.target.value);
        // setMonthStatus(e.target.value)
        // store.setUnsaved(true);
    }

    return (
        <div className={`flex justify-around ${statusColor} h-3rem items-center rounded-xl`}>
                <h4> {MonthNames[month]} </h4>
                <h4> {hoursWorked} </h4>
                {statusDropdownEnabled ? 
                <select onChange={handleChange} value={monthStatus}>
                    {monthStatuses.map(s => (
                        <option key={s}>{s}</option>
                    ))}
                </select>
                :
                    <h4>{status}</h4>
                }
            </div>
    )
}

export default MonthHeader;