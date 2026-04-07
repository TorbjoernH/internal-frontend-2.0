import { create } from "zustand";
import { persist, createJSONStorage} from "zustand/middleware"
import { saveSkills } from "@/lib/api/skills";

export const useSkillStore = create(
        persist(
            (set, get) => ({
                activeSkills: [],
                suggestedSkills: [],
                unsaved: false,
                isInitialized: false,

                initialize: (savedSkills) => {
                    
                    if (get().isInitialized) return;

                    set({
                        activeSkills: savedSkills,
                        unsaved: false,
                        isInitialized: true,
                    });
                },

                addSkill: (skill) => {
                    console.log(skill);
                    const active = get().activeSkills;

                    if (active.some((s) => s.label === skill.label)) return;
                    
                    set((state) => ({
                        activeSkills: [...state.activeSkills, skill],
                        unsaved: true,
                    }));
                },
                
                
                removeSkill: (label) => {
                    set((state) => ({
                        activeSkills: state.activeSkills.filter((s) => s.label !== label),
                        unsaved: true,
                    }));
                },

                saveSkills: async (studentId) => {
                    console.log(get().activeSkills);
                    await saveSkills(studentId, get().activeSkills)
                    set({
                        unsaved: false
                    })
                },
                

                setUnsaved: (value) => set({ unsaved: value}),
            }),
            {
                name: `skill-session`,
                storage: createJSONStorage(() => sessionStorage),

                partialize: (state) => ({
                    [`skills`]: {
                        activeSkills: state.activeSkills,
                        suggestedSkills: state.suggestedSkills,
                    },
                }),
            }
        )
    );
