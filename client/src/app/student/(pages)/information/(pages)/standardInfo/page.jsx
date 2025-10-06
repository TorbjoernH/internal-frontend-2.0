import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";

export default function StandardInfo({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <form className="grid grid-cols-12">
        <InputField type={"text"} id={"test1"} placeholder={"Skriv noget her"} title={"Test input"} size={"l"}/>
        <InputField type={"text"} id={"test1"} placeholder={"Skriv noget her"} title={"Test input"} size={"s"}/>
        <InputField type={"text"} id={"test1"} placeholder={"Skriv noget her"} title={"Test input"} size={"xs"}/>
        <InputField type={"text"} id={"test1"} placeholder={"Skriv noget her"} title={"Test input"} size={"m"}/>
        <InputField type={"text"} id={"test1"} placeholder={"Skriv noget her"} title={"Test input"} size={"l"}/>
      </form>
      

      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}
