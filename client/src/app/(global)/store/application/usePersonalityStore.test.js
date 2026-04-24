// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { usePersonalityStore } from "@/app/(global)/store/application/usePersonalityStore";

// Import API function that will be mocked to isolate store logic from real network calls.
import { savePersonality as savePersonalityApi } from "@/lib/api/application";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock API module to prevent real HTTP calls and allow assertion of interactions.
jest.mock("@/lib/api/application", () => ({
  savePersonality: jest.fn(),
}));
// Test setup end.

// Test suite for the personality store logic.
describe("usePersonalityStore", () => {

  // Baseline state used to reset the store before each test.
  const initialState = {
    personality: {
      workPlaceOffer: "",
      workPreference: "",
      additionalInfo: ""
    },
    unsaved: false,
    isInitialized: false,
  };

  // Ensure each test runs in isolation with a clean store and no leftover mocks.
  beforeEach(() => {
    sessionStorage.clear();                     // Clear persisted state between tests.
    jest.clearAllMocks();                       // Reset all mock call history and implementations.
    usePersonalityStore.setState(initialState); // Manually reset Zustand store state.
  });

  // Test 1; initialize:
  test("initialize sets personality only once", () => {
    const input = {
      workPlaceOffer: "Remote",
      workPreference: "Flexible",
      additionalInfo: "None",
    };

    // First initialization should populate state and mark store as initialized.
    usePersonalityStore.getState().initialize(input);

    // https://jestjs.io/docs/expect#expect
    // https://jestjs.io/docs/expect#toequalvalue
    expect(usePersonalityStore.getState().personality)
      .toEqual(input);

    // https://jestjs.io/docs/expect#tobevalue
    expect(usePersonalityStore.getState().isInitialized)
      .toBe(true);

    // Second initialization should be ignored to prevent overwriting existing state.
    const newInput = {
      workPlaceOffer: "Office",
    };

    usePersonalityStore.getState().initialize(newInput);

    // State should remain unchanged after second call.
    expect(usePersonalityStore.getState().personality)
      .toEqual(input);
  });

  // Test 2; updatePersonality:
  test("updatePersonality updates field and sets unsaved", () => {
    // Update a specific field in the personality slice.
    usePersonalityStore
      .getState()
      .updatePersonality("workPreference", "Remote");

    const state = usePersonalityStore.getState();

    // Verify the field was updated correctly.
    expect(state.personality.workPreference)
      .toBe("Remote");

    // Verify that the store is marked as having unsaved changes.
    expect(state.unsaved)
      .toBe(true);
  });

  // Test 3; savePersonality:
  test("savePersonality calls API and resets unsaved", async () => {
    // Prepare store with data and mark it as having unsaved changes.
    usePersonalityStore.setState({
      personality: {
        workPlaceOffer: "Remote",
        workPreference: "Flexible",
        additionalInfo: "Info",
      },
      unsaved: true,
    });

    // Mock successful API response.
    savePersonalityApi.mockResolvedValueOnce(undefined);

    // Trigger save action.
    await usePersonalityStore
      .getState()
      .savePersonality("student-123");

    // Verify API was called with expected payload.
    expect(savePersonalityApi).toHaveBeenCalledWith(
      "student-123",
      {
        workPlaceOffer: "Remote",
        workPreference: "Flexible",
        additionalInfo: "Info",
      }
    );

    // Verify unsaved flag is reset after successful save.
    expect(usePersonalityStore.getState().unsaved)
      .toBe(false);
  });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.