import InputField from "@/app/(global)/components/InputField";

const WorkExperience = ({ index, data, onChange, onRemove}) => {
    return <div className="content-grid border-2 border-dashed h-min">
        <InputField type={"text"} id={`title-${index}`} title={"Titel i erfaring"} placeholder="Titel" size={"l"} 
            value={data.experienceTitle} onChange={(id, value) => onChange(index, "experienceTitle", value)}/>
        <InputField type={"textarea"} id={`description-${index}`} title={"Beskrivelse af arbejdsopgaver"} placeholder="Beskrivelse af arbejdsopgaver" size={"l"} otherCSS="row-span-3 h-full" 
            value={data.description} onChange={(id, value) => onChange(index, "description", value)}/>
        <InputField type={"text"} id={`companyName-${index}`} title={"Virksomhedens navn"} placeholder="Virksomhedens navn" size={"l"} 
            value={data.experienceCompany} onChange={(id, value) => onChange(index, "experienceCompany", value)}/>
        <InputField type={"date"} id={`dateStart-${index}`} title={"Start dato"} size={"s"} 
            value={data.experienceStartDate} onChange={(id, value) => onChange(index, "experienceStartDate", value)}/>
        <InputField type={"date"} id={`dateEnd-${index}`} title={"Slut dato"} size={"s"} 
            value={data.experienceEndDate} onChange={(id, value) => onChange(index, "experienceEndDate", value)}/>
        
        <button className="col-start-8 border-2 hover:bg-textlightblack" onClick={() => {
                const confirmDelete = window.confirm("Er du sikker");
                if (confirmDelete) onRemove(index)
            }}>Fjern Erfaring</button>
    </div>
}


export default WorkExperience;