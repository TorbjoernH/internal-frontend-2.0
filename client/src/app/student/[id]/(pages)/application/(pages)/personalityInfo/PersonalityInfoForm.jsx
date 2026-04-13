"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import { useState } from "react";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";
import { usePersonalityStore } from "@/app/(global)/store/application/usePersonalityStore";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";

const PersonalityInfoForm = ({sideMenuItems}) => {
    const updatePersonality = usePersonalityStore(state => state.updatePersonality);
    const savePersonality = usePersonalityStore(state => state.savePersonality);
    const saved = !usePersonalityStore(state => state.unsaved);
    const personality = usePersonalityStore(state => state.personality);
    const studentId = useStudentStore(state => state.studentId);

    const handleChange = (id, value) => {
        updatePersonality(id, value);
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        console.log(personality);
        savePersonality(studentId);
    }
    
    return <div className="fullbleed">
        <form className="content-grid grid-cols-6 gap-6rem">
            <InputField 
                type={"textarea"} 
                id={"workPlaceOffer"} 
                title={"De vigtigste ting som arbejdspladsen skal tilbyde"} 
                placeholder={"De vigtigste ting som arbejdspladsen skal tilbyde skrevet af den studerende"} 
                size={"xl"}
                value={personality.workPlaceOffer}
                onChange={handleChange}/>
            <InputField 
                type={"textarea"} 
                id={"workPreference"} 
                title={"Foretrukken arbejdsmåde på en arbejdsplads"} 
                placeholder={"Foretrukken arbejdsmåde på en arbejdsplads skrevet af den studerende"} 
                size={"xl"}
                value={personality.workPreference}
                onChange={handleChange}/>
            <InputField 
                type={"textarea"} 
                id={"additionalInfo"} 
                title={"Andre relevanter personlighedsinformationer"} 
                placeholder={"Andre relevanter personlighedsinformationer skrevet af den studerende"} 
                size={"xl"} 
                value={personality.additionalInfo}
                onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default PersonalityInfoForm;