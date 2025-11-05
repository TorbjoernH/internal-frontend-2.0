"use client"

import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import { useState } from "react";


const EducationForm = () => {
    const sideMenuItems = ApplicationMenuItems;
    
    const [formData, setFormData] = useState({
        educationName: "",
        educationOther: "",
        educationInstitutionName: "",
        educationLevel: "",
        educationStart: "",
        educationEnd: "",
        semester: ""
    });
    
    const [saved, setSaved] = useState(true);
    
    const handleChange = (id, value) => {
        setFormData((prev) => ({...prev, [id]: value}));
        if (saved) setSaved(false);
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        
        console.log("Gemt:", formData)
        
        setSaved(true);
    }
    
    return <div className="fullbleed">
        <form className="content-grid">
            <InputField type={"text"} id={"educationName"} title={"Nuværende uddannelse"} placeholder="Navnet på nuværende uddannelse" size={"xl"} value={formData.educationName} onChange={handleChange}/>
            <InputField type={"textarea"} id={"educationOther"} title={"Andre relevante uddannelsesinformationer"} placeholder="Andre relevante uddannelsesinformationer" size={"m"} otherCSS={"row-span-3 h-full"} value={formData.educationOther} onChange={handleChange}/>
            <InputField type={"text"} id={"educationInstitutionName"} title={"Uddannelsesinstitution"} placeholder="Uddannelsesinstitutionens navn" size={"l"} value={formData.educationInstitutionName} onChange={handleChange}/>
            <InputField type={"text"} id={"educationLevel"} title={"Niveau"} placeholder="Niveau" size={"xs"} value={formData.educationLevel} onChange={handleChange}/>
            <InputField type={"date"} id={"educationStart"} title={"Start dato"} size={"s"} value={formData.educationStart} onChange={handleChange}/>
            <InputField type={"date"} id={"educationEnd"} title={"Slut dato"} size={"s"} value={formData.educationEnd} onChange={handleChange}/>
            <InputField type={"number"} id={"semester"} title={"Semester"} placeholder="Semester" size={"xs"} value={formData.semester} onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default EducationForm;