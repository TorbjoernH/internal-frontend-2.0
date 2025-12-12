"use client"

import InputField from "@/app/(global)/components/InputField";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";
import { useState } from "react";

const Levels = [
    "1", "2", "3", "4", "5"
];


const Skill = ({title, level, selected, onChange}) => {

    const [applied, setApplied] = useState(selected);
    const [skillData, setSkillLevel] = useState({skillLevel: level || "1"});

    const addSkill = useSkillStore((state) => state.addSkill);
    const removeSkill = useSkillStore((state) => state.removeSkill);
    

    function ApplySkill() {
        addSkill({title, level});
        setApplied(true);
        onChange();
    }

    function RemoveSkill() {
        removeSkill(title);
        setApplied(false);
        onChange();
    }

    function handleChange(e){
        const newValue = e.target.value
        setSkillLevel({skillLevel: newValue});
    }



    return <div className="flex gap-[5]">
        <p className="bg-offwhite-primary rounded-sm p-1rem  w-2xl flex items-center justify-center h-3rem">{title}</p>
        {(applied)? 
        <>
            <p className="flex items-center justify-center w-4rem h-3rem text-h5size bg-offblack-secondary text-white rounded-sm ">{skillData.skillLevel}</p>
            <button className="bg-red w-3rem h-3rem rounded-sm text-h1size font-bold flex items-center justify-center hover:cursor-pointer hover:border-4" onClick={RemoveSkill}>-</button>
        </> 
        :
        <>
            <select className="flex items-center justify-center w-4rem h-3rem text-h5size bg-offblack-secondary rounded-sm text-white text-center" 
                    onChange={handleChange}
                    value={skillData.skillLevel}>
                {Levels.map((lvl) => (
                    <option key={lvl} value={lvl}>
                        {lvl}
                    </option>
                ))}
            </select> 
            <button className="bg-green-tertiary w-3rem h-3rem rounded-sm text-h1size font-bold flex items-center justify-center hover:cursor-pointer hover:border-4" onClick={ApplySkill}>+</button>
        </>
        }
    </div>
}

export default Skill;


