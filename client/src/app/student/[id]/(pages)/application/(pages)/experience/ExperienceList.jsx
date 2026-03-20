"use client"
import WorkExperience from "../../components/Experience";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useState } from "react";
import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";
import { useExperienceStore } from "@/app/(global)/store/application/useExperienceStore";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";


const ExperienceList = ({sideMenuItems}) => {
    const saved = !useExperienceStore(state => state.unsaved);
    const saveExperience = useExperienceStore(state => state.saveExperience);
    const experiences = useExperienceStore(state => state.experiences);
    const addExperience = useExperienceStore(state => state.addExperience);
    const updateExperience = useExperienceStore(state => state.updateExperience);
    const removeExperience = useExperienceStore(state => state.removeExperience);
    const studentId = useStudentStore(state => state.studentId)

    const handleSubmit = (e) => {
        e.preventDefault();
        
        console.log(experiences);
        saveExperience(studentId, "experience");
    }

    return <div className="fullbleed">
        <div className="flex flex-col p-1.5rem gap-1.5rem">
            <button className="border-2 h" onClick={addExperience}>Tilføj Erfaring</button>
            {experiences.map((experience, index) => (
                <WorkExperience
                    key={index}
                    index={index}
                    data={experience}
                    onChange={updateExperience}
                    onRemove={removeExperience}
                />
            ))}
        </div>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default ExperienceList;