import StandardInfoForm from "./StandardInfoForm";

export default function StandardInfo({ params }) {


  return (
    <main className="grid grid-cols-subgrid border-dotted border-2">
      <StandardInfoForm/>
      {/* <StudentNavigationBar categories={sideMenuItems} sidebar={true}/> */}
    </main>
  );
}
