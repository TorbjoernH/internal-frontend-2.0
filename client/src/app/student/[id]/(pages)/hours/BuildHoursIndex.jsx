// Builds object that contains all the years and months the student has worked
export function buildHoursIndex(workHours) {
    const index = {};
    workHours.forEach(entry => {
        const day = new Date(entry.date);

        if (Number.isNaN(day.getTime())) {
            console.log("Error while getting date");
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