import { create } from "zustand";
import { persist, createJSONStorage} from "zustand/middleware";
import { buildHoursIndex } from "@/app/student/[id]/(pages)/hours/BuildHoursIndex";
import { BuildMonthIndex } from "@/app/student/[id]/(pages)/hours/BuildMonthIndex";

export const useHoursStore = create(
    persist(
        (set, get) => ({
            userId: null,
            hoursIndex: {},
            isInitialized: false,

            initialize: (userId, hours, months) => {
                if (get().isInitialized) return;
                
                const monthIndex = BuildMonthIndex(months);
                const index = buildHoursIndex(hours, monthIndex);

                set(state => ({
                    userId,
                    hoursIndex: {
                        ...state.hoursIndex,
                        [userId]: index,
                    },
                    isInitialized: true,
                }));
            },

            
        }),
        {
            name: `hours`,
            storage: createJSONStorage(() => sessionStorage),

        }
    )
)