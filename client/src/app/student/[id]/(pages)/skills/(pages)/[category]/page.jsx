import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getSkillMenuItems } from "../../SkillMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { SampleSkills } from "../../SampleSkills";
import SkillList from "../../components/SkillList";
import SkillListWrapper from "../../components/SkillListWrapper";



export default async function SkillCategory ({params}) {
    const { id, category } = await params;
    const mainMenuItems = getMainMenuItems(id);
    const sideMenuItems = getSkillMenuItems(id);

    const sampleSkills = [];
    const savedSkills = []; // Update when database connection has been implemented
    const skills = SampleSkills.filter((skill) => skill.tags.includes(category));
    return (
        <main>
            <Header/>
            <StudentNavigationBar categories={mainMenuItems}/>
            <SkillListWrapper 
                sideMenuItems={sideMenuItems} 
                savedSkills={savedSkills} 
                suggestedSkills={sampleSkills} 
                userId={id} 
                addSkill={false}
                category={category}
            />
            {/* <SkillList category={skills} selected={true}/> */}
            {/* <StudentNavigationBar categories={sideMenuItems} sidebar={true}/> */}
        </main>
    )
}