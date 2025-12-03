import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getInformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../../(global)/components/StudentNavigationBar";


export default async function LoginInfo({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getInformationMenuItem(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
      
    </main>
  );
}
