import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "../../../../(global)/components/StudentNavigationBar";

export default async function Documents({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
    </main>
  );
}