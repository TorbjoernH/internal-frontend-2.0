export const getSkillMenuItems = (id) => [
    {name: "currentSkills", title: "Nuværende Kompetencer", path: `/student/${id}/skills/currentSkills`},
    {name: "personalGeneral", title: "Personlige & Generelle Kompetencer", path: `/student/${id}/skills/personalGeneral`},
    {name: "economyAccountingFinance", title: "Økonomi, Regnskab & Finans", path: `/student/${id}/skills/economyAccountingFinance`},
    {name: "programsTools", title: "Programmer & Værktøjer", path: `/student/${id}/skills/programsTools`},
    {name: "digitizationAi", title: "Digitalisering & AI", path: `/student/${id}/skills/digitizationAi`},
    {name: "marketingFinanceDevelopment", title: "Marketing & Forretningsudvikling", path: `/student/${id}/skills/marketingFinanceDevelopment`},
    {name: "managementOrganizationHr", title: "Ledelse, Organisation, & HR", path: `/student/${id}/skills/managementOrganizationHr`},
    {name: "supplyChainOperationSustainability", title: "Supply Chain, Drift, & Bæredygtighed", path: `/student/${id}/skills/supplyChainOperationSustainability`},
    {name: "languages", title: "Sproglige kompetencer", path: `/student/${id}/skills/languages`}
]

return getSkillMenuItems;