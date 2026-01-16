// Builds object that contains all the years and months the student has worked
export function buildHoursIndex(workHours) {
    const index = {};
    const periodEndDay = 17;

    workHours.forEach(entry => {
        const date = new Date(entry.date);

        if (Number.isNaN(date.getTime())) {
            console.warn("Invalid date:", entry.date);
            return;
        }

        const year = date.getFullYear();
        const month = date.getMonth();
        const day = date.getDate();       

        let targetYear = year;
        let targetMonth = month;

        if (day > periodEndDay) {
            targetMonth = (month + 1) % 12;
            if (month === 11) targetYear += 1;
        }

        if(!index[targetYear]) {
            index[targetYear] = {};
        }
        if(!index[targetYear][targetMonth]) {
            index[targetYear][targetMonth] = [];
        }


        index[targetYear][targetMonth].push({
                day,
                hours: entry.hours,
                minutes: entry.minutes,
                notes: entry.notes,
                date: entry.date,
            });
    });

    return index;
}