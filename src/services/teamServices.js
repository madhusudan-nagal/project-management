import teamData from "../Data/team.json";
import { loadData } from "./storage";
import { mockRequest, createId } from "./mockAPI";
import { STORAGE_KEYS } from "../utils/constants";

export function getTeamMembers() {
  return mockRequest(loadData(STORAGE_KEYS.team, teamData));
}

export function createMember(data) {
  const member = { ...data, id: createId("U") };
  return mockRequest(member, { canFail: true });
}

export function updateMember(member) {
  return mockRequest(member, { canFail: true });
}

export function deleteMember(id) {
  return mockRequest(id, { canFail: true });
}
