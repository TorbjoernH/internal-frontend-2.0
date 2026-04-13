import InfoInitializer from "../../_initializers/InfoInitializer";

export default async function InfoLayout({ children, params }) {
  const { id } = await params;

  return (
    <InfoInitializer studentId={id}>
        {children}
    </InfoInitializer>
  );
}