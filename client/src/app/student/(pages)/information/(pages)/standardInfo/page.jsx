import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import SelectField from "@/app/(global)/components/SelectField";
import StandardInfoForm from "./StandardInfoForm";

export default function StandardInfo({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StandardInfoForm/>
      {/* <StudentNavigationBar categories={sideMenuItems} sidebar={true}/> */}
    </main>
  );
}
