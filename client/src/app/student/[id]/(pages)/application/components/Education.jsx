import InputField from "@/app/(global)/components/InputField";

const EducationLevels = [
    {label: "Bachelor", value: 0},
    {label: "Kandidat", value: 1},
    {label: "Prof. Bachelor", value: 2},
    {label: "Top Op", value: 3},
    {label: "Gymnasium", value: 4},
    {label: "MBA", value: 5},
    {label: "Andet", value: 6},
]

export const Education = ({index, data, onChange, onRemove}) => {
    return <div className="content-grid border-2 border-dashed h-min">
        <InputField type={"text"} id={`nameOfEducation`} title={"Navn på uddannelse"} 
            placeholder="Navnet på uddannelse" size={"xl"} value={data.nameOfEducation} onChange={(field, value) => onChange(index, field, value)}/>
        <InputField type={"checkbox"} id={`currentEducation`} value={data.currentEducation} onChange={(field, value) => onChange(index, field, value)}/>
        <InputField type={"textarea"} id={`otherInformation`} title={"Andre relevante uddannelsesinformationer"} 
            placeholder="Andre relevante uddannelsesinformationer" size={"m"} otherCSS={"row-span-3 h-full"} value={data.otherInformation} onChange={(field, value) => onChange(index, field, value)}/>
        <InputField type={"text"} id={`institution`} title={"Uddannelsesinstitution"} 
            placeholder="Uddannelsesinstitutionens navn" size={"l"} value={data.institution} onChange={(field, value) => onChange(index, field, value)}/>
        <InputField type={"select"} id={`level`} title={"Niveau"} options={EducationLevels} 
            placeholder="Niveau" size={"xs"} value={data.level} onChange={(field, value) => onChange(index, field, field === "level" ? Number(value) : value)}/>
        <InputField type={"date"} id={`startDate`} title={"Start dato"} size={"s"} value={data.startDate} onChange={(field, value) => onChange(index, field, value)}/>
        <InputField type={"date"} id={`endDate`} title={"Slut dato"} size={"s"} value={data.endDate} onChange={(field, value) => onChange(index, field, value)}/>
        <InputField type={"number"} id={`semester`} title={"Semester"} placeholder="Semester" size={"xs"} value={data.semester} onChange={(field, value) => onChange(index, field, value)}/>

        <button className="col-start-8 border-2 hover:bg-textlightblack" onClick={() => {
                const confirmDelete = window.confirm("Er du sikker");
                if (confirmDelete) onRemove(index)
            }}>Fjern Uddannelse</button>
    </div>
}