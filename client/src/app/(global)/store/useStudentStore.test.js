// 🧪 Jest: import store
import { useStudentStore } from "@/app/(global)/store/useStudentStore";

// 🧪 Jest: import API
import { removeStudent as removeStudentApi } from "@/lib/api/student";

// 🧪 Jest: mock API
jest.mock("@/lib/api/student", () => ({
  removeStudent: jest.fn(),
}));

describe("useStudentStore", () => {

  const initialState = {
    studentNumber: null,
    studentId: null,
    studentName: "",
    student: {},
    isInitialized: false,
  };

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    useStudentStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets student data once", () => {
    const input = {
      id: "123",
      studentNumber: "s123",
      firstName: "John",
    };

    useStudentStore.getState().initialize(input);

    const state = useStudentStore.getState();

    expect(state.studentId).toBe("123");
    expect(state.studentNumber).toBe("s123");
    expect(state.studentName).toBe("John");
    expect(state.student).toEqual(input);
    expect(state.isInitialized).toBe(true);

    // second call should do nothing
    useStudentStore.getState().initialize({ id: "999" });

    expect(useStudentStore.getState().studentId).toBe("123");
  });

  // 🧪 TEST 2: removeStudent when user CONFIRMS
  test("removeStudent calls API when confirmed", async () => {
    // mock confirm → user clicks OK
    window.confirm = jest.fn(() => true);

    useStudentStore.setState({
      studentId: "student-123",
    });

    removeStudentApi.mockResolvedValueOnce(undefined);

    await useStudentStore.getState().removeStudent();

    expect(window.confirm).toHaveBeenCalled();

    expect(removeStudentApi).toHaveBeenCalledWith("student-123");
  });

  // 🧪 TEST 3: removeStudent when user CANCELS
  test("removeStudent does NOT call API when cancelled", async () => {
    // mock confirm → user clicks Cancel
    window.confirm = jest.fn(() => false);

    useStudentStore.setState({
      studentId: "student-123",
    });

    await useStudentStore.getState().removeStudent();

    expect(window.confirm).toHaveBeenCalled();

    expect(removeStudentApi).not.toHaveBeenCalled();
  });
});