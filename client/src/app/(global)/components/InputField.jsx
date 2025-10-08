const InputField = ({type, id, title, placeholder, size, row}) => {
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

        <div className={`flex flex-col ${boxSize} row-start-${row}`}>
            <label htmlFor={id} className="font-bold">{title}</label>
            {
                type === "textarea" ? 
                <textarea
                    className="border-solid border-2 h-2.5rem p-0.5rem "
                    placeholder={placeholder} 
                    id={id}
                />
                : <input 
                    className="border-solid border-2 h-2.5rem bg-offwhite-primary rounded-sm"
                    type={type} 
                    placeholder={placeholder} 
                    id={id}
                /> 
            }
        </div>
    )
}

export default InputField;