"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "../../components/Skill";
import SkillList from "../../components/SkillList";
import { SampleSkills } from "../../SampleSkills";


const AddSkillList = ({sideMenuItems}) => {
    return(
        <div className="fullbleed">
            <div>
                <div className="content-grid">
                    <InputField type={"search"} id={"skillSearch"} placeholder="Søg efter kompetencer" size={"l"}/>
                    <InputField type={"select"} size={"s"}/>
                    <InputField type={"select"} size={"s"}/>
                </div>
                <SkillList category={SampleSkills} selected={false}/>
            </div>
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={false}/>
        </div>
        ) 
}

export default AddSkillList;