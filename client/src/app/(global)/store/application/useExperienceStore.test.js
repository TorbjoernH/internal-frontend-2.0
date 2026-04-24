// Test setup start.
// Import Zustand store hook to directly access and manipulate state in tests.
import { useExperienceStore } from "@/app/(global)/store/application/useExperienceStore";

// Import API function that will be mocked to isolate store logic from real network calls.
import { saveExperience as saveExperienceApi } from "@/lib/api/application";

// https://jestjs.io/docs/mock-functions#mock-property.
// Mock API module to prevent real HTTP calls and allow assertion of interactions.
jest.mock("@/lib/api/application", () => ({
  saveExperience: jest.fn(),
}));

// Mock uuid generator to ensure deterministic IDs in tests.
jest.mock("uuidv7", () => ({
  uuidv7: jest.fn(() => "mock-uuid"),
}));
// Test setup end.

// Test suite for the experience store logic.
describe("useExperienceStore", () => {

  // Baseline state used to reset the store before each test.
  const initialState = {
    experiences: [
      {
        id: "test-id",
        experienceTitle: "",
        experienceCompany: "",
        experienceStartDate: "",
        experienceEndDate: "",
        experienceTasks: "DET HER ER OVERFLØDIGT",  //???
        description: "",
      },
    ],
    isInitialized: false,
    unsaved: false,
  };

  // Ensure each test runs in isolation with a clean store and no leftover mocks.
  beforeEach(() => {
    sessionStorage.clear();                     // Clear persisted state between tests.
    jest.clearAllMocks();                       // Reset all mock call history and implementations.
    useExperienceStore.setState(initialState);  // Manually reset Zustand store state.
  });

  // Test 1; initialize:
  test("initialize sets experiences only once", () => {
    const input = [
      { id: "1", experienceTitle: "Dev" },
    ];

    // First initialization should populate state and mark store as initialized.
    useExperienceStore.getState().initialize(input);

    // https://jestjs.io/docs/expect#expect
    // https://jestjs.io/docs/expect#toequalvalue
    expect(useExperienceStore.getState().experiences)
      .toEqual(input);

    // https://jestjs.io/docs/expect#tobevalue
    expect(useExperienceStore.getState().isInitialized)
      .toBe(true);

    // Second initialization attempt should be ignored to prevent overwriting existing state.
    const newInput = [{ id: "2" }];

    useExperienceStore.getState().initialize(newInput);

    expect(useExperienceStore.getState().experiences)
      .toEqual(input);
  });

  // Test 2; addExperience:
  test("addExperience adds new item and sets unsaved", () => {
    // Add a new experience entry to the store.
    useExperienceStore.getState().addExperience();

    const state = useExperienceStore.getState();

    // Verify a new item was appended with a generated ID.
    expect(state.experiences.length).toBe(2);
    expect(state.experiences[1].id).toBe("mock-uuid");

    // Verify store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 3; removeExperience:
  test("removeExperience removes item by index", () => {
    useExperienceStore.setState({
      experiences: [{ id: "1" }, { id: "2" }],
    });

    // Remove the first item in the list.
    useExperienceStore.getState().removeExperience(0);

    const state = useExperienceStore.getState();

    // Verify the correct item was removed.
    expect(state.experiences.length).toBe(1);
    expect(state.experiences[0].id).toBe("2");

    // Verify store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 4; updateExperience:
  test("updateExperience updates correct field", () => {
    useExperienceStore.setState({
      experiences: [
        { id: "1", experienceTitle: "" },
      ],
    });

    // Update a specific field on a specific experience entry.
    useExperienceStore
      .getState()
      .updateExperience(0, "experienceTitle", "Frontend Dev");

    const state = useExperienceStore.getState();

    // Verify the field was updated correctly.
    expect(state.experiences[0].experienceTitle)
      .toBe("Frontend Dev");

    // Verify store is marked as having unsaved changes.
    expect(state.unsaved).toBe(true);
  });

  // Test 5; saveExperience:
  test("saveExperience calls API and resets unsaved", async () => {
    useExperienceStore.setState({
      experiences: [{ id: "1" }],
      unsaved: true,
    });

    // Mock successful API response.
    saveExperienceApi.mockResolvedValueOnce(undefined);

    // Trigger save action.
    await useExperienceStore
      .getState()
      .saveExperience("student-123");

    // Verify API was called with expected payload.
    expect(saveExperienceApi).toHaveBeenCalledWith(
      "student-123",
      { experiences: [{ id: "1" }] }
    );

    // Verify unsaved flag is reset after successful save.
    expect(useExperienceStore.getState().unsaved)
      .toBe(false);
  });
});

// NOTE: If you want to execute these tests you will need to delete the return function under: client\src\app\student\[id]\(pages)\application\ApplicationMenuItems.jsx and client\src\app\(global)\store\MainMenuItems.jsx, all to ensure a functional test inviroment.