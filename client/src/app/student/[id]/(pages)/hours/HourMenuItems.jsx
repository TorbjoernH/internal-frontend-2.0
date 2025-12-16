import { SampleStudents } from "@/app/(global)/store/SampleStudents";


export default function getHourMenuItems(id, selectedYear) {
    const monthNames = ["Januar", "Februar", "Marts", "April", "Maj", "Juni", "Juli", "August", "September", "Oktober", "November", "December"];
    const student = SampleStudents.find((s) => s.id === Number(id))
    if (!student) {
        console.log("Student not found: ", id);
        return [];
    }
    const hours = student.workHours;
    
    const dates = hours.map(obj => new Date(Date.parse(obj.date)));
    

    const years = Array.from( new Set( dates.map(d => d.getFullYear())))

    let menuItems = [];

    years.forEach(year => {
        const yearDates = dates.filter(date => date.getFullYear() === year);
        const months = Array.from(new Set(yearDates.map(date => date.getMonth())));
        menuItems.push({name: year, title: year, path: `/student/${id}/hours/${year}`});
        if (selectedYear == year) {
            months.forEach(month => {
                menuItems.push({
                    name: `${year}-${monthNames[month]}`, 
                    title: monthNames[month], 
                    path: `/student/${id}/hours/${year}/${monthNames[month]}`})
            })
        }
    })

    return menuItems;
}