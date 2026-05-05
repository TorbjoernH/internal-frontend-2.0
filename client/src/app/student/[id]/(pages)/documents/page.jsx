import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getDocumentsMenuItem } from "./DocumentsMenuItem";
import StudentNavigationBar from "../../../../(global)/components/StudentNavigationBar";
import DocumentManager from "./DocumentManager";

export default async function Documents({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getDocumentsMenuItem(id);

  return (
    <main>
      <StudentNavigationBar categories={mainMenuItems}/>
      <DocumentManager title="Interview" inputId="interview-documents"/>
    </main>
  );
}