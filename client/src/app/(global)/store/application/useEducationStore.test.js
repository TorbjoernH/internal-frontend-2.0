// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useEducationStore } from "@/app/(global)/store/application/useEducationStore";

// Import API function that will be mocked to isolate store logic from real network calls.
import { saveEducation as saveEducationApi } from "@/lib/api/application";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock API module to prevent real HTTP calls and allow assertion of interactions.
jest.mock("@/lib/api/application", () => ({
  saveEducation: jest.fn(),
}));

// Mock uuid generator to avoid ESM/runtime issues and ensure deterministic IDs in tests.
jest.mock("uuidv7", () => ({
  uuidv7: jest.fn(() => "mock-uuid"),
}));
// Test setup end.

// Test suite for the education store logic.
describe("useEducationStore", () => {

  // Baseline state used to reset the store before each test.
  const initialState = {
    educations: [
      {
        id: "test-id",
        nameOfEducation: "",
        institution: "",
        semester: "",
        level: "",
        startDate: "",
        endDate: "",
        otherInformation: "",
        currentEducation: false,
      },
    ],
    isInitialized: false,
    unsaved: false,
  };

  // Ensure each test runs in isolation with a clean store and no leftover mocks.
  beforeEach(() => {
    sessionStorage.clear();                   // Clear persisted state between tests.
    jest.clearAllMocks();                     // Reset all mock call history and implementations.
    useEducationStore.setState(initialState); // Manually reset Zustand store state.
  });

  // Test 1; initialize:
  test("initialize sets education only once", () => {
    const input = [
      {
        id: "1",
        nameOfEducation: "CS",
      },
    ];

    // First initialization should populate state and mark store as initialized.
    useEducationStore.getState().initialize(input);

    // https://jestjs.io/docs/expect#expect
    // https://jestjs.io/docs/expect#toequalvalue
    // https://jestjs.io/docs/expect#tobevalue
    expect(useEducationStore.getState().educations).toEqual(input);
    expect(useEducationStore.getState().isInitialized).toBe(true);

    // Second initialization attempt should be ignored to prevent overwriting existing state.
    const newInput = [{ id: "2" }];

    useEducationStore.getState().initialize(newInput);

    // State should remain unchanged after second call.
    expect(useEducationStore.getState().educations).toEqual(input);
  });

  // Test 2; addEducation:
  test("addEducation adds new item and sets unsaved", () => {
    // Add a new empty education entry to the list.
    useEducationStore.getState().addEducation();

    const state = useEducationStore.getState();

    // Verify a new item was appended with a mocked ID.
    expect(state.educations.length).toBe(2);
    expect(state.educations[1].id).toBe("mock-uuid");

    // Verify store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 3; removeEducation:
  test("removeEducation removes item by index", () => {
    // Prepare store with multiple entries.
    useEducationStore.setState({
      educations: [
        { id: "1" },
        { id: "2" },
      ],
    });

    // Remove the first item.
    useEducationStore.getState().removeEducation(0);

    const state = useEducationStore.getState();

    // Verify correct item was removed and remaining data shifted.
    expect(state.educations.length).toBe(1);
    expect(state.educations[0].id).toBe("2");

    // Verify store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 4; updateEducation:
  test("updateEducation updates correct field", () => {
    // Prepare store with a single entry.
    useEducationStore.setState({
      educations: [
        { id: "1", nameOfEducation: "" },
      ],
    });

    // Update a specific field on the first item.
    useEducationStore
      .getState()
      .updateEducation(0, "nameOfEducation", "Computer Science");

    const state = useEducationStore.getState();

    // Verify the field was updated correctly.
    expect(state.educations[0].nameOfEducation)
      .toBe("Computer Science");

    // Verify store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 5; saveEducation:
  test("saveEducation calls API and resets unsaved", async () => {
    // Prepare store with data and mark it as having unsaved changes.
    useEducationStore.setState({
      educations: [{ id: "1" }],
      unsaved: true,
    });

    // Mock successful API response.
    saveEducationApi.mockResolvedValueOnce(undefined);

    // Trigger save action.
    await useEducationStore
      .getState()
      .saveEducation("student-123");

    // Verify API was called with expected payload.
    expect(saveEducationApi).toHaveBeenCalledWith(
      "student-123",
      { educations: [{ id: "1" }] }
    );

    // Verify unsaved flag is reset after successful save.
    expect(useEducationStore.getState().unsaved)
      .toBe(false);
  });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.