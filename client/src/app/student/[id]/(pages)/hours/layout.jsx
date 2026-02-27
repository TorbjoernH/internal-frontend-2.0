import HoursInitializer from "../../_initializers/HourInitializer";

export default async function HoursLayout({ children, params }) {
    const {id} = await params;
  return (
    <HoursInitializer userId={id}>
      {children}
    </HoursInitializer>
  );
}