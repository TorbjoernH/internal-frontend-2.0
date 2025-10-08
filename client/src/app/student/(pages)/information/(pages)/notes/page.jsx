import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";

export default function Notes({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <div className="grid grid-cols-8 p-1.5rem" >
        <InputField type={"textarea"} id={"notes"} title={"Noter"} placeholder={"Noter"} size={"xl"}/>
      </div>

      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}
