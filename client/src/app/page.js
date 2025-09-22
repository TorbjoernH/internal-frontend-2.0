import Image from "next/image";
import StudentInfo from "./(student)/components/studentinfo/StudentInfo";
import StudentBody from "./components/StudentBody";
import Header from "./(global)/components/Header";

export default function Home() {

  return (
    <main>
      <Header/>
      <StudentBody />
      
    </main>
    
  );
}
