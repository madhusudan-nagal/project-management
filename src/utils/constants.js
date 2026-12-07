export const PROJECT_STATUS = ["Active", "Completed", "On Hold"];
export const TASK_STATUS = ["To Do", "In Progress", "Completed"];
export const PRIORITY = ["Low", "Medium", "High"];
export const MEMBER_STATUS = ["Active", "Inactive"];
export const ROLES = [
  "Project Manager",
  "Software Developer",
  "Frontend Developer",
  "Backend Developer",
  "UI/UX Designer",
  "QA Engineer",
];

// used to sort tasks by priority (higher number = more important)
export const PRIORITY_RANK = { High: 3, Medium: 2, Low: 1 };

export const STORAGE_KEYS = {
  projects: "pm_projects",
  tasks: "pm_tasks",
  team: "pm_team",
  preferences: "pm_preferences",
  auth: "pm_auth",
  activity: "pm_activity",
};
