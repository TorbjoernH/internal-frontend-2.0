"use client"

import { useStudentStore } from "../store/useStudentStore"
import Header from "./Header";

export default function HeaderClient() {
    const studentName = useStudentStore(state => state.studentName);

    return <Header username={studentName}/>
}