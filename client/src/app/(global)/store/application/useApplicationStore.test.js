// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";

// Import API function that will be mocked to isolate store logic from real network calls.
import { saveApplication as saveApplicationApi } from "@/lib/api/application";

// Mock API module to prevent real HTTP calls and allow assertion of interactions.
// // https://jestjs.io/docs/mock-functions#mock-property.
jest.mock("@/lib/api/application", () => ({
  saveApplication: jest.fn(),
  saveEducation: jest.fn(),
  saveExperience: jest.fn(),
  savePersonality: jest.fn(),
}));

// Mock uuid generators to avoid ESM/runtime issues and ensure deterministic IDs in tests.
jest.mock("uuid", () => ({
  v4: jest.fn(() => "mock-uuid"),
}));
jest.mock("uuidv7", () => ({
  uuidv7: jest.fn(() => "mock-uuidv7"),
}));
// Test setup end.

// Test suite for the application store logic.
describe("useApplicationStore", () => {
  
  // Baseline state used to reset the store before each test.
  const initialState = {
    application: {
      motivatedApplication: "",
      status: "",
      linkedInLink: "",
    },
    isInitialized: false,
    unsaved: false,
  };

  // Ensure each test runs in isolation with a clean store and no leftover mocks.
  beforeEach(() => {
    sessionStorage.clear();                     // Clear persisted state between tests.
    jest.clearAllMocks();                       // Reset all mock call history and implementations.
    useApplicationStore.setState(initialState); // Manually reset Zustand store state.
  });

  // Test 1; Initialize:
  test("initialize sets application only once", () => {
    const inputApplication = {
      motivatedApplication: "I am motivated, I think",
      status: "draft",
      linkedInLink: "https://linkedin.com/in/test",
    };

    // First initialization should populate state and mark store as initialized.
    useApplicationStore.getState().initialize(inputApplication);

    // https://jestjs.io/docs/expect#expect
    // https://jestjs.io/docs/expect#toequalvalue
    expect(useApplicationStore.getState().application)
      .toEqual(inputApplication);

    // https://jestjs.io/docs/expect#tobevalue
    expect(useApplicationStore.getState().isInitialized)
      .toBe(true);

    // Second initialization attempt should be ignored to prevent overwriting existing state.
    const newApplication = {
      motivatedApplication: "Changed",
      status: "final",
      linkedInLink: "https://example.com",
    };

    useApplicationStore.getState().initialize(newApplication);

    // State should remain unchanged after second call.
    expect(useApplicationStore.getState().application)
      .toEqual(inputApplication); // unchanged
  });

  // Test 2; updateApplication:
  test("updateApplication updates field and sets unsaved", () => {
    // Update a specific field in the application slice.
    useApplicationStore.getState().updateApplication(
      "status",
      "submitted",
      "application"
    );

    // Verify the field was updated correctly.
    expect(useApplicationStore.getState().application.status)
      .toBe("submitted");

    expect(useApplicationStore.getState().unsaved)
      .toBe(true);
  });

  // Test 3; saveApplication:
  test("saveApplication calls API and resets unsaved", async () => {
    // Prepare store with data and mark it as having unsaved changes.
    useApplicationStore.setState({
      application: {
        motivatedApplication: "Hello world",
        status: "draft",
        linkedInLink: "https://linkedin.com/in/test",
      },
      unsaved: true,
    });

    // Mock successful API response.
    saveApplicationApi.mockResolvedValueOnce(undefined);

    // Trigger save action.
    await useApplicationStore
      .getState()
      .saveApplication("student-123");

    // Verify API was called with expected payload.
    expect(saveApplicationApi).toHaveBeenCalledWith(
      "student-123",
      {
        motivatedApplication: "Hello world",
        status: "draft",
        linkedInLink: "https://linkedin.com/in/test",
      }
    );

    // Verify unsaved flag is reset after successful save.
    expect(useApplicationStore.getState().unsaved)
      .toBe(false);
  });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.