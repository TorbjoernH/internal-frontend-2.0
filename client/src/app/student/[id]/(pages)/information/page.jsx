import { InformationMenuItem } from "./InformationMenuItem";
import StudentNavigationBar from "../../../(global)/components/StudentNavigationBar";

export default function Information({ params }) {
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}
