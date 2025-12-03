import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getInformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import SelectField from "@/app/(global)/components/SelectField";
import StandardInfoForm from "./StandardInfoForm";

export default async function StandardInfo({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getInformationMenuItem(id);
  

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StandardInfoForm sideMenuItems={sideMenuItems}/>
      {/* <StudentNavigationBar categories={sideMenuItems} sidebar={true}/> */}
    </main>
  );
}
