"use client"

import InputField from "@/app/(global)/components/InputField"
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar"
import { useState } from "react"
import { getApplicationMenuItems } from "../../ApplicationMenuItems"
import LinkedIn from "../../components/LinkedIn"
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore"
import { useStudentStore } from "@/app/(global)/store/useStudentStore"

const GeneralForm = ({sideMenuItems}) => {
    const updateApplication = useApplicationStore(state => state.updateApplication);
    const saved = !useApplicationStore(state => state.unsaved);
    const saveApplication = useApplicationStore(state => state.saveApplication);
    const application = useApplicationStore(state => state.application);
    const studentId = useStudentStore(state => state.studentId);
    
    
    const handleChange = (id, value) => {
        updateApplication(id, value, "application");
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveApplication(studentId);
    }

    return <div className="fullbleed">
        <form className="content-grid">
            <InputField type={"textarea"} id={"motivatedApplication"} placeholder={"Motiveret Ansøgning"} title={"Motiveret Ansøgning"} size={"xl"} value={application.motivatedApplication} onChange={handleChange}/>
            <InputField type={"select"} id={"status"} title={"Status"} size={"l"} options={["Førstekontakt", "Afslag", "Fremtidig", "Process", "Interesseret", "Søgende", "Review"]} value={application.status} onChange={handleChange}/>
            <LinkedIn className={"col-span-8"} id={"linkedInLink"} value={application.linkedInLink} onChange={handleChange}/>
        </form>
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default GeneralForm;

//