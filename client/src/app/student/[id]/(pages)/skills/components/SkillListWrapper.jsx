"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import SkillList from "./SkillList";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";


export default function SkillListWrapper ({sideMenuItems, suggestedSkills, addSkill, category}) {
    const saved = !useSkillStore(state => state.unsaved);
    const saveSkills = useSkillStore(state => state.saveSkills);
    const activeSkills = useSkillStore(state => state.activeSkills);
    const sampleSkills = addSkill ? suggestedSkills.filter((s) => !findAppliedSkill(s, activeSkills)) : suggestedSkills;
    const categorySkills = addSkill ? [] : activeSkills.filter((s) => (s.tags.some((t) => category === t)))
    
    function findAppliedSkill(skill, targetList) {
        for (const s of targetList) {
            if (skill.title === s.title)
                return true;
        }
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
                <SkillList skills={categorySkills || []} selected={true}/>
            
            )}
            
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={true} saved={saved} onClick={saveSkills}/>
        </div>
        ) 
}

