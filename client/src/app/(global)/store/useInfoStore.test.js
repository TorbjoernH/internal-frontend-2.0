// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useInfoStore } from "@/app/(global)/store/useInfoStore";

// Import API function that will be mocked to isolate store logic from real network calls.
import { saveInformation as saveInformationApi } from "@/lib/api/information";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock API module to prevent real HTTP calls and allow assertion of interactions.
jest.mock("@/lib/api/information", () => ({
  saveInformation: jest.fn(),
}));
// Test setup end.

// Test suite for the information store logic.
describe("useInfoStore", () => {

  // Baseline state used to reset the store before each test.
  const initialState = {
    information: {
      generalInfo: {
        firstName: "",
        lastName: "",
        email: "",
        birthday: "",
        gender: null,
        phoneNumber: "",
        note: ""
      },
      address: {
        street: "",
        city: "",
        zip: 0,
        homeCity: "",
        homeCityAddress: "",
        homeCityZip: 0
      },
      transport: {
        hasCar: false,
        transportRange: 0,
      },
      education: {
        id: null,
        nameOfEducation: "",
        semester: 0,
        currentEducation: null
      }
    },
    isInitialized: false,
    unsaved: false,
  };

  // Ensure each test runs in isolation with a clean store and no leftover mocks.
  beforeEach(() => {
    sessionStorage.clear();               // Clear persisted state between tests.
    jest.clearAllMocks();                 // Reset all mock call history and implementations.
    useInfoStore.setState(initialState);  // Manually reset Zustand store state.
  });

  // Test 1; initialize:
  test("initialize sets information only once", () => {
    const input = {
      generalInfo: { firstName: "John" },
    };

    // First initialization should populate state and mark store as initialized.
    useInfoStore.getState().initialize(input);

    // https://jestjs.io/docs/expect#expect
    // https://jestjs.io/docs/expect#toequalvalue
    // https://jestjs.io/docs/expect#tobevalue
    expect(useInfoStore.getState().information).toEqual(input);
    expect(useInfoStore.getState().isInitialized).toBe(true);

    // Second initialization attempt should be ignored to prevent overwriting existing state.
    useInfoStore.getState().initialize({ generalInfo: { firstName: "Jane" } });

    // State should remain unchanged after second call.
    expect(useInfoStore.getState().information).toEqual(input);
  });

  // Test 2; updateInfo:
  test("updateInfo updates nested field and sets unsaved", () => {
    // Update a specific field within a nested section.
    useInfoStore
      .getState()
      .updateInfo("generalInfo", "firstName", "Alice");

    const state = useInfoStore.getState();

    // Verify the specific field was updated.
    expect(state.information.generalInfo.firstName)
      .toBe("Alice");

    // Verify the store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 3; updateInfo does not overwrite other fields:
  test("updateInfo preserves other fields in section", () => {
    // Seed state with multiple fields in the same section.
    useInfoStore.setState({
      information: {
        ...initialState.information,
        generalInfo: {
          firstName: "John",
          lastName: "Doe",
        },
      },
    });

    // Update only one field.
    useInfoStore
      .getState()
      .updateInfo("generalInfo", "firstName", "Alice");

    const state = useInfoStore.getState();

    // Verify targeted field is updated.
    expect(state.information.generalInfo.firstName).toBe("Alice");

    // Verify other fields in the same object remain untouched.
    expect(state.information.generalInfo.lastName).toBe("Doe");
  });

  // Test 4; saveInfo:
  test("saveInfo calls API and resets unsaved", async () => {
    // Prepare store with data and mark it as having unsaved changes.
    useInfoStore.setState({
      information: { test: "data" },
      unsaved: true,
    });

    // Mock successful API response.
    saveInformationApi.mockResolvedValueOnce(undefined);

    // Trigger save action.
    await useInfoStore.getState().saveInfo("student-123");

    // Verify API was called with expected payload.
    expect(saveInformationApi).toHaveBeenCalledWith(
      "student-123",
      { test: "data" }
    );

    // Verify unsaved flag is reset after successful save.
    expect(useInfoStore.getState().unsaved).toBe(false);
  });

  // Test 5; setunsaved:
  test("setunsaved updates unsaved state", () => {
    // Explicitly toggle unsaved flag.
    useInfoStore.getState().setunsaved(true);

    // Verify state reflects the change.
    expect(useInfoStore.getState().unsaved).toBe(true);
  });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.