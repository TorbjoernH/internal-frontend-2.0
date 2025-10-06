const InputField = ({type, id, title, placeholder, size}) => {
    let boxSize = "";
    switch (size) {
        case "xs":
            boxSize = "col-span-1";
            break;
        case "s":
            boxSize = "col-span-2";
            break;
        case "m":
            boxSize = "col-span-3";
            break;
        case "l":
            boxSize = "col-span-4";
            break;
        default:
            boxSize = "col-span-2";
            break;
    }
    return (

        <div className={`flex flex-col ${boxSize} `}>
            <label htmlFor={id}>{title}</label>
            <input 
                type={type} 
                placeholder={placeholder} 
                id={id}
            />
        </div>
    )
}

export default InputField;