"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import { useState } from "react";

const PersonalityInfoForm = () => {
    const sideMenuItems = ApplicationMenuItems;
    
    const [formData, setFormData] = useState({
        workplaceOffer: "",
        preferredWorkMethod: "",
        other: ""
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
        <form className="content-grid grid-cols-6 gap-6rem">
            <InputField 
                type={"textarea"} 
                id={"workplaceOffer"} 
                title={"De vigtigste ting som arbejdspladsen skal tilbyde"} 
                placeholder={"De vigtigste ting som arbejdspladsen skal tilbyde skrevet af den studerende"} 
                size={"xl"}
                value={formData.workplaceOffer}
                onChange={handleChange}/>
            <InputField 
                type={"textarea"} 
                id={"preferredWorkMethod"} 
                title={"Foretrukken arbejdsmåde på en arbejdsplads"} 
                placeholder={"Foretrukken arbejdsmåde på en arbejdsplads skrevet af den studerende"} 
                size={"xl"}
                value={formData.preferredWorkMethod}
                onChange={handleChange}/>
            <InputField 
                type={"textarea"} 
                id={"other"} 
                title={"Andre relevanter personlighedsinformationer"} 
                placeholder={"Andre relevanter personlighedsinformationer skrevet af den studerende"} 
                size={"xl"} 
                value={formData.other}
                onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default PersonalityInfoForm;