import InputField from "@/app/(global)/components/InputField";

const WorkExperience = () => {
    return <form className="content-grid border-2 border-dashed h-min">
        <InputField type={"text"} id={"experience-title"} title={"Titel i erfaring"} placeholder="Titel" size={"l"}/>
        <InputField type={"textarea"} id={"experience-description"} title={"Beskrivelse af arbejdsopgaver"} placeholder="Beskrivelse af arbejdsopgaver" size={"l"} otherCSS="row-span-3 h-full"/>
        <InputField type={"text"} id={"experience-company"} title={"Virksomhedens navn"} placeholder="Virksomhedens navn" size={"l"}/>
        <InputField type={"date"} id={"experience-start"} title={"Start dato"} size={"s"}/>
        <InputField type={"date"} id={"experience-end"} title={"Slut dato"} size={"s"}/>
        
        <button className="col-start-8 border-2 hover:bg-textlightblack" onClick={removeExperience}>Fjern Erfaring</button>
    </form>
}

function removeExperience () {

}

export default WorkExperience;