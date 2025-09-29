import Header from "@/app/(global)/components/Header"
import { MainMenuItems } from "@/app/(global)/store/MainMenuItems"
import NavigationBar from "../../components/NavigationBar"

export default function Information({ params }) {

    
    const mainMenuItems = MainMenuItems;
    

    return (
        <main>
            <Header/>
            <NavigationBar categories={mainMenuItems}/>
        </main>
    )
}