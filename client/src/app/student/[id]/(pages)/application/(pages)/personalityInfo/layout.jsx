import PersonalityInitializer from "@/app/student/[id]/_initializers/Application/PersonalityInitializer";

export default async function ({ children, params }) {
    const { id } = await params;

    return (
        <PersonalityInitializer studentId={id}>
            {children}
        </PersonalityInitializer>
    );
}