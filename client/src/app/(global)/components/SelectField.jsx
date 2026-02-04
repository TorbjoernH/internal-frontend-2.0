const SelectField = ({id, title, size, options}) => {
    let boxSize = "";
    switch (size) {
        case "xs":
            boxSize = "md:col-span-1";
            break;
        case "s":
            boxSize = "md:col-span-2";
            break;
        case "m":
            boxSize = "md:col-span-3";
            break;
        case "l":
            boxSize = "md:col-span-4";
            break;
        default:
            boxSize = "md:col-span-2";
            break;
    }
    return (
        <div className={`flex flex-col ${boxSize} h-auto`}>
            <label htmlFor={id}>{title}</label>
            <select 
                className="border-solid border-2 min-h-[2.5rem] bg-offwhite-primary" 
                id={id}
            >
                {options.map((option) => (
                    <option key={option}>{option}</option>
                ))}        
            </select>
        </div>
    )
}

export default SelectField;