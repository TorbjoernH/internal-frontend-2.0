"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "./Skill";
import SkillList from "./SkillList";
import { SampleSkills } from "../SampleSkills";
import { useState } from "react";


const SkillListWrapper = ({sideMenuItems, addSkill, skills}) => {

    const [saved, setSaved] = useState(true);

    const handleChange = () => {
        setSaved(false);
    }

    function saveSkill() {
        setSaved(true);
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
                <SkillList category={skills} selected={false} onChange={handleChange}/>
            </div> )
            : (
                <SkillList category={skills} selected={true} onChange={handleChange}/>
            
            )}
            
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={true} saved={saved} onClick={saveSkill}/>
        </div>
        ) 
}

export default SkillListWrapper;