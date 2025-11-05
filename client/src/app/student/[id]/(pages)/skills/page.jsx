import { SkillMenuItems } from "./SkillMenuItems";
import StudentNavigationBar from "../../../(global)/components/StudentNavigationBar";

export default function Skills({ params }) {
  const sideMenuItems = SkillMenuItems;

  return (
    <main>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}