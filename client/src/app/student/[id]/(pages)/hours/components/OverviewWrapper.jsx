"use client"

import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import MonthHeader from "./MonthHeader";

const OverviewWrapper = ({ id }) => {
    const hoursIndex = useHoursStore(state => state.hoursIndex);

    return (
        <div className="p-1.5rem">
            {Object.keys(hoursIndex[id]).map(y => (
                <div> 
                    <h3 key={y}>{y}</h3>
                    {Object.keys(hoursIndex[id][y]).map(m => 
                        <div key={y + m} className="p-0.5rem"> 
                            <MonthHeader id={id} year={y} month={m} status={hoursIndex[id][y][m].status} statusDropdownEnabled={false}/>
                        </div>
                    )}
                </div>   
                  ))}
        </div>
    )
}

export default OverviewWrapper;