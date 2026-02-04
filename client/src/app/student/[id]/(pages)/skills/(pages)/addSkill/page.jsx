import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getSkillMenuItems } from "../../SkillMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "../../components/Skill";
import SkillListWrapper from "../../components/SkillListWrapper";
import { SampleSkills } from "../../SampleSkills";



export default async function AddSkill ({params}) {
    const { id } = await params;
    const mainMenuItems = getMainMenuItems(id);
    const sideMenuItems = getSkillMenuItems(id);
    const savedSkills = []; // Update when database connection has been implemented
    const sampleSkills = SampleSkills.filter((s) => !findAppliedSkill(s, savedSkills));
    
    function findAppliedSkill(skill, targetList) {
        for (const s of targetList) {
            if (skill.title === s.title)
                return true;
        }
    }

    return (
        <main>
            <Header/>
            <StudentNavigationBar categories={mainMenuItems}/>
            <SkillListWrapper sideMenuItems={sideMenuItems} savedSkills={savedSkills} suggestedSkills={sampleSkills} userId={id} addSkill={true}/>
        </main>
    )
}