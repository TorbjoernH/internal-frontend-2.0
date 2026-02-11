"use client"

import InputField from "@/app/(global)/components/InputField"
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar"
import { useState } from "react"
import { getApplicationMenuItems } from "../../ApplicationMenuItems"
import LinkedIn from "../../components/LinkedIn"
import { useApplicationStore } from "@/app/(global)/store/useApplicationStore"


const GeneralForm = ({sideMenuItems}) => {
    
    const [formData, setFormData] = useState({
        motivatedApplication: "",
        status: "",
        linkedInUrl: ""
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
            <InputField type={"textarea"} id={"motivatedApplication"} placeholder={"Motiveret Ansøgning"} title={"Motiveret Ansøgning"} size={"xl"} value={formData.motivatedApplication} onChange={handleChange}/>
            <InputField type={"select"} id={"status"} title={"Status"} size={"l"} options={["Førstekontakt", "Afslag", "Fremtidig", "Process", "Interesseret", "Søgende", "Review"]} value={formData.status} onChange={handleChange}/>
            <LinkedIn className={"col-span-8"} id={"linkedInUrl"} value={formData.linkedInUrl} onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default GeneralForm;