"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "../../components/Skill";


const SkillList = ({sideMenuItems}) => {
    return(
        <div className="fullbleed">
            <div>
                <div className="content-grid">
                    <InputField type={"search"} id={"skillSearch"} placeholder="Søg efter kompetencer" size={"l"}/>
                    <InputField type={"select"} size={"s"}/>
                    <InputField type={"select"} size={"s"}/>
                </div>
                <div className="grid grid-cols-2 gap-1rem">
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Uvalgt Færdighed"} selected={false}/>
                    <Skill title={"Valgt Færdighed"} level={"4"} selected={true}/>
                </div>
            </div>
            <StudentNavigationBar categories={sideMenuItems} sidebar={true} showButton={false}/>
        </div>
        ) 
}

export default SkillList;