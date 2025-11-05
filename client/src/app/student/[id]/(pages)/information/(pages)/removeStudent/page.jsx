import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";

export default function RemoveStudent({ params }) {
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}
