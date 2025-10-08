import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { ApplicationMenuItems } from "../../ApplicationMenuItems";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";

export default function PersonalityInfo({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = ApplicationMenuItems;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <form className="grid grid-cols-8 auto-rows-min gap-6rem p-1.5rem">
        <InputField type={"textarea"} id={"workplace-offer"} title={"De vigtigste ting som arbejdspladsen skal tilbyde"} placeholder={"De vigtigste ting som arbejdspladsen skal tilbyde skrevet af den studerende"} size={"xl"}/>
        <InputField type={"textarea"} id={"preferred-work-method"} title={"Foretrukken arbejdsmåde på en arbejdsplads"} placeholder={"Foretrukken arbejdsmåde på en arbejdsplads skrevet af den studerende"} size={"xl"}/>
        <InputField type={"textarea"} id={"other"} title={"Andre relevanter personlighedsinformationer"} placeholder={"Andre relevanter personlighedsinformationer skrevet af den studerende"} size={"xl"}/>
      </form>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} />
    </main>
  );
}