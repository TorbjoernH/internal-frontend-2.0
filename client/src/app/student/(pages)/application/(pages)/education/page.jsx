import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";

export default function Education({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = ApplicationMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <form className="content-grid">
        <InputField type={"text"} id={"education-name"} title={"Nuværende uddannelse"} placeholder="Navnet på nuværende uddannelse" size={"xl"}/>
        <InputField type={"textarea"} id={"education-other"} title={"Andre relevante uddannelsesinformationer"} placeholder="Andre relevante uddannelsesinformationer" size={"m"} otherCSS={"row-span-3 h-full"} className={""}/>
        <InputField type={"text"} id={"education-institution-name"} title={"Uddannelsesinstitution"} placeholder="Uddannelsesinstitutionens navn" size={"l"}/>
        <InputField type={"text"} id={"education-level"} title={"Niveau"} placeholder="Niveau" size={"xs"}/>
        <InputField type={"date"} id={"education-start"} title={"Start dato"} size={"s"}/>
        <InputField type={"date"} id={"education-end"} title={"Slut dato"} size={"s"}/>
        <InputField type={"number"} id={"semester"} title={"Semester"} placeholder="Semester" size={"xs"}/>
      </form>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}