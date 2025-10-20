"use client"

import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import WorkExperience from "../../components/Experience";

export default function Experience({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = ApplicationMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <div className="flex flex-col p-1.5rem gap-1.5rem">
        <WorkExperience/>
        <WorkExperience/>
        <button className="border-2 h" onClick={() => {
          <WorkExperience/>
        }}>Tilføj Erfaring</button>
      </div>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}

function addExperience() {

}