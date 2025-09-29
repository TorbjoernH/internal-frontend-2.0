"use client";

import { useRouter } from "next/navigation";


const StudentRow = (props) => {

    const router = useRouter();

    return ( 
        <div className="grid grid-cols-[1fr_7fr_2fr_2fr] gap-x-0.5rem"
            onClick={() => window.open(`/student/${props.id}`, "_blank", "noopener,noreferrer")}
        >
            <h4 className="bg-white p-0.5rem ">{props.id}</h4>
            <h4 className="bg-white p-0.5rem">{props.name}</h4>
            <h4 className="bg-white p-0.5rem">{props.status}</h4>
            <h4 className="bg-white p-0.5rem">{props.salaryStatus}</h4>
        </div>
     );
}


export default StudentRow;