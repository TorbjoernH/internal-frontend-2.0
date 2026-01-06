// Builds object that contains all the years and months the student has worked
export function buildHoursIndex(workHours) {
    const index = {};
    workHours.forEach(entry => {
        const date = new Date(entry.date);

        if (Number.isNaN(date.getTime())) {
            console.log("Error while getting date");
            return;
        }

        const year = date.getFullYear();
        const month = date.getMonth();
        const day = date.getDate();

        if(!index[year]) {
            index[year] = {};
        }
        if(!index[year][month]) {
            index[year][month] = [];
            console.log("WHy")
        }

        
        index[year][month].push({
            day,
            hours: entry.hours,
            minutes: entry.minutes,
            notes: entry.notes,
            date: entry.date,
        });
    });

    console.log(index);
    // Object.keys(index).forEach(year => {
    //     index[year] = Array.from(index[year]).sort();
    // });
    return index;
}