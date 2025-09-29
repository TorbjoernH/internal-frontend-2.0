import Header from "./(global)/components/Header";
import { SampleStudents } from "./(global)/store/SampleStudents";
import StudentRow from "./homeComponents/StudentRow";

export default function Home() {
  const sampleStudent = SampleStudents;

  return (
    <>
      <Header />
      <main className="bg-offblack-secondary grid w-full justify-self-center p-1rem gap-0.5rem">
        <section className="grid grid-cols-[4fr_1fr_1fr] gap-x-0.5rem">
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
        </section>
        <table className=" gap-x-0.5rem">
          <thead className="grid grid-cols-[4fr_1fr_1fr] grid-rows-1">
            <tr className=" grid grid-cols-subgrid *:col-span-1 ">
              <th>
                <h4 className="bg-white p-0.5rem">ID</h4>
              </th>
              <th>
                <h4 className="bg-white p-0.5rem">NAVN</h4>
              </th>
              <th>
                <h4 className="bg-white p-0.5rem">STATUS</h4>
              </th>
              <th>
                <h4 className="bg-white p-0.5rem">STATUS LØN</h4>
              </th>
            </tr>
          </thead>
        </table>
        <ul>
          {sampleStudent.map((student) => (
            <StudentRow
              key={student.id}
              id={student.id}
              name={student.name}
              status={student.status}
              salaryStatus={student.salaryStatus}
            />
          ))}
        </ul>
      </main>
    </>
  );
}
