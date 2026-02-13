"use client";

import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import getHourMenuItems from "./HourMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";


// Component for retrieving side menu items and creating side menu
export default function HourMenu({ selectedYear, id }) {
  const saved = !useHoursStore(state => state.unsaved);
  const setunsaved = useHoursStore(state => state.setunsaved);
  const hoursIndex = useHoursStore(state => state.hoursIndex);
  const userId = useHoursStore(state => state.userId);

  const overview = { name: "overview", title: "Oversigt", path: `/student/${id}/hours/overview` };
  const items = getHourMenuItems(hoursIndex, userId, selectedYear);

  items.unshift(overview)
  
  // TODO: forbind til backend
  function saveChanges() {
    setunsaved(false);
  }

  return <StudentNavigationBar categories={items} sidebar={true} saved={saved} onClick={saveChanges}/>;
}