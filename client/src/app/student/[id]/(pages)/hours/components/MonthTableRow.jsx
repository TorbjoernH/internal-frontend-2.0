const MonthTableRow = ({ date, hours, minutes, notes }) => {
    return (
        <tr className="h-3rem">
            <td className="bg-offwhite-primary rounded-l-xl pl-2rem"> {date} </td>
            <td className="bg-offwhite-primary pl-2rem"> {hours} </td>
            <td className="bg-offwhite-primary pl-2rem"> {minutes} </td>
            <td className="bg-offwhite-primary rounded-r-xl pl-2rem"> {notes} </td>
        </tr>
    )
}

export default MonthTableRow;