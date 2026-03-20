"use client"

import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import { useState } from "react";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";


const EducationForm = ({ sideMenuItems }) => {
    const updateApplication = useApplicationStore(state => state.updateApplication);
    const saved = !useApplicationStore(state => state.unsaved);
    const saveApplication = useApplicationStore(state => state.saveApplication)
    const education = useApplicationStore(state => state.education);
    
    const handleChange = (id, value) => {
        updateApplication(id, value, "education");
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveApplication();
    }
    
    return <div className="fullbleed">
        <form className="content-grid">
            <InputField type={"text"} id={"educationName"} title={"Nuværende uddannelse"} placeholder="Navnet på nuværende uddannelse" size={"xl"} value={education.educationName} onChange={handleChange}/>
            <InputField type={"textarea"} id={"educationOther"} title={"Andre relevante uddannelsesinformationer"} placeholder="Andre relevante uddannelsesinformationer" size={"m"} otherCSS={"row-span-3 h-full"} value={education.educationOther} onChange={handleChange}/>
            <InputField type={"text"} id={"educationInstitutionName"} title={"Uddannelsesinstitution"} placeholder="Uddannelsesinstitutionens navn" size={"l"} value={education.educationInstitutionName} onChange={handleChange}/>
            <InputField type={"text"} id={"educationLevel"} title={"Niveau"} placeholder="Niveau" size={"xs"} value={education.educationLevel} onChange={handleChange}/>
            <InputField type={"date"} id={"educationStart"} title={"Start dato"} size={"s"} value={education.educationStart} onChange={handleChange}/>
            <InputField type={"date"} id={"educationEnd"} title={"Slut dato"} size={"s"} value={education.educationEnd} onChange={handleChange}/>
            <InputField type={"number"} id={"semester"} title={"Semester"} placeholder="Semester" size={"xs"} value={education.semester} onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default EducationForm;