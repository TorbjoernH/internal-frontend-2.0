import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import WorkExperience from "../../components/Experience";
import ExperienceList from "./ExperienceList";

export default function Experience({ params }) {
  const mainMenuItems = MainMenuItems;
  

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <ExperienceList/>
    </main>
  );
}

function addExperience() {

}