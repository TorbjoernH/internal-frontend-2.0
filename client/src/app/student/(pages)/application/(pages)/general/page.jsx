import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import LinkedIn from "../../components/LinkedIn";
import GeneralForm from "./GeneralForm";

export default function General({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = ApplicationMenuItems;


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
      <GeneralForm/>
    </main>
  );
}