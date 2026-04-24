// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useSkillStore } from "@/app/(global)/store/useSkillStore";

// Import API function that will be mocked to isolate store logic from real network calls.
import { saveSkills as saveSkillsApi } from "@/lib/api/skills";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock API module to prevent real HTTP calls and allow assertion of interactions.
jest.mock("@/lib/api/skills", () => ({
    saveSkills: jest.fn(),
}));
// Test setup end.

// Test suite for the skill store logic.
describe("useSkillStore", () => {

    // Baseline state used to reset the store before each test.
    const initialState = {
        activeSkills: [],
        suggestedSkills: [],
        unsaved: false,
        isInitialized: false,
    };

    // Ensure each test runs in isolation with a clean store and no leftover mocks.
    beforeEach(() => {
        sessionStorage.clear();                 // Clear persisted state between tests.
        jest.clearAllMocks();                   // Reset all mock call history and implementations.
        useSkillStore.setState(initialState);   // Manually reset Zustand store state.
    });

    // Test 1; initialize:
    test("initialize sets skills only once", () => {
        const skills = [{ id: 1, label: "JS" }];

        // First initialization should populate state and mark store as initialized.
        useSkillStore.getState().initialize(skills);

        // https://jestjs.io/docs/expect#expect
        // https://jestjs.io/docs/expect#toequalvalue
        // https://jestjs.io/docs/expect#tobevalue
        expect(useSkillStore.getState().activeSkills).toEqual(skills);
        expect(useSkillStore.getState().isInitialized).toBe(true);

        // Second initialization attempt should be ignored.
        useSkillStore.getState().initialize([]);

        // State should remain unchanged after second call.
        expect(useSkillStore.getState().activeSkills).toEqual(skills);
    });

    // Test 2; addSkill:
    test("addSkill adds new skill and sets unsaved", () => {
        const skill = { id: 1, label: "React" };

        // Add a new skill to the active list.
        useSkillStore.getState().addSkill(skill);

        const state = useSkillStore.getState();

        // Verify skill was added.
        expect(state.activeSkills.length).toBe(1);
        expect(state.activeSkills[0]).toEqual(skill);

        // Verify store is marked as having unsaved changes.
        expect(state.unsaved).toBe(true);
    });

    // Test 3; addSkill prevents duplicates:
    test("addSkill does not add duplicate label", () => {
        const skill = { id: 1, label: "React" };

        // Pre-populate store with a skill.
        useSkillStore.setState({
            activeSkills: [skill],
        });

        // Attempt to add another skill with the same label.
        useSkillStore.getState().addSkill({ id: 2, label: "React" });

        const state = useSkillStore.getState();

        // Verify duplicate was not added.
        expect(state.activeSkills.length).toBe(1);
    });

    // Test 4; removeSkill:
    test("removeSkill removes by id", () => {
        useSkillStore.setState({
            activeSkills: [
                { id: 1, label: "JS" },
                { id: 2, label: "React" },
            ],
        });

        // Remove skill by id.
        useSkillStore.getState().removeSkill(1);

        const state = useSkillStore.getState();

        // Verify correct item was removed.
        expect(state.activeSkills.length).toBe(1);
        expect(state.activeSkills[0].id).toBe(2);

        // Verify store is marked as having unsaved changes.
        expect(state.unsaved).toBe(true);
    });

    // Test 5; saveSkills:
    test("saveSkills calls API and resets unsaved", async () => {
        useSkillStore.setState({
            activeSkills: [{ id: 1, label: "JS" }],
            unsaved: true,
        });

        // Mock successful API response.
        saveSkillsApi.mockResolvedValueOnce(undefined);

        // Trigger save action.
        await useSkillStore.getState().saveSkills("student-123");

        // Verify API was called with expected payload.
        expect(saveSkillsApi).toHaveBeenCalledWith(
            "student-123",
            {
                skills: [{ id: 1, label: "JS" }],
            }
        );

        // Verify unsaved flag is reset after successful save.
        expect(useSkillStore.getState().unsaved).toBe(false);
    });

    // Test 6; setUnsaved:
    test("setUnsaved manually updates state", () => {
        // Manually toggle unsaved flag.
        useSkillStore.getState().setUnsaved(true);
        
        // Verify state update.
        expect(useSkillStore.getState().unsaved).toBe(true);
    });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.