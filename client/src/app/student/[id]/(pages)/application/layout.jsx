import ApplicationInitializer from "../../_initializers/ApplicationInitializer";

export default async function ApplicationLayout({ children}) {
  return (
    <ApplicationInitializer>
        {children}
    </ApplicationInitializer>  
  );
}