
import Header from "@/app/(global)/components/Header"
import StudentInitializer from "./_initializers/StudentInitializer"

import HeaderClient from "@/app/(global)/components/HeaderClient";

export default async function defaultLayout({ children, params }) {
    const { id } = await params;


    return <>
        <HeaderClient/>
        <StudentInitializer studentId={id}>
            {children}
        </StudentInitializer>
    </>
}