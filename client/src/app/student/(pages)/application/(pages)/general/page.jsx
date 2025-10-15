import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import LinkedIn from "../../components/LinkedIn";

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
      <form className="content-grid">
        <InputField type={"textarea"} id={"motivated-application"} placeholder={"Motiveret Ansøgning"} title={"Motiveret Ansøgning"} size={"xl"}/>
        <InputField type={"select"} id={"status"} title={"Status"} size={"l"} options={["Førstekontakt", "Afslag", "Fremtidig", "Process", "Interesseret", "Søgende", "Review"]}/>
        <LinkedIn className={"col-span-8"}/>
      </form>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}