import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import getHourMenuItems from "../../../HourMenuItems";

export default async function Hours({ params }) {
  const { id, year } = await params;
  const mainMenuItems = getMainMenuItems(id);

  const sideMenuItems = getHourMenuItems(id, year);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}