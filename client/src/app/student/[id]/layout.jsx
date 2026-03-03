import Header from "@/app/(global)/components/Header"
import StudentInitializer from "./_initializers/StudentInitializer"


export default function defaultLayout({ children, params }) {

    const { id } = params;

    return <>
        <Header username={"test"}/>
        <StudentInitializer studentId={id}>
            {children}
        </StudentInitializer>
    </>
}