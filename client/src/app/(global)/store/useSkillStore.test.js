// 🧪 import store
import { useSkillStore } from "@/app/(global)/store/useSkillStore";

// 🧪 import + mock API
import { saveSkills as saveSkillsApi } from "@/lib/api/skills";

jest.mock("@/lib/api/skills", () => ({
  saveSkills: jest.fn(),
}));

describe("useSkillStore", () => {

  const initialState = {
    activeSkills: [],
    suggestedSkills: [],
    unsaved: false,
    isInitialized: false,
  };

  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();

    useSkillStore.setState(initialState);
  });

  // 🧪 TEST 1: initialize
  test("initialize sets skills only once", () => {
    const skills = [{ id: 1, label: "JS" }];

    useSkillStore.getState().initialize(skills);

    expect(useSkillStore.getState().activeSkills).toEqual(skills);
    expect(useSkillStore.getState().isInitialized).toBe(true);

    // second call should do nothing
    useSkillStore.getState().initialize([]);

    expect(useSkillStore.getState().activeSkills).toEqual(skills);
  });

  // 🧪 TEST 2: addSkill
  test("addSkill adds new skill and sets unsaved", () => {
    const skill = { id: 1, label: "React" };

    useSkillStore.getState().addSkill(skill);

    const state = useSkillStore.getState();

    expect(state.activeSkills.length).toBe(1);
    expect(state.activeSkills[0]).toEqual(skill);
    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 3: addSkill prevents duplicates
  test("addSkill does not add duplicate label", () => {
    const skill = { id: 1, label: "React" };

    useSkillStore.setState({
      activeSkills: [skill],
    });

    useSkillStore.getState().addSkill({ id: 2, label: "React" });

    const state = useSkillStore.getState();

    expect(state.activeSkills.length).toBe(1);
  });

  // 🧪 TEST 4: removeSkill
  test("removeSkill removes by id", () => {
    useSkillStore.setState({
      activeSkills: [
        { id: 1, label: "JS" },
        { id: 2, label: "React" },
      ],
    });

    useSkillStore.getState().removeSkill(1);

    const state = useSkillStore.getState();

    expect(state.activeSkills.length).toBe(1);
    expect(state.activeSkills[0].id).toBe(2);
    expect(state.unsaved).toBe(true);
  });

  // 🧪 TEST 5: saveSkills
  test("saveSkills calls API and resets unsaved", async () => {
    useSkillStore.setState({
      activeSkills: [{ id: 1, label: "JS" }],
      unsaved: true,
    });

    saveSkillsApi.mockResolvedValueOnce(undefined);

    await useSkillStore.getState().saveSkills("student-123");

    expect(saveSkillsApi).toHaveBeenCalledWith(
      "student-123",
      {
        skills: [{ id: 1, label: "JS" }],
      }
    );

    expect(useSkillStore.getState().unsaved).toBe(false);
  });

  // 🧪 TEST 6: setUnsaved
  test("setUnsaved manually updates state", () => {
    useSkillStore.getState().setUnsaved(true);

    expect(useSkillStore.getState().unsaved).toBe(true);
  });

});