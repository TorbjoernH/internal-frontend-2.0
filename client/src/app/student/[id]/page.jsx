import Header from "@/app/(global)/components/Header"
import StudentInfo from "../components/studentinfo/StudentInfo"
import Application from "../components/application/Application"
import NavigationBar from "../components/NavigationBar"

const categories = [
    {name: "info", title: "Information", component: <StudentInfo/>},
    {name: "application", title: "Ansøgning", component: <Application/>},
    {name: "skills", title: "Kompetencer", component: <p>Intet her endnu</p>},
    {name: "hours", title: "Timer", component: <p>Intet her endnu</p>},
    {name: "documents", title: "Dokumenter", component: <p>Intet her endnu</p>}
]

export default function StudentPage({ params }) {
    return (
        <main>
            <Header/>
            <NavigationBar categories={categories}/>
        </main>
    )
}