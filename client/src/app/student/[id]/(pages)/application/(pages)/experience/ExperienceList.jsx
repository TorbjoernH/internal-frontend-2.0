"use client"
import WorkExperience from "../../components/Experience";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useState } from "react";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";

const ExperienceList = () => {
    const sideMenuItems = ApplicationMenuItems;

    const [saved, setSaved] = useState();

    const [experiences, setExperience] = useState([
        {
            title: "",
            companyName: "",
            dateStart: "",
            dateEnd: "",
            description: "",
        },
    ]);

    const addExperience = () => {
        setExperience((prev) => [
            ...prev,
            {
                title: "",
                companyName: "",
                dateStart: "",
                dateEnd: "",
                description: "",
            },
        ]);
    };

    const removeExperience = (index) => {
        setExperience((prev) => prev.filter((_, i) => i !== index));
        setSaved(false);
    }

    const updateExperience = (index, field, value) => {
        setExperience((prev) => {
            const newExperiences = [...prev];
            newExperiences[index][field] = value;
            return newExperiences;
        });

        setSaved(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        console.log("Erfaringer gemt: ", experiences);
        setSaved(true);
    }

    return <div className="fullbleed">
        <div className="flex flex-col p-1.5rem gap-1.5rem">
            {experiences.map((experience, index) => (
                <WorkExperience
                    key={index}
                    index={index}
                    data={experience}
                    onChange={updateExperience}
                    onRemove={removeExperience}
                />
            ))}
            <button className="border-2 h" onClick={addExperience}>Tilføj Erfaring</button>
        </div>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
}

export default ExperienceList;