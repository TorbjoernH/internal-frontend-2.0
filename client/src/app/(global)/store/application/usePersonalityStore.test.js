// 🧪 Jest: import store
import { usePersonalityStore } from "@/app/(global)/store/application/usePersonalityStore";

// 🧪 Jest: import API for mocking
import { savePersonality as savePersonalityApi } from "@/lib/api/application";

// 🧪 Jest: mock API
jest.mock("@/lib/api/application", () => ({
  savePersonality: jest.fn(),
}));

describe("usePersonalityStore", () => {

  const initialState = {
    personality: {
      workPlaceOffer: "",
      workPreference: "",
      additionalInfo: ""
    },
    unsaved: false,
    isInitialized: false,
  };

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    usePersonalityStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets personality only once", () => {
    const input = {
      workPlaceOffer: "Remote",
      workPreference: "Flexible",
      additionalInfo: "None",
    };

    usePersonalityStore.getState().initialize(input);

    expect(usePersonalityStore.getState().personality)
      .toEqual(input);

    expect(usePersonalityStore.getState().isInitialized)
      .toBe(true);

    // second call should do nothing
    const newInput = {
      workPlaceOffer: "Office",
    };

    usePersonalityStore.getState().initialize(newInput);

    expect(usePersonalityStore.getState().personality)
      .toEqual(input);
  });

  // 🧪 TEST 2: updatePersonality
  test("updatePersonality updates field and sets unsaved", () => {
    usePersonalityStore
      .getState()
      .updatePersonality("workPreference", "Remote");

    const state = usePersonalityStore.getState();

    expect(state.personality.workPreference)
      .toBe("Remote");

    expect(state.unsaved)
      .toBe(true);
  });

  // 🧪 TEST 3: savePersonality
  test("savePersonality calls API and resets unsaved", async () => {
    usePersonalityStore.setState({
      personality: {
        workPlaceOffer: "Remote",
        workPreference: "Flexible",
        additionalInfo: "Info",
      },
      unsaved: true,
    });

    savePersonalityApi.mockResolvedValueOnce(undefined);

    await usePersonalityStore
      .getState()
      .savePersonality("student-123");

    expect(savePersonalityApi).toHaveBeenCalledWith(
      "student-123",
      {
        workPlaceOffer: "Remote",
        workPreference: "Flexible",
        additionalInfo: "Info",
      }
    );

    expect(usePersonalityStore.getState().unsaved)
      .toBe(false);
  });
});