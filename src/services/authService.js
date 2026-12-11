import users from "../Data/users.json";
import teamData from "../Data/team.json";
import { loadData } from "./storage";
import { STORAGE_KEYS } from "../utils/constants";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// check the email and password; return the user's id (never the password)
export async function login(email, password) {
  await wait(1000); // adding this to simulate a real server like request

  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password,
  );
  if (!user) throw new Error("Invalid email or password");

  // use the latest team data (a member may have been made Inactive)
  const team = loadData(STORAGE_KEYS.team, teamData);
  const member = team.find((m) => m.id === user.id);
  if (!member || member.status !== "Active")
    throw new Error("This account is inactive");

  return { userId: user.id };
}
