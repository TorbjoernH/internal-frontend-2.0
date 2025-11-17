import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import NotesForm from "./NotesForm";

export default function Notes({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <NotesForm/>
    </main>
  );
}
