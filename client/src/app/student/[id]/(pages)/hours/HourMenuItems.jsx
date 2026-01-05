// Creates the sidemenu items, will only display months for the selected year
export default function getHourMenuItems(hours, id, selectedYear) {
    const monthNames = ["Januar", "Februar", "Marts", "April", "Maj", "Juni", "Juli", "August", "September", "Oktober", "November", "December"];
    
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
                index[year].forEach(month => {
                    menuItems.push({
                        name: `${year}-${month}`, 
                        title: `- ${monthNames[month]}`, 
                        path: `/student/${id}/hours/${year}/${monthNames[month]}`
                    });
                });
            }
        });
    return menuItems;
}