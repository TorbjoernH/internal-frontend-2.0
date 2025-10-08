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
        default:
            boxSize = "md:col-span-2";
            break;
    }
    return (

        <div className={`flex flex-col ${boxSize} row-start-${row}`}>
            <label htmlFor={id}>{title}</label>
            <input 
                className="border-solid border-2 h-2.5rem"
                type={type} 
                placeholder={placeholder} 
                id={id}
            />
        </div>
    )
}

export default InputField;