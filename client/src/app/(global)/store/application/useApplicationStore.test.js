// 🧪 Jest: import the store you want to test
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";

// 🧪 Jest: import the API function so we can mock it
import { saveApplication as saveApplicationApi } from "@/lib/api/application";

// 🧪 Jest: mock uuid
jest.mock("uuid", () => ({
  v4: jest.fn(() => "mock-uuid"),
}));

// 🧪 Jest: mock uuidv7
jest.mock("uuidv7", () => ({
  uuidv7: jest.fn(() => "mock-uuidv7"),
}));

// 🧪 Jest: mock the entire API module
jest.mock("@/lib/api/application", () => ({
  saveApplication: jest.fn(),
  saveEducation: jest.fn(),
  saveExperience: jest.fn(),
  savePersonality: jest.fn(),
}));

// 🧪 Jest: group tests
describe("useApplicationStore", () => {
  
  // 🧪 Jest: reusable initial state
  const initialState = {
    application: {
      motivatedApplication: "",
      status: "",
      linkedInLink: "",
    },
    isInitialized: false,
    unsaved: false,
  };

  // 🧪 Jest: runs before each test
  beforeEach(() => {
    sessionStorage.clear();             // reset persisted storage
    jest.clearAllMocks();               // reset mocks

    // reset Zustand store manually
    useApplicationStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets application only once", () => {
    const inputApplication = {
      motivatedApplication: "I am motivated",
      status: "draft",
      linkedInLink: "https://linkedin.com/in/test",
    };

    // first call
    useApplicationStore.getState().initialize(inputApplication);

    expect(useApplicationStore.getState().application)
      .toEqual(inputApplication);

    expect(useApplicationStore.getState().isInitialized)
      .toBe(true);

    // second call (should do nothing)
    const newApplication = {
      motivatedApplication: "Changed",
      status: "final",
      linkedInLink: "https://example.com",
    };

    useApplicationStore.getState().initialize(newApplication);

    expect(useApplicationStore.getState().application)
      .toEqual(inputApplication); // unchanged
  });

  // 🧪 TEST 2: updateApplication
  test("updateApplication updates field and sets unsaved", () => {
    useApplicationStore.getState().updateApplication(
      "status",
      "submitted",
      "application"
    );

    expect(useApplicationStore.getState().application.status)
      .toBe("submitted");

    expect(useApplicationStore.getState().unsaved)
      .toBe(true);
  });

  // 🧪 TEST 3: saveApplication
  test("saveApplication calls API and resets unsaved", async () => {
    // prepare state
    useApplicationStore.setState({
      application: {
        motivatedApplication: "Hello",
        status: "draft",
        linkedInLink: "https://linkedin.com/in/test",
      },
      unsaved: true,
    });

    // mock resolved API call
    saveApplicationApi.mockResolvedValueOnce(undefined);

    // call store action
    await useApplicationStore
      .getState()
      .saveApplication("student-123");

    // assert API call
    expect(saveApplicationApi).toHaveBeenCalledWith(
      "student-123",
      {
        motivatedApplication: "Hello",
        status: "draft",
        linkedInLink: "https://linkedin.com/in/test",
      }
    );

    // assert state update
    expect(useApplicationStore.getState().unsaved)
      .toBe(false);
  });
});