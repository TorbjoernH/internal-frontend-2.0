import SkillInitializer from "../../_initializers/SkillInitializer";

export default async function SkillLayout({ children, params }) {
    const {id} = await params;
  return (
    <SkillInitializer userId={id}>
      {children}
    </SkillInitializer>
  );
}