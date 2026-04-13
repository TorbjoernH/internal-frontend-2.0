import ExperienceInitializer from "@/app/student/[id]/_initializers/Application/ExperienceInitializer";

export default async function ExperienceLayout({ children, params }) {
    const { id } = await params;
    
    return (
        <ExperienceInitializer studentId={id}>
           {children}
        </ExperienceInitializer>
    );
}