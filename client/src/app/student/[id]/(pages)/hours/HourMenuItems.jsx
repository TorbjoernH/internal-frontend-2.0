import { MonthNames } from "./monthNames";

// Creates the sidemenu items, will only display months for the selected year
export default function getHourMenuItems(hours, id, selectedYear) {

    const index = hours[id]
    if (!index) {
        console.log("Could not find hours for student: ", id);
        return [];
    }
    
    const hasSelectedYear = selectedYear !== undefined;

    let menuItems = [];

    Object.keys(index)
        .map(Number)
        .sort()
        .forEach(year => {
            menuItems.push({
                name: year, 
                title: year, 
                path: `/student/${id}/hours/${year}`
            });

            if(hasSelectedYear && Number(selectedYear) === year) {
                if(hasSelectedYear && Number(selectedYear) === year) {
                Object.keys(index[year])
                .map(Number)
                .sort()
                .forEach(month => {
                    menuItems.push({
                        name: `${year}/${month}`,
                        title: `- ${MonthNames[month]}`,
                        path: `/student/${id}/hours/${year}/${month}`
                    });
                });
            }
            }
        });
    return menuItems;
}