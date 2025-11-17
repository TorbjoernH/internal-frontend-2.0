import Header from "@/app/(global)/components/Header";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { SkillMenuItems } from "../../SkillMenuItems";
import InputField from "@/app/(global)/components/InputField";
import Skill from "../../components/Skill";



export default function AddSkill () {
    const mainMenuItems = MainMenuItems;
    const sideMenuItems = SkillMenuItems;

    return (
        <main>
            <Header/>
            <StudentNavigationBar categories={MainMenuItems}/>
            <div>

                <div className="content-grid">
                    <InputField type={"search"} id={"skillSearch"} size={"l"}/>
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
        </main>
    )
}