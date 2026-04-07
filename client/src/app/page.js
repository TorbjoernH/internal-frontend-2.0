import { fetchAllStudents } from "@/lib/api/student";
import Header from "./(global)/components/Header";
import { SampleStudents } from "./(global)/store/SampleStudents";
import StudentRow from "./homeComponents/StudentRow";

export default async function Home() {
  const sampleStudent = SampleStudents;
  const students = await fetchAllStudents();
  
  return (
    <main>
      <Header />
      <div className="bg-offblack-secondary grid w-full justify-self-center p-1rem gap-0.5rem">
        <div className="grid grid-cols-[4fr_1fr_1fr] gap-x-0.5rem">
          <input
            type="search"
            placeholder="SØG EFTER STUDERENDE"
            className="bg-white bord"
          />
          <select className="bg-white bord">
            <option>STATUS</option>
            <option>STATUS LØN</option>
          </select>
          <button className="bg-white hover:bg-offwhite-primary hover:cursor-pointer">
            +
          </button>
        </div>

        <div className="grid grid-cols-[1fr_7fr_2fr_2fr] gap-x-0.5rem">
          <h4 className="bg-white p-0.5rem">ID</h4>
          <h4 className="bg-white p-0.5rem">NAVN</h4>
          <h4 className="bg-white p-0.5rem">STATUS</h4>
          <h4 className="bg-white p-0.5rem">STATUS LØN</h4>
        </div>

        {students.map((student) => (
          <StudentRow
            key={student.id}
            id={student.id}
            number={student.studentNumber}
            name={`${student.firstName} ${student.lastName}`}
            status={student.status}
            salaryStatus={student.salaryStatus}
          />
        ))}
      </div>
    </main>
  );
}
