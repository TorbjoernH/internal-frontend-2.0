"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "./Skill";
import SkillList from "./SkillList";
import { SampleSkills } from "../SampleSkills";
import { useEffect, useState } from "react";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";


export default function SkillListWrapper ({sideMenuItems, savedSkills, suggestedSkills, userId, addSkill}) {
    const store = useSkillStore();

    const saved = !store.unsaved;

    const handleChange = () => {
        store.setUnsaved(true);
    }

    function saveSkill() {
        store.setUnsaved(false);
    }


    useEffect(() => {
        if (addSkill) {
            store.initialize(userId, savedSkills, suggestedSkills);
        }
    }, [userId]);

    return (
        <div className="fullbleed">
            {addSkill? (
            <div>
                <div className="content-grid">
                    <InputField type={"search"} id={"skillSearch"} placeholder="Søg efter kompetencer" size={"l"}/>
                    <InputField type={"select"} size={"s"}/>
                    <InputField type={"select"} size={"s"}/>
                </div>
                <SkillList skills={store.suggestedSkills || []} selected={false} onChange={handleChange}/>
            </div> )
            : (
                <SkillList skills={store.activeSkills || []} selected={true} onChange={handleChange}/>
            
            )}
            
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={true} saved={saved} onClick={saveSkill}/>
        </div>
        ) 
}

