// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useStudentStore } from "@/app/(global)/store/useStudentStore";

// Import API function to be mocked to isolate store logic from real network calls.
import { removeStudent as removeStudentApi } from "@/lib/api/student";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock API module to prevent real HTTP calls and allow interaction assertions.
jest.mock("@/lib/api/student", () => ({
    removeStudent: jest.fn(),
}));
// Test setup end.

// Test suite for the student store logic.
describe("useStudentStore", () => {

    // Baseline state used to reset the store before each test.
    const initialState = {
        studentNumber: null,
        studentId: null,
        studentName: "",
        student: {},
        isInitialized: false,
    };

    // Ensure each test runs in isolation with clean state and mocks.
    beforeEach(() => {
        sessionStorage.clear();                 // Clear persisted state between tests.
        jest.clearAllMocks();                   // Reset all mock call history and implementations.
        useStudentStore.setState(initialState); // Manually reset Zustand store state.
    });

    // Test 1; initialize:
    test("initialize sets student data once", () => {
        const input = {
            id: "123",
            studentNumber: "s123",
            firstName: "John",
        };

        // First initialization populates derived state fields and marks store as initialized.
        useStudentStore.getState().initialize(input);

        const state = useStudentStore.getState();

        // https://jestjs.io/docs/expect#expect
        // https://jestjs.io/docs/expect#tobevalue
        // https://jestjs.io/docs/expect#toequalvalue
        expect(state.studentId).toBe("123");
        expect(state.studentNumber).toBe("s123");
        expect(state.studentName).toBe("John");
        expect(state.student).toEqual(input);
        expect(state.isInitialized).toBe(true);

        // Second initialization attempt should be ignored to prevent overwriting existing data.
        useStudentStore.getState().initialize({ id: "999" });

        expect(useStudentStore.getState().studentId).toBe("123");
    });

    // Test 2; removeStudent when user CONFIRMS:
    test("removeStudent calls API when confirmed", async () => {
        // Mock confirm dialog -> simulate user clicking "OK".
        window.confirm = jest.fn(() => true);
    
        useStudentStore.setState({
            studentId: "student-123",
        });
    
        // Mock successful API response.
        removeStudentApi.mockResolvedValueOnce(undefined);
    
        // Trigger removal action.
        await useStudentStore.getState().removeStudent();
    
        // Verify user confirmation was requested.
        expect(window.confirm).toHaveBeenCalled();
    
        // Verify API was called with correct student ID.
        expect(removeStudentApi).toHaveBeenCalledWith("student-123");
    });

    // Test 3; removeStudent when user CANCELS:
    test("removeStudent does NOT call API when cancelled", async () => {
        // Mock confirm dialog -> simulate user clicking "Cancel".
        window.confirm = jest.fn(() => false);
        
        useStudentStore.setState({
            studentId: "student-123",
        });
      
        // Trigger removal action.
        await useStudentStore.getState().removeStudent();
      
        // Verify confirmation dialog was shown.
        expect(window.confirm).toHaveBeenCalled();
      
        // Verify API is NOT called when user cancels.
        expect(removeStudentApi).not.toHaveBeenCalled();
    });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.