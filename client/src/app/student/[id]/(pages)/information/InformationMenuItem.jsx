export const getInformationMenuItem = (id) => [
    {name: "standardInfo", title: "Standard Information", path: `/student/${id}/information/standardInfo`},
    {name: "notes", title: "Noter", path: `/student/${id}/information/notes`},
    {name: "loginInfo", title: "Login Information", path: `/student/${id}/information/loginInfo`},
    {name: "removeStudent", title: "Fjern Studenten", path: `/student/${id}/information/removeStudent`}
]

return getInformationMenuItem;