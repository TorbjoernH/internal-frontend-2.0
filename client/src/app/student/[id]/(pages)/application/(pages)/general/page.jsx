import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import LinkedIn from "../../components/LinkedIn";
import GeneralForm from "./GeneralForm";

export default async function General({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getApplicationMenuItems(id);


  /*
    - Motiveret ansøgning
    - Linkedin profil
    - Status
    - Download CV
  */ 
  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <GeneralForm sideMenuItems={sideMenuItems}/>
    </main>
  );
}