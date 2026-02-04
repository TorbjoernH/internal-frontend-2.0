import Header from "@/app/(global)/components/Header";
import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import HourMenu from "../../HoursMenu";
import YearTable from "../../components/YearTable";


export default async function Hours({ params }) {
  const { id, year } = await params;
  const mainMenuItems = getMainMenuItems(id);

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <YearTable id={id} year={year}/>
    </main>
  );
}