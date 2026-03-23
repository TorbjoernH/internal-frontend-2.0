import InputField from "@/app/(global)/components/InputField";

export const Education = ({index, data, onChange, onRemove}) => {
    return <div className="content-grid border-2 border-dashed h-min">
        <InputField type={"text"} id={`nameOfEducation-${index}`} title={"Navn på uddannelse"} 
            placeholder="Navnet på uddannelse" size={"xl"} value={data.nameOfEducation} onChange={onChange}/>
        <InputField type={"checkbox"} id={`currentEducation-${index}`} value={data.currentEducation} onChange={onChange}/>
        <InputField type={"textarea"} id={`otherInformation-${index}`} title={"Andre relevante uddannelsesinformationer"} 
            placeholder="Andre relevante uddannelsesinformationer" size={"m"} otherCSS={"row-span-3 h-full"} value={data.otherInformation} onChange={onChange}/>
        <InputField type={"text"} id={`institution-${index}`} title={"Uddannelsesinstitution"} 
            placeholder="Uddannelsesinstitutionens navn" size={"l"} value={data.institution} onChange={onChange}/>
        <InputField type={"text"} id={`level-${index}`} title={"Niveau"} 
            placeholder="Niveau" size={"xs"} value={data.level} onChange={onChange}/>
        <InputField type={"date"} id={`startDate-${index}`} title={"Start dato"} size={"s"} value={data.startDate} onChange={onChange}/>
        <InputField type={"date"} id={`endDate-${index}`} title={"Slut dato"} size={"s"} value={data.endDate} onChange={onChange}/>
        <InputField type={"number"} id={`semester-${index}`} title={"Semester"} placeholder="Semester" size={"xs"} value={data.semester} onChange={onChange}/>

        <button className="col-start-8 border-2 hover:bg-textlightblack" onClick={() => {
                const confirmDelete = window.confirm("Er du sikker");
                if (confirmDelete) onRemove(index)
            }}>Fjern Uddannelse</button>
    </div>
}