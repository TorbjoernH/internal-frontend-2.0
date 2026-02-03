"use client"

import MonthTable from "./MonthTable";
import MonthHeader from "./MonthHeader";
import HourMenu from "../HoursMenu";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";

const YearTable = ({id, year}) => {
    const index = useHoursStore(state => state.hoursIndex);
    const months = index[id][Number(year)];
    return (
        <>
            <div className="p-1.5rem">
            {
            
                Object.entries(months).map(([month]) => (
                    <div className="pt-1.5rem" key={month}>
                        <MonthHeader id={id} year={year} month={month} status={months[month].status} statusDropdownEnabled={false}/>
                    </div>
                    ))
            }
            </div>
            <HourMenu selectedYear={year} id={id}/>
        </>
    );
}

export default YearTable;