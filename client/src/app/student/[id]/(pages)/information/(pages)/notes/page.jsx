import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getInformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import NotesForm from "./NotesForm";

export default async function Notes({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getInformationMenuItem(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <NotesForm sideMenuItems={sideMenuItems}/>
    </main>
  );
}
