"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import InputField from "@/app/(global)/components/InputField";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";



const NotesForm = ({sideMenuItems}) => {       
    const information = useInfoStore(state => state.information);
    const updateInfo = useInfoStore(state => state.updateInfo);
    const saveInfo = useInfoStore(state => state.saveInfo);
    const saved = !useInfoStore(state => state.unsaved);
    const studentId = useStudentStore(state => state.studentId);

    const handleChange = (id, value) => {
        updateInfo( "generalInfo", "note", value );
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveInfo(studentId);
    }
    
    return <div className="fullbleed">
        <form className="grid grid-cols-6 p-1.5rem h-2/4" >
            <InputField type={"textarea"} id={"generalInfo.note"} title={"Noter"} placeholder={"Noter"} size={"xl"} value={information.generalInfo.note} onChange={handleChange}/>
        </form>
    
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
    
}

export default NotesForm;