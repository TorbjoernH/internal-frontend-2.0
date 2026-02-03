"use client"

import HourMenu from "../HoursMenu";
import MonthHeader from "./MonthHeader";
import MonthTableRow from "./MonthTableRow";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import { useState } from "react";


// Main content component for months
const MonthTable = ({id, month, year}) => {
    const index = useHoursStore(state => state.hoursIndex);
    console.log(typeof(year));
    console.log(index);
    const workDays = index[id][Number(year)][month].hours;
    const status = index[id][Number(year)][month].status;
    
    return (
        <>
        <div className="p-1rem">
            <MonthHeader id={id} month={month} year={year} status={status}/>
            <table className="w-full border-separate border-spacing-y-1rem table-fixed">
                <thead className="">
                    <tr className="h-3rem">
                        <th className="rounded-l-xl px-4rem bg-offwhite-primary">Dato</th>
                        <th className="bg-offwhite-primary">Timer</th>
                        <th className="bg-offwhite-primary" >Minutter</th>
                        <th className="bg-offwhite-primary rounded-r-xl px-4rem">Noter</th>
                    </tr>
                </thead>
                <tbody>
                    {workDays.map(day => (
                        <MonthTableRow key={day.date} date={day.date} hours={day.hours} minutes={day.minutes} notes={day.notes}/>
                    ))}
                </tbody>
            </table>
        </div>
        <HourMenu selectedYear={year} id={id}/>
        </>
    )
}
export default MonthTable;