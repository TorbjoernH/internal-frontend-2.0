// 🧪 Jest: import store
import { useInfoStore } from "@/app/(global)/store/useInfoStore";

// 🧪 Jest: import API to mock
import { saveInformation as saveInformationApi } from "@/lib/api/information";

// 🧪 Jest: mock API
jest.mock("@/lib/api/information", () => ({
  saveInformation: jest.fn(),
}));

describe("useInfoStore", () => {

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

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    useInfoStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets information only once", () => {
    const input = {
      generalInfo: { firstName: "John" },
    };

    useInfoStore.getState().initialize(input);

    expect(useInfoStore.getState().information).toEqual(input);
    expect(useInfoStore.getState().isInitialized).toBe(true);

    // second call should do nothing
    useInfoStore.getState().initialize({ generalInfo: { firstName: "Jane" } });

    expect(useInfoStore.getState().information).toEqual(input);
  });

  // 🧪 TEST 2: updateInfo
  test("updateInfo updates nested field and sets unsaved", () => {
    useInfoStore
      .getState()
      .updateInfo("generalInfo", "firstName", "Alice");

    const state = useInfoStore.getState();

    expect(state.information.generalInfo.firstName)
      .toBe("Alice");

    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 3: updateInfo does not overwrite other fields
  test("updateInfo preserves other fields in section", () => {
    useInfoStore.setState({
      information: {
        ...initialState.information,
        generalInfo: {
          firstName: "John",
          lastName: "Doe",
        },
      },
    });

    useInfoStore
      .getState()
      .updateInfo("generalInfo", "firstName", "Alice");

    const state = useInfoStore.getState();

    expect(state.information.generalInfo.firstName).toBe("Alice");
    expect(state.information.generalInfo.lastName).toBe("Doe"); // important!
  });

  // 🧪 TEST 4: saveInfo
  test("saveInfo calls API and resets unsaved", async () => {
    useInfoStore.setState({
      information: { test: "data" },
      unsaved: true,
    });

    saveInformationApi.mockResolvedValueOnce(undefined);

    await useInfoStore.getState().saveInfo("student-123");

    expect(saveInformationApi).toHaveBeenCalledWith(
      "student-123",
      { test: "data" }
    );

    expect(useInfoStore.getState().unsaved).toBe(false);
  });

  // 🧪 TEST 5: setunsaved
  test("setunsaved updates unsaved state", () => {
    useInfoStore.getState().setunsaved(true);

    expect(useInfoStore.getState().unsaved).toBe(true);
  });
});