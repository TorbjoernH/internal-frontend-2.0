"use client"

import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import { useState } from "react";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";
import { Education } from "../../components/Education";
import { useEducationStore } from "@/app/(global)/store/application/useEducationStore";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";


const EducationForm = ({ sideMenuItems }) => {
    const saved = !useEducationStore(state => state.unsaved);
    const saveEducation = useEducationStore(state => state.saveEducation)
    const educations = useEducationStore(state => state.educations);
    const updateEducation = useEducationStore(state => state.updateEducation);
    const removeEducation = useEducationStore(state => state.removeEducation);
    const studentId = useStudentStore(state => state.studentId);
    const addEducation = useEducationStore(state => state.addEducation);
    
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveEducation(studentId);
    }
    
    return <div className="fullbleed">
        <div className="flex flex-col p-1.5rem gap-1.5rem">
            <button className="border-2 h" onClick={addEducation}>Tilføj Uddannelse</button>
            {educations.map((education, index) => (
                <Education
                    key={education.id}
                    index={index}
                    data={education}
                    onChange={updateEducation}
                    onRemove={removeEducation}
                />
            ))}
        </div>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default EducationForm;