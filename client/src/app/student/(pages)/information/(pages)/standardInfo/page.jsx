import Header from "@/app/(global)/components/Header";
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems";
import { InformationMenuItem } from "../../InformationMenuItem";
import StudentNavigationBar from "../../../../../(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import SelectField from "@/app/(global)/components/SelectField";

export default function StandardInfo({ params }) {
  const mainMenuItems = MainMenuItems;
  const sideMenuItems = InformationMenuItem;

  return (
    <main>
      <Header />
      <StudentNavigationBar categories={mainMenuItems} />
      <form className="grid grid-cols-8 auto-rows-min grid-flow-row p-1.5rem gap-1.5rem">
        <InputField type={"text"} id={"first-name"} placeholder={"Fornavn"} title={"Fornavn"} size={"s"}/>
        <InputField type={"text"} id={"last-name"} placeholder={"Efternavn"} title={"Efternavn"} size={"s"}/>

        <InputField type={"date"} id={"birthday"} placeholder={""} title={"Fødselsdag"} size={"s"}/>
        <InputField type={"select"} id={"gender"} title={"Køn"} size={"s"} options={["Mand", "Kvinde", "Andet"]}/>

        <InputField type={"text"} id={"address"} placeholder={"Adresse"} title={"Adresse"} size={"l"}/>
        <InputField type={"text"} id={"city"} placeholder={"By"} title={"By"} size={"s"}/>
        <InputField type={"number"} id={"zip"} placeholder={"Postnummer"} title={"Postnummer"} size={"s"}/>

        <InputField type={"text"} id={"home-address"} placeholder={"Hjemby Adresse"} title={"Hjemby Adresse"} size={"l"}/>
        <InputField type={"text"} id={"home-city"} placeholder={"Hjemby"} title={"Hjemby"} size={"s"}/>
        <InputField type={"number"} id={"home-zip"} placeholder={"Hjemby Postnummer"} title={"Hjemby Postnummer"} size={"s"}/>

        <InputField type={"text"} id={"education-id"} placeholder={"Uddannelses ID"} title={"Uddannelses ID"} size={"s"}/>
        <InputField type={"number"} id={"semester"} placeholder={"Semester"} title={"Semester"} size={"s"}/>
        <InputField type={"checkbox"} id={"has-car"} placeholder={""} title={"Har de bil?"} size={"s"}/>
        <InputField type={"number"} id={"transport-range"} placeholder={"Transportvillighed"} title={"Transportvillighed"} size={"s"}/>
      </form>
      

      <StudentNavigationBar categories={sideMenuItems} sidebar={true}/>
    </main>
  );
}
