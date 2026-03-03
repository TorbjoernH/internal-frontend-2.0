import Header from "@/app/(global)/components/Header";
import StudentNavigationBar from "../../(global)/components/StudentNavigationBar";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";

export default async function StudentPage({ params }) {
  const { id, name } = await params;
  console.log(id, name);
  const mainMenuItems = getMainMenuItems(id);
  return (
    <main>
      <StudentNavigationBar categories={mainMenuItems} />
    </main>
  );
}
