import Header from "@/app/(global)/components/Header";
import StudentNavigationBar from "../../(global)/components/StudentNavigationBar";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";

export default function StudentPage({ params }) {
  const mainMenuItems = MainMenuItems;
  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
    </main>
  );
}
