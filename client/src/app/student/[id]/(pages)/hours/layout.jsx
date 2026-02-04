import HoursWrapper from "./HoursWrapper";

export default async function HoursLayout({ children, params }) {
    const {id} = await params;
  return (
    <HoursWrapper userId={id}>
      {children}
    </HoursWrapper>
  );
}