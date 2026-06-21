export const getMainMenuItems = (id) => [
    { name: "info", title: "Information", path: `/student/${id}/information/standardInfo` },
    { name: "application", title: "Ansøgning", path: `/student/${id}/application/general` },
    { name: "skills", title: "Kompetencer", path: `/student/${id}/skills/currentSkills` },
    { name: "hours", title: "Timer", path: `/student/${id}/hours/overview` },
    { name: "documents", title: "Dokumenter", path: `/student/${id}/documents` }
]

//This one here. Remember the ; in the above function.
return getMainMenuItems;