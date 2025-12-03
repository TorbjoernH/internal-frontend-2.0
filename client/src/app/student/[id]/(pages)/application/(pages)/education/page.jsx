import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import EducationForm from "./EducationForm";

export default async function Education({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getApplicationMenuItems(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <EducationForm sideMenuItems={sideMenuItems}/>
    </main>
  );
}