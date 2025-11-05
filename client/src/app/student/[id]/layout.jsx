import { getMainMenuItems } from "@/app/(global)/store/MainMenuItems";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import Header from "@/app/(global)/components/Header";

export default async function StudentLayout({ children, params}) {
    const { id } = await params;
    const mainMenuItems = getMainMenuItems(id);

    return <div>
        <Header/>
        <StudentNavigationBar categories={mainMenuItems}/>

        <main> {children}</main>
    </div>
}