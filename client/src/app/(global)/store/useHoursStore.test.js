// 🧪 Jest: import store
import { useHoursStore } from "@/app/(global)/store/useHoursStore";

// 🧪 Jest: mock helper functions
import { buildHoursIndex } from "@/app/student/[id]/(pages)/hours/BuildHoursIndex";
import { BuildMonthIndex } from "@/app/student/[id]/(pages)/hours/BuildMonthIndex";
import { extractMonths } from "@/app/student/[id]/(pages)/hours/ExtractMonths";

jest.mock("@/app/student/[id]/(pages)/hours/BuildHoursIndex", () => ({
  buildHoursIndex: jest.fn(),
}));

jest.mock("@/app/student/[id]/(pages)/hours/BuildMonthIndex", () => ({
  BuildMonthIndex: jest.fn(),
}));

jest.mock("@/app/student/[id]/(pages)/hours/ExtractMonths", () => ({
  extractMonths: jest.fn(),
}));

describe("useHoursStore", () => {

  const initialState = {
    hoursIndex: {},
    isInitialized: false,
    unsaved: false,
  };

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    useHoursStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize builds index and sets state", () => {
    const mockHours = [{ id: 1 }];

    extractMonths.mockReturnValue(["Jan"]);
    BuildMonthIndex.mockReturnValue({ Jan: {} });
    buildHoursIndex.mockReturnValue({ 2024: { Jan: { status: "open" } } });

    useHoursStore.getState().initialize(mockHours);

    expect(extractMonths).toHaveBeenCalledWith(mockHours);
    expect(BuildMonthIndex).toHaveBeenCalledWith(["Jan"]);
    expect(buildHoursIndex).toHaveBeenCalledWith(
      mockHours,
      { Jan: {} }
    );

    const state = useHoursStore.getState();

    expect(state.hoursIndex).toEqual({
      2024: { Jan: { status: "open" } },
    });

    expect(state.isInitialized).toBe(true);
  });

  // 🧪 TEST 2: initialize only runs once
  test("initialize does nothing if already initialized", () => {
    useHoursStore.setState({ isInitialized: true });

    useHoursStore.getState().initialize([]);

    expect(extractMonths).not.toHaveBeenCalled();
  });

  // 🧪 TEST 3: setunsaved
  test("setunsaved updates unsaved state", () => {
    useHoursStore.getState().setunsaved(true);

    expect(useHoursStore.getState().unsaved).toBe(true);
  });

  // 🧪 TEST 4: setMonthStatus
  test("setMonthStatus updates nested status and sets unsaved", () => {
    useHoursStore.setState({
      hoursIndex: {
        2024: {
          Jan: { status: "open" },
        },
      },
    });

    useHoursStore
      .getState()
      .setMonthStatus(2024, "Jan", "closed");

    const state = useHoursStore.getState();

    expect(state.hoursIndex[2024]["Jan"].status)
      .toBe("closed");

    expect(state.unsaved).toBe(true);
  });
});