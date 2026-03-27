import EducationInitializer from "@/app/student/[id]/_initializers/Application/EducationInitializer";

export default async function ExperienceLayout({ children, params }) {
    const { id } = await params;
    
    return (
        <EducationInitializer studentId={id}>
           {children}
        </EducationInitializer>
    );
}