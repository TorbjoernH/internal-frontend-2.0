// 🧪 Jest: import the store
import { useExperienceStore } from "@/app/(global)/store/application/useExperienceStore";

// 🧪 Jest: import API (to mock)
import { saveExperience as saveExperienceApi } from "@/lib/api/application";

// 🧪 Jest: mock API module
jest.mock("@/lib/api/application", () => ({
  saveExperience: jest.fn(),
}));

// 🧪 Jest: mock uuidv7
jest.mock("uuidv7", () => ({
  uuidv7: jest.fn(() => "mock-uuid"),
}));

describe("useExperienceStore", () => {

  const initialState = {
    experiences: [
      {
        id: "test-id",
        experienceTitle: "",
        experienceCompany: "",
        experienceStartDate: "",
        experienceEndDate: "",
        experienceTasks: "DET HER ER OVERFLØDIGT",
        description: "",
      },
    ],
    isInitialized: false,
    unsaved: false,
  };

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    useExperienceStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets experiences only once", () => {
    const input = [
      { id: "1", experienceTitle: "Dev" },
    ];

    useExperienceStore.getState().initialize(input);

    expect(useExperienceStore.getState().experiences)
      .toEqual(input);

    expect(useExperienceStore.getState().isInitialized)
      .toBe(true);

    // second call should do nothing
    const newInput = [{ id: "2" }];

    useExperienceStore.getState().initialize(newInput);

    expect(useExperienceStore.getState().experiences)
      .toEqual(input);
  });

  // 🧪 TEST 2: addExperience
  test("addExperience adds new item and sets unsaved", () => {
    useExperienceStore.getState().addExperience();

    const state = useExperienceStore.getState();

    expect(state.experiences.length).toBe(2);
    expect(state.experiences[1].id).toBe("mock-uuid");
    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 3: removeExperience
  test("removeExperience removes item by index", () => {
    useExperienceStore.setState({
      experiences: [{ id: "1" }, { id: "2" }],
    });

    useExperienceStore.getState().removeExperience(0);

    const state = useExperienceStore.getState();

    expect(state.experiences.length).toBe(1);
    expect(state.experiences[0].id).toBe("2");
    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 4: updateExperience
  test("updateExperience updates correct field", () => {
    useExperienceStore.setState({
      experiences: [
        { id: "1", experienceTitle: "" },
      ],
    });

    useExperienceStore
      .getState()
      .updateExperience(0, "experienceTitle", "Frontend Dev");

    const state = useExperienceStore.getState();

    expect(state.experiences[0].experienceTitle)
      .toBe("Frontend Dev");

    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 5: saveExperience
  test("saveExperience calls API and resets unsaved", async () => {
    useExperienceStore.setState({
      experiences: [{ id: "1" }],
      unsaved: true,
    });

    saveExperienceApi.mockResolvedValueOnce(undefined);

    await useExperienceStore
      .getState()
      .saveExperience("student-123");

    expect(saveExperienceApi).toHaveBeenCalledWith(
      "student-123",
      { experiences: [{ id: "1" }] }
    );

    expect(useExperienceStore.getState().unsaved)
      .toBe(false);
  });
});