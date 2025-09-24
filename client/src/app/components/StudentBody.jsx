import StudentRow from "./StudentRow";

const students = [
    {
        id: 0,
        name: "Helt Stor Bjørn Ad",
        status: "ANSØGT",
        salaryStatus: "IGANGVÆRENDE"        
    },
    {
        id: 1,
        name: "Navn nummer 2",
        status: "AFVIST",
        salaryStatus: "N/A"        
    },
    {
        id: 2,
        name: "Daniel?",
        status: "SAMTALE",
        salaryStatus: "N/A"    
    }
];


const StudentBody = () => {
    return ( 
        <div className="bg-offblack-secondary grid w-full justify-self-center p-1rem gap-0.5rem" >
            <div className="grid grid-cols-[4fr_1fr_1fr] gap-x-0.5rem">
                <input type="search" placeholder="SØG EFTER STUDERENDE" className="bg-white bord"/>
                <select className="bg-white bord">
                    <option>STATUS</option>
                    <option>STATUS LØN</option>
                </select>
                <button className="bg-white hover:bg-offwhite-primary hover:cursor-pointer">+</button>
            </div>

            <div className="grid grid-cols-[1fr_7fr_2fr_2fr] gap-x-0.5rem">
                <h4 className="bg-white p-0.5rem">ID</h4>
                <h4 className="bg-white p-0.5rem">NAVN</h4>
                <h4 className="bg-white p-0.5rem">STATUS</h4>
                <h4 className="bg-white p-0.5rem">STATUS LØN</h4>
            </div>

            {students.map((student) => (
                <StudentRow key={student.id} id={student.id} name={student.name} status={student.status} salaryStatus={student.salaryStatus}/>
            ))}
        </div>
    );
}

export default StudentBody;