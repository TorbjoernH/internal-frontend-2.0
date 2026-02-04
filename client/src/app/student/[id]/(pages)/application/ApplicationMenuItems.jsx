export const getApplicationMenuItems = (id) => [
    {name: "general", title: "General", path: `/student/${id}/application/general`},
    {name: "experience", title: "Erhvervserfaring", path: `/student/${id}/application/experience`},
    {name: "education", title: "Uddannelse", path: `/student/${id}/application/education`},
    {name: "personalityInfo", title: "Personligsinformationer", path: `/student/${id}/application/personalityInfo`}
]

return getApplicationMenuItems;