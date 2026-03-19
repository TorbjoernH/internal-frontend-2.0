import ApplicationInitializer from "../../_initializers/ApplicationInitializer";

export default async function ApplicationLayout({ children, params}) {
  const { id } = await params;

  return (
    <ApplicationInitializer>
        {children}
    </ApplicationInitializer>  
  );
}