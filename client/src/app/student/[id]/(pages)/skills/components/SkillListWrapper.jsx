"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import SkillList from "./SkillList";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";
import { SkillCategories } from "../SkillCategories";


export default function SkillListWrapper ({sideMenuItems, suggestedSkills, addSkill, category}) {
    const saved = !useSkillStore(state => state.unsaved);
    const saveSkills = useSkillStore(state => state.saveSkills);
    const activeSkills = useSkillStore(state => state.activeSkills);
    const sampleSkills = addSkill ? suggestedSkills.filter((s) => !findAppliedSkill(s, activeSkills)) : suggestedSkills;
    const categorySkills = addSkill ? suggestedSkills.filter((s) => (s.tags.some((t) => category === t))) : [];
    const studentId = useStudentStore(state => state.studentId);

    
    
    function findAppliedSkill(skill, targetList) {
        for (const s of targetList) {
            if (skill.label === s.label)
                return true;
        }
    }

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveSkills(studentId);
    }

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
            <div>
                <div className="content-grid">
                    <InputField type={"search"} id={"skillSearch"} placeholder="Søg efter kompetencer" size={"l"}/>
                    <InputField type={"select"} size={"s"}/>
                    <InputField type={"select"} size={"s"}/>
                </div>
                <SkillList skills={activeSkills || []} selected={true}/>
            </div>
            
            )}
            
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={true} saved={saved} onClick={handleSubmit}/>
        </div>
        ) 
}

