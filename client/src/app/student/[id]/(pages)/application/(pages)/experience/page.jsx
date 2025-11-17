import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import WorkExperience from "../../components/Experience";
import ExperienceList from "./ExperienceList";

export default function Experience({ params }) {
  const { id } = params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getApplicationMenuItems(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <ExperienceList sideMenuItems={sideMenuItems}/>
    </main>
  );
}

function addExperience() {

}