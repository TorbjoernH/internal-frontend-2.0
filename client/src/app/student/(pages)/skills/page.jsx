import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { SkillMenuItems } from "./SkillMenuItems";
import StudentNavigationBar from "../../../(global)/components/StudentNavigationBar";

const sideMenuItems = [
  {}
]

export default function Skills({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = SkillMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}