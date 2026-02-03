export function BuildMonthIndex (months) {

    const index = {};

    months.forEach(month => {
        if(!index[month.year]) {
            index[month.year] = {};
        }
        if(!index[month.year][month.month]) {
            index[month.year][month.month] = month.status;
        }
    });

    console.log(index);

    return index;
}