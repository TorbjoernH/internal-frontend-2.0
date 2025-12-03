import Header from "@/app/(global)/components/Header";
import StudentNavigationBar from "../../(global)/components/StudentNavigationBar";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";

export default async function StudentPage({ params }) {
  const { id } = await params;
  const mainMenuItems = getMainMenuItems(id);
  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
    </main>
  );
}
