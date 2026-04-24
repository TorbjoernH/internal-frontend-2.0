"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import SkillList from "./SkillList";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";
import { SkillCategories, DanishSkillCategoryTitles } from "../SkillCategories";


export default function SkillListWrapper ({sideMenuItems, suggestedSkills, addSkill, category}) {

    const saved = !useSkillStore(state => state.unsaved);
    const saveSkills = useSkillStore(state => state.saveSkills);
    const activeSkills = useSkillStore(state => state.activeSkills);
    const studentId = useStudentStore(state => state.studentId);
    const searchQuery = useSkillStore(state => state.searchQuery);
    const setSearchQuery = useSkillStore(state => state.setSearchQuery);


    // Fix when backend is updated
    // const activeCategorySkills = activeSkills.filter((s) => (s.skillGroup === category))
    const activeCategorySkills = activeSkills.filter((s) => (s.tags.some((t) => category === t)))


    const availableSkills = suggestedSkills.filter((s) => 
        !activeSkills.some((active) => active.label === s.label)
    );

    const filterBySearch = (list) =>
        list.filter(skill => 
            skill.label.toLowerCase().includes(searchQuery.toLowerCase())
        );

    const displayedActive = filterBySearch(activeCategorySkills);
    const displayedSuggested = filterBySearch(availableSkills);

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveSkills(studentId);
    }

    return (
        <div className="fullbleed">
            <div>
                <div className="content-grid">
                    <InputField type={"search"} id={"skillSearch"} placeholder="Søg efter kompetencer" size={"l"} value={searchQuery} onChange={(id, value) => setSearchQuery(value)}/>
                    <InputField type={"select"} size={"s"}/>
                </div>
            {addSkill? (
    
                <div>
                
                    <p className="text-h4size">Nuværende</p>
                    <SkillList skills={displayedActive || []} selected={true}/>
                    <p className="text-h4size pt-[20px]">Foreslåede</p>
                    <SkillList skills={displayedSuggested || []} selected={false}/>
                
                </div> 
                ) : ( 
                <div>
                    <SkillList skills={filterBySearch(activeSkills) || []} selected={true}/>
                </div>

            )}
            </div>
            
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={true} saved={saved} onClick={handleSubmit}/>
        </div>
    ) 
}

