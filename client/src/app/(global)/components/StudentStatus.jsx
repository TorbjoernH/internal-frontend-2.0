"use client"

import { StudentStatus } from "../store/Statuses";
import { useStudentStore } from "../store/useStudentStore";


const StudentStatusSelect = () => {
    const statuses = StudentStatus;
    const currentStatus = useStudentStore(state => state.studentStatus);
    const updateStatus = useStudentStore(state => state.updateStatus);


    function handleChange(e) {
        const confirmDelete = window.confirm("Er du sikker");
        if (confirmDelete) {
            updateStatus(e.target.value)
        }
    }

    return (
        <div className="mt-[50px]">
            <p>Status:</p>
            <select value={currentStatus} onChange={handleChange} className="text-h6size border-3 rounded-sm w-full" >
                {statuses.map((s, index) => (<option key={s} value={index}>{s}</option>))}
            </select>
        </div>
    )


}

export default StudentStatusSelect