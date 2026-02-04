"use client"

import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import MonthHeader from "./MonthHeader";

const OverviewWrapper = ({ id }) => {
    const hoursIndex = useHoursStore(state => state.hoursIndex);

    if (!hoursIndex[id]) {
        return <div>Loader, hvis du ser dette, er noget gået VIRKELIG galt. Ring 112</div>;
    }

    return (
        <div className="p-1.5rem">
            {Object.keys(hoursIndex[id]).map(y => (
                <div key={y}> 
                    <h3 key={y}>{y}</h3>
                    {Object.keys(hoursIndex[id][y]).map(m => 
                        <div key={y + m} className="p-0.5rem"> 
                            {<MonthHeader id={id} year={y} month={m} status={hoursIndex[id][y][m].status} statusDropdownEnabled={false}/>}
                        </div>
                    )}
                </div>   
                  ))}
        </div>
    )
}

export default OverviewWrapper;