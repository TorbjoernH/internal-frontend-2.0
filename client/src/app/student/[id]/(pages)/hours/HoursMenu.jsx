"use client";

import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import getHourMenuItems from "./HourMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";


// Component for retrieving side menu items and creating side menu
export default function HourMenu({ selectedYear }) {
  const hoursIndex = useHoursStore(state => state.hoursIndex);
  const userId = useHoursStore(state => state.userId);
  const items = getHourMenuItems(hoursIndex, userId, selectedYear);
    
  return <StudentNavigationBar categories={items} sidebar={true}/>;
}