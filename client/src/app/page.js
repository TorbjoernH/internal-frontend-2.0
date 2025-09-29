import Image from "next/image";
import StudentInfo from "./student/(pages)/information/components/StudentInfo";
import StudentBody from "./homeComponents/StudentBody";
import Header from "./(global)/components/Header";

export default function Home() {
  return (
    <main>
      <Header />
      <StudentBody />
    </main>
  );
}
