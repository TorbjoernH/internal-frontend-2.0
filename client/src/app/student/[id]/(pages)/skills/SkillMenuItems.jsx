export const getSkillMenuItems = (id) => [
    {name: "addSkill", title: "Tilføj Kompetencer", path: `/student/${id}/skills/addSkill`},
    {name: "personalGeneral", title: "Personlige & Generelle Kompetencer", path: `/student/${id}/skills/personalAndGeneral`},
    {name: "economyAccountingFinance", title: "Økonomi, Regnskab & Finans", path: `/student/${id}/skills/economyAccountingFinance`},
    {name: "personalityInfo", title: "Personlighedsinformationer", path: `/student/${id}/skills/personalityInfo`},
    {name: "programTools", title: "Programmer & Værktøjer", path: `/student/${id}/skills/programTools`},
    {name: "digitizationAi", title: "Digitalisering & AI", path: `/student/${id}/skills/digitizationAi`},
    {name: "marketingFinanceDevelopment", title: "Marketing & Forretningsudvikling", path: `/student/${id}/skills/marketingFinanceDevelopment`},
    {name: "managementOrganizationHr", title: "Ledelse, Organisation, & HR", path: `/student/${id}/skills/managementOrganizationHr`},
    {name: "supplyChainOperationSustainability", title: "Supply Chain, Drift, & Bæredygtighed", path: `/student/${id}/skills/supplyChainOperationSustainability`},
    {name: "languages", title: "Sproglige kompetencer", path: `/student/${id}/skills/languages`}
]

return getSkillMenuItems;