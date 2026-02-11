import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { getApplicationMenuItems } from "./ApplicationMenuItems";
import StudentNavigationBar from "../../../../(global)/components/StudentNavigationBar";

export default async function Application({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  const sideMenuItems = getApplicationMenuItems(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}
