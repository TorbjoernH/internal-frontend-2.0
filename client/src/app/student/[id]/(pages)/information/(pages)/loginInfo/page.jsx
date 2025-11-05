import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";


export default function LoginInfo({ params }) {
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
      
    </main>
  );
}
