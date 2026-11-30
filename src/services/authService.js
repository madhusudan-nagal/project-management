import users from "../Data/users.json";
import team from "../Data/team.json";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// check the email and password; return the user's id (never the password)
export async function login(email, password) {

  await wait(700); // pretend to talk to a server

  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password,
  );
  if (!user) throw new Error("Invalid email or password");

  const member = team.find((m) => m.id === user.id);
  if (!member || member.status !== "Active")
    throw new Error("This account is inactive");

  return { userId: user.id };
}
