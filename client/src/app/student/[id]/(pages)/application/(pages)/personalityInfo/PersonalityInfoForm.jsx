"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import { useState } from "react";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";

const PersonalityInfoForm = ({sideMenuItems}) => {
    const updateApplication = useApplicationStore(state => state.updateApplication);
    const saved = !useApplicationStore(state => state.unsaved);
    const personality = useApplicationStore(state => state.personality);

    const handleChange = (id, value) => {
        updateApplication(id, value, "personality");
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        
    }
    
    return <div className="fullbleed">
        <form className="content-grid grid-cols-6 gap-6rem">
            <InputField 
                type={"textarea"} 
                id={"workplaceOffer"} 
                title={"De vigtigste ting som arbejdspladsen skal tilbyde"} 
                placeholder={"De vigtigste ting som arbejdspladsen skal tilbyde skrevet af den studerende"} 
                size={"xl"}
                value={personality.workplaceOffer}
                onChange={handleChange}/>
            <InputField 
                type={"textarea"} 
                id={"preferredWorkMethod"} 
                title={"Foretrukken arbejdsmåde på en arbejdsplads"} 
                placeholder={"Foretrukken arbejdsmåde på en arbejdsplads skrevet af den studerende"} 
                size={"xl"}
                value={personality.preferredWorkMethod}
                onChange={handleChange}/>
            <InputField 
                type={"textarea"} 
                id={"other"} 
                title={"Andre relevanter personlighedsinformationer"} 
                placeholder={"Andre relevanter personlighedsinformationer skrevet af den studerende"} 
                size={"xl"} 
                value={personality.other}
                onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default PersonalityInfoForm;