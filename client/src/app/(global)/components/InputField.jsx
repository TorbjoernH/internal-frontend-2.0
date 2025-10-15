const InputField = ({type, id, title, placeholder = "", size, options = []}) => {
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
        case "xl":
            boxSize = "md:col-span-8";
            break;
        default:
            boxSize = "md:col-span-2";
            break;
    }
    return (
        
        <div className={`flex flex-col ${boxSize}`}>
            <label htmlFor={id} className="font-bold">{title}</label>
            { renderInput(type, id, placeholder, options) }
        </div>
    )
}


function renderInput(type, id, placeholder, options) {
    switch (type) {
        case "textarea":
            return (
                <textarea
                className="border-solid border-2 h-2.5rem p-0.5rem rounded-sm"
                placeholder={placeholder} 
                id={id}
                />
            )
        case "select":
            return (
                <select 
                    className="border-solid border-2 min-h-[2.5rem] bg-offwhite-primary" 
                    id={id}
                    >
                    {options.map((option) => (
                        <option key={option}>{option}</option>
                ))}        
                </select>
            )
        default:
            return (
                <input 
                className="border-solid border-2 h-2.5rem bg-offwhite-primary rounded-sm"
                type={type} 
                placeholder={placeholder} 
                id={id}
                />
            )
    }
}

export default InputField;