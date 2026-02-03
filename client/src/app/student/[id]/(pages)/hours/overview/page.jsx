import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import OverviewWrapper from "../components/OverviewWrapper";

import HourMenu from "../HoursMenu";

export default async function Hours({ params }) {
  const { id, year } = await params;
  const mainMenuItems = getMainMenuItems(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <OverviewWrapper id={id}/>
      <HourMenu selectedYear={year} id={id}/>
    </main>
  );
}