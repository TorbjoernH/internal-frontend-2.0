"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "./Skill";
import SkillList from "./SkillList";
import { SampleSkills } from "../SampleSkills";
import { useEffect, useState } from "react";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";


export default function SkillListWrapper ({sideMenuItems, savedSkills, suggestedSkills, userId, addSkill, category}) {
    const store = useSkillStore();
    const saved = !store.unsaved;
    const sampleSkills = addSkill ? suggestedSkills.filter((s) => !findAppliedSkill(s, store.activeSkills)) : suggestedSkills;
    const categorySkills = addSkill ? [] : store.activeSkills.filter((s) => (s.tags.some((t) => category === t)))
    
    function findAppliedSkill(skill, targetList) {
        for (const s of targetList) {
            if (skill.title === s.title)
                return true;
        }
    }

    function saveSkill() {
        store.setUnsaved(false);
    }

    useEffect(() => {
        if (addSkill) {
            store.initialize(userId, savedSkills, sampleSkills);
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
                <SkillList skills={sampleSkills || []} selected={false}/>
            </div> )
            : (
                <SkillList skills={categorySkills || []} selected={true}/>
            
            )}
            
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={true} saved={saved} onClick={saveSkill}/>
        </div>
        ) 
}

