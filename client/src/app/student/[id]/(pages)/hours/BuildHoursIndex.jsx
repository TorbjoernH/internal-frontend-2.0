export function buildHoursIndex(workHours) {
    const index = {};
    console.log(workHours);
    workHours.forEach(entry => {
        const day = new Date(entry.date);

        if (Number.isNaN(day.getTime())) {
            console.log("Error in getting date");
            return;
        }

        const year = day.getFullYear();
        const month = day.getMonth();

        if(!index[year]) {
            index[year] = new Set();
        }

        index[year].add(month);
        
    });


    Object.keys(index).forEach(year => {
        index[year] = Array.from(index[year]).sort();
    });
    return index;
}