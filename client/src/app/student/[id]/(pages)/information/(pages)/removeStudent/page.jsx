import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getInformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import { removeStudent } from "@/lib/api/student";
import RemoveButton from "./RemoveButton";

export default async function RemoveStudent({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getInformationMenuItem(id);

  return (
    <main>
      <StudentNavigationBar categories={mainMenuItems} />
      <RemoveButton/> 
      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}


