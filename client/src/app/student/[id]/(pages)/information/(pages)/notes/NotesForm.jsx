"use client"

import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { getInformationMenuItem } from "../../InformationMenuItem";
import InputField from "@/app/(global)/components/InputField";
import { useState } from "react";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";



const NotesForm = ({sideMenuItems}) => {    
    // const [formData, setFormData] = useState({
    //     notes: ""
    // });
    
    // const [saved, setSaved] = useState(true);
    
    const information = useInfoStore(state => state.information);
    const updateInfo = useInfoStore(state => state.updateInfo);
    const saveInfo = useInfoStore(state => state.saveInfo);
    const saved = !useInfoStore(state => state.unsaved);

    const handleChange = (id, value) => {
        updateInfo({ ...information, [id]: value });
    }
    
    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveInfo();
    }
    
    return <div className="fullbleed">
        <form className="grid grid-cols-6 p-1.5rem h-2/4" >
            <InputField type={"textarea"} id={"notes"} title={"Noter"} placeholder={"Noter"} size={"xl"} value={information.notes} onChange={handleChange}/>
        </form>
    
        <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} onClick={handleSubmit}/>
    </div>
    
}

export default NotesForm;