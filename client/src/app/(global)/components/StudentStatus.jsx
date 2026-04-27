"use client"

import { StudentStatus } from "../store/Statuses";
import { useStudentStore } from "../store/useStudentStore";


const StudentStatusSelect = () => {
    const statuses = StudentStatus;
    const currentStatus = useStudentStore(state => state.studentStatus);
    const updateStatus = useStudentStore(state => state.updateStatus);


    function handleChange(e) {
        const confirmDelete = window.confirm("Er du sikker på at du vil ændre statussen til " + statuses[Number(e.target.value)] + "?");
        if (confirmDelete) {
            updateStatus(Number(e.target.value));
        }
    }

    return (
        <div className="mt-[50px]">
            <p className="text-textlightblack text-h6size">Status:</p>
            <select value={currentStatus} onChange={handleChange} className="text-h6size border-3 rounded-sm w-full border-textlightblack text-textlightblack hover:border-offblack-secondary hover:text-offblack-secondary" >
                {statuses.map((s, index) => (<option key={s} value={index}>{s}</option>))}
            </select>
        </div>
    )


}

export default StudentStatusSelect