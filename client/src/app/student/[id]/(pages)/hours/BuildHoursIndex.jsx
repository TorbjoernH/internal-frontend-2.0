// Builds object that contains all the years and months the student has worked
export function buildHoursIndex(workHours, monthIndex) {
    const index = {};
    const periodEndDay = 17;
    const currentDate = new Date();

    console.log(workHours)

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
        
        const savedStatus = monthIndex?.[targetYear]?.[targetMonth];
        const isCurrent = isActivePeriod(targetYear, targetMonth);
        
        let monthStatus = "";

        if (savedStatus) {
            if (savedStatus === "Igangværende") {
                monthStatus = isCurrent ? savedStatus : "Beregnet";
            } else {
                monthStatus = savedStatus
            }
        } else {
            monthStatus = isCurrent ? "Igangværende" : "Beregnet";
        }


        if(!index[targetYear]) {
            index[targetYear] = {};
        }
        if(!index[targetYear][targetMonth]) {
            index[targetYear][targetMonth] = {status: monthStatus, hours: []};
        }


        index[targetYear][targetMonth].hours.push({
                day,
                hours: entry.hours,
                minutes: entry.minutes,
                notes: entry.notes,
                date: entry.date,
            });
    });

    return index;
}

function isActivePeriod(year, month) {
    const periodEndDay = 17;
    const today = new Date();
    let activeMonth = today.getMonth();
    let activeYear = today.getFullYear();

    if(today.getDate() > periodEndDay) {
        activeMonth = (activeMonth + 1) % 12;
        if (today.getMonth() === 11) activeYear += 1;
    }

    return activeYear === year && activeMonth === month;
}


