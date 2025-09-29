import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "../../../(global)/components/StudentNavigationBar";

export default function Application({ params }) {
  const mainMenuItems = MainMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
    </main>
  );
}
