import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { SkillMenuItems } from "./SkillMenuItems";
import StudentNavigationBar from "../../../../(global)/components/StudentNavigationBar";



export default async function Skills({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = SkillMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}