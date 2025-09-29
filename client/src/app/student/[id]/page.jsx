import Header from "@/app/(global)/components/Header"
import StudentInfo from "../(pages)/information/StudentInfo"
import Application from "../(pages)/application/Application"
import NavigationBar from "../components/NavigationBar"
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems"


export default function StudentPage({ params }) {

    const mainMenuItems = MainMenuItems;
    return (
        <main>
            <Header/>
            <NavigationBar categories={mainMenuItems}/>
        </main>
    )
}