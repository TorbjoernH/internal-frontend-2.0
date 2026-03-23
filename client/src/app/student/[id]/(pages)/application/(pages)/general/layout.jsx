import ApplicationInitializer from "../../../../_initializers/Application/ApplicationInitializer";

export default async function ApplicationLayout({ children, params}) {
  const { id } = await params;

  return (
    <ApplicationInitializer studentId={id}>
        {children}
    </ApplicationInitializer>  
  );
}