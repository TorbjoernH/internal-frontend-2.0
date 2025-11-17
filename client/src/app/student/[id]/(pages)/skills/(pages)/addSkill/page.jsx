import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getSkillMenuItems } from "../../SkillMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import Skill from "../../components/Skill";
import AddSkillList from "./AddSkillList";



export default async function AddSkill ({params}) {
    const { id } = await params;
    const mainMenuItems = getMainMenuItems(id);
    const sideMenuItems = getSkillMenuItems(id);

    return (
        <main>
            <Header/>
            <StudentNavigationBar categories={mainMenuItems}/>
            <AddSkillList sideMenuItems={sideMenuItems}/>
        </main>
    )
}