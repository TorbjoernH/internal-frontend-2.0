// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useHoursStore } from "@/app/(global)/store/useHoursStore";

// Import helper functions that will be mocked to isolate store logic.
import { buildHoursIndex } from "@/app/student/[id]/(pages)/hours/BuildHoursIndex";
import { BuildMonthIndex } from "@/app/student/[id]/(pages)/hours/BuildMonthIndex";
import { extractMonths } from "@/app/student/[id]/(pages)/hours/ExtractMonths";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock helper modules to control their output and verify interactions.
jest.mock("@/app/student/[id]/(pages)/hours/BuildHoursIndex", () => ({
    buildHoursIndex: jest.fn(),
}));

jest.mock("@/app/student/[id]/(pages)/hours/BuildMonthIndex", () => ({
    BuildMonthIndex: jest.fn(),
}));

jest.mock("@/app/student/[id]/(pages)/hours/ExtractMonths", () => ({
    extractMonths: jest.fn(),
}));
// Test setup end.

// Test suite for the hours store logic.
describe("useHoursStore", () => {

    // Baseline state used to reset the store before each test.
    const initialState = {
        hoursIndex: {},
        isInitialized: false,
        unsaved: false,
    };
  
    // Ensure each test runs in isolation with a clean store and no leftover mocks.
    beforeEach(() => {
        sessionStorage.clear();                 // Clear persisted state between tests.
        jest.clearAllMocks();                   // Reset all mock call history and implementations.
        useHoursStore.setState(initialState);   // Manually reset Zustand store state.
    });
  
    // Test 1; initialize:
    test("initialize builds index and sets state", () => {
        const mockHours = [{ id: 1 }];
    
        // Mock helper outputs to control how the index is constructed.
        extractMonths.mockReturnValue(["Jan"]);
        BuildMonthIndex.mockReturnValue({ Jan: {} });
        buildHoursIndex.mockReturnValue({ 2024: { Jan: { status: "open" } } });
    
        // Trigger initialization logic.
        useHoursStore.getState().initialize(mockHours);
    
        // Verify helper functions are called with correct inputs.
        // https://jestjs.io/docs/expect#expect
        expect(extractMonths).toHaveBeenCalledWith(mockHours);
        expect(BuildMonthIndex).toHaveBeenCalledWith(["Jan"]);
        expect(buildHoursIndex).toHaveBeenCalledWith(
            mockHours,
            { Jan: {} }
        );
    
        const state = useHoursStore.getState();
    
        // Verify derived state is stored correctly.
        // https://jestjs.io/docs/expect#toequalvalue
        expect(state.hoursIndex).toEqual({
            2024: { Jan: { status: "open" } },
        });
    
        // Verify store is marked as initialized.
        // https://jestjs.io/docs/expect#tobevalue
        expect(state.isInitialized).toBe(true);
    });
  
    // Test 2; initialize only runs once:
    test("initialize does nothing if already initialized", () => {
        // Simulate already-initialized store.
        useHoursStore.setState({ isInitialized: true });
        
        // Attempt to initialize again.
        useHoursStore.getState().initialize([]);
        
        // Helper functions should not be called again.
        expect(extractMonths).not.toHaveBeenCalled();
    });
  
    // Test 3; setUnsaved:
    test("setunsaved updates unsaved state", () => {
        // Explicitly toggle unsaved flag.
        useHoursStore.getState().setunsaved(true);
        
        // Verify state update.
        expect(useHoursStore.getState().unsaved).toBe(true);
    });
  
    // Test 4; setMonthStatus:
    test("setMonthStatus updates nested status and sets unsaved", () => {
        // Seed store with nested structure.
        useHoursStore.setState({
            hoursIndex: {
                2024: {
                    Jan: { status: "open" },
                },
            },
        });
    
        // Update a specific month status.
        useHoursStore
            .getState()
            .setMonthStatus(2024, "Jan", "closed");
        
        const state = useHoursStore.getState();
        
        // Verify nested value is updated correctly.
        expect(state.hoursIndex[2024]["Jan"].status)
        .toBe("closed");
        
        // Verify change marks store as unsaved.
        expect(state.unsaved).toBe(true);
    });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.