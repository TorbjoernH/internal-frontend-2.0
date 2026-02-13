import HoursInitializer from "../../_initializers/HourInitializer";
import HoursWrapper from "./HoursWrapper";


export default async function HoursLayout({ children, params }) {
    const {id} = await params;
  return (
    <HoursInitializer userId={id}>
      {children}
    </HoursInitializer>
  );
}