import InfoInitializer from "../../_initializers/InfoInitializer";

export default async function InfoLayout({ children}) {
  return (
    <InfoInitializer>
        {children}
    </InfoInitializer>
  );
}