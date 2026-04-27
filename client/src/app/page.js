import { fetchAllStudents } from "@/lib/api/student";
import Header from "./(global)/components/Header";
import { SampleStudents } from "./(global)/store/SampleStudents";
import StudentRow from "./homeComponents/StudentRow";
import HomeControls from "./homeComponents/HomeControls";
import StudentBody from "./homeComponents/StudentBody";

export default async function Home() {

  const students = await fetchAllStudents();

  return (
    <main>
      <Header />
      <div className="bg-offblack-secondary grid w-full justify-self-center p-1rem gap-0.5rem">
        <HomeControls/>

        <StudentBody students={students}/>
      </div>
    </main>
  );
}
