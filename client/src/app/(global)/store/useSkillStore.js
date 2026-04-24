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
                searchQuery: "",
                tagOptions: [],

                initialize: (savedSkills) => {
                    
                    if (get().isInitialized) return;

                    set({
                        activeSkills: savedSkills,
                        unsaved: false,
                        isInitialized: true,
                    });
                },

                addSkill: (skill) => {
                    const active = get().activeSkills;

                    if (active.some((s) => s.label === skill.label)) return;
                    
                    set((state) => ({
                        activeSkills: [...state.activeSkills, skill],
                        unsaved: true,
                    }));
                },
                
                // Should be changed to use id properly skills are properly implemented in the backend
                removeSkill: (label) => {
                    set((state) => ({
                        activeSkills: state.activeSkills.filter((s) => s.label !== label),
                        unsaved: true,
                    }));
                },

                saveSkills: async (studentId) => {
                    const request = {
                        skills: get().activeSkills
                    }
                    
                    await saveSkills(studentId, request)
                    set({
                        unsaved: false
                    })
                },
                
                setUnsaved: (value) => set({ unsaved: value}),
            
                setSearchQuery: (query) => set({ searchQuery: query})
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
