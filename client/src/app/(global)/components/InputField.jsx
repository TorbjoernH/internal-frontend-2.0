"use client"

const InputField = ({type, id, title, placeholder = "", size, options = [], otherCSS = "", value, onChange, checked}) => {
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
            boxSize = "md:col-span-5";
            break;
        case "2xl":
            boxSize = "md:col-span-8";
            break;
        default:
            boxSize = "md:col-span-2";
            break;
    }

    const handleChange = (e) => {
        const inputValue = type === "checkbox" ? e.target.checked : e.target.value;
        onChange?.(id, inputValue);
    }

    return (
        <div className={`flex flex-col ${boxSize} ${otherCSS}`}>
            <label htmlFor={id} className="font-bold">{title}</label>
            { renderInput({type, id, placeholder, options, value, checked, onChange: handleChange} ) }
        </div>
    )
}


function renderInput({type, id, placeholder, options, value, onChange}) {
    switch (type) {
        case "textarea":
            return (
                <textarea
                    className={`input h-full`}
                    placeholder={placeholder} 
                    id={id}
                    value={value}
                    onChange={onChange}
                />
            )
        case "select":
            return (
                <select 
                    className={`input`} 
                    id={id} 
                    value={value ?? ""} 
                    onChange={onChange}
                >
                    <option value="">Vælg...</option>

                    {options.map((option) => {
                        if (typeof option === "object") {
                            return (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            );
                        }

                        return (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        );
                    })}        
                </select>
            );
        case "checkbox":
            return (
                <input
                id={id}
                className="input w-5 h-5 mt-2"
                type="checkbox"
                checked={value}
                onChange={onChange}
                />
            )
        default:
            return (
                <input 
                className="input"
                type={type} 
                placeholder={placeholder} 
                id={id}
                value={value}
                onChange={onChange}
                />
            )
    }
}

export default InputField;