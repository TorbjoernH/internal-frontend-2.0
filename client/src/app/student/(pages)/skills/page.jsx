import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "../../../(global)/components/StudentNavigationBar";

const sideMenuItems = [
  {}
]

export default function Skills({ params }) {
  const mainMenuItems = MainMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={mainMenuItems} sidebar={true} />
    </main>
  );
}