import { SkillCategories } from "./SkillCategories";
import { DanishSkillCategoryTitles } from "./SkillCategories";



class Skill {
    constructor(label, rating, tags, skillGroup) {
        this.label = label;
        this.rating = rating;
        this.tags = tags;
        this.skillGroup = skillGroup
    }
}

export const SampleSkills = [];

SkillCategories.forEach((category, index) => {
    for (let i = 1; i <= 5; i++) {
        SampleSkills.push({
            label: `${DanishSkillCategoryTitles[index]} ${i}`,
            rating: 3,
            tags: [category],
            skillGroup: category
        });
    }

});



