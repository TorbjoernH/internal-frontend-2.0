import Header from "@/app/(global)/components/Header";
import StudentNavigationBar from "../../(global)/components/StudentNavigationBar";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";

export default function StudentPage({ params }) {
  const { id } = params;
  const mainMenuItems = getMainMenuItems(id);
  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
    </main>
  );
}
