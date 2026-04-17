// 🧪 Jest: import the store
import { useEducationStore } from "@/app/(global)/store/application/useEducationStore";

// 🧪 Jest: import API (to mock)
import { saveEducation as saveEducationApi } from "@/lib/api/application";

// 🧪 Jest: mock API module
jest.mock("@/lib/api/application", () => ({
  saveEducation: jest.fn(),
}));

// 🧪 Jest: mock uuidv7 (IMPORTANT - avoids ESM issue)
jest.mock("uuidv7", () => ({
  uuidv7: jest.fn(() => "mock-uuid"),
}));

describe("useEducationStore", () => {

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

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    useEducationStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets education only once", () => {
    const input = [
      {
        id: "1",
        nameOfEducation: "CS",
      },
    ];

    useEducationStore.getState().initialize(input);

    expect(useEducationStore.getState().educations).toEqual(input);
    expect(useEducationStore.getState().isInitialized).toBe(true);

    // second call should do nothing
    const newInput = [{ id: "2" }];

    useEducationStore.getState().initialize(newInput);

    expect(useEducationStore.getState().educations).toEqual(input);
  });

  // 🧪 TEST 2: addEducation
  test("addEducation adds new item and sets unsaved", () => {
    useEducationStore.getState().addEducation();

    const state = useEducationStore.getState();

    expect(state.educations.length).toBe(2);
    expect(state.educations[1].id).toBe("mock-uuid");
    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 3: removeEducation
  test("removeEducation removes item by index", () => {
    useEducationStore.setState({
      educations: [
        { id: "1" },
        { id: "2" },
      ],
    });

    useEducationStore.getState().removeEducation(0);

    const state = useEducationStore.getState();

    expect(state.educations.length).toBe(1);
    expect(state.educations[0].id).toBe("2");
    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 4: updateEducation
  test("updateEducation updates correct field", () => {
    useEducationStore.setState({
      educations: [
        { id: "1", nameOfEducation: "" },
      ],
    });

    useEducationStore
      .getState()
      .updateEducation(0, "nameOfEducation", "Computer Science");

    const state = useEducationStore.getState();

    expect(state.educations[0].nameOfEducation)
      .toBe("Computer Science");

    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 5: saveEducation
  test("saveEducation calls API and resets unsaved", async () => {
    useEducationStore.setState({
      educations: [{ id: "1" }],
      unsaved: true,
    });

    saveEducationApi.mockResolvedValueOnce(undefined);

    await useEducationStore
      .getState()
      .saveEducation("student-123");

    expect(saveEducationApi).toHaveBeenCalledWith(
      "student-123",
      { educations: [{ id: "1" }] }
    );

    expect(useEducationStore.getState().unsaved)
      .toBe(false);
  });
});