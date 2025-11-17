"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { InformationMenuItem } from "../../InformationMenuItem";
import InputField from "@/app/(global)/components/InputField";
import { useState } from "react";




const NotesForm = () => {
    const sideMenuItems = InformationMenuItem;
    
    const [formData, setFormData] = useState({
        notes: ""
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
        <form className="grid grid-cols-6 p-1.5rem h-2/4" >
            <InputField type={"textarea"} id={"notes"} title={"Noter"} placeholder={"Noter"} size={"xl"} value={formData.notes} onChange={handleChange}/>
        </form>
    
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
    
}

export default NotesForm;