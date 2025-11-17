import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { InformationMenuItem } from "./InformationMenuItem";
import StudentNavigationBar from "../../../../(global)/components/StudentNavigationBar";

export default function Information({ params }) {
  const { id } = params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}
