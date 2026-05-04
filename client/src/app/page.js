import { fetchAllStudents } from "@/lib/api/student";
import Header from "./(global)/components/Header";
import HomeControls from "./homeComponents/HomeControls";
import StudentBody from "./homeComponents/StudentBody";


export default async function Home({ searchParams }) {
  const search = searchParams.search ?? "";
  const sortBy = searchParams.sortBy ?? "id";
  const order = searchParams.order ?? "desc";

  const students = await fetchAllStudents();

  const filtered = students.filter(s => checkName(s, search))

  const sorted = [...filtered].sort((a,b) => {
    const sortFn = sortFunctions[sortBy] || sortFunctions.name;
    const result = sortFn(a, b);
    return order === "asc" ? result : -result;
  })

  return (
    <main>
      <Header />
      <div className="bg-offblack-secondary grid w-full justify-self-center p-1rem gap-0.5rem">
        <HomeControls/>

        <StudentBody students={sorted}/>
      </div>
    </main>
  );
}

function checkName(student, query) {
  const name = `${student.firstName.toLocaleLowerCase()} ${student.lastName.toLocaleLowerCase()}`

  return name.includes(query.toLocaleLowerCase())
}

const sortFunctions = {
  name: (a, b) => {
    const nameA = `${a.firstName} ${a.lastName}`;
    const nameB = `${b.firstName} ${b.lastName}`;
    return nameA.localeCompare(nameB);
  },
  id: (a, b) => a.id.localeCompare(b.id)
}