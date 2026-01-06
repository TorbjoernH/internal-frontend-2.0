import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import HourMenu from "../../../HoursMenu";
import MonthTable from "../../../components/MonthTable";

export default async function Hours({ params }) {
  const { id, month, year } = await params;
  const mainMenuItems = getMainMenuItems(id);

  return (
    <main>
      <Header/>
      <StudentNavigationBar categories={mainMenuItems} />
      <MonthTable id={id} month={month} year={year}/>
    </main>
  );
}