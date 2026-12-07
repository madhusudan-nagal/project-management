import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, selectProjectsStatus } from "../store/projectSlice";
import { fetchTasks, selectTasksStatus } from "../store/taskSlice";
import { fetchTeam, selectTeamStatus } from "../store/teamSlice";

// Every page needs projects, tasks and team, so this hook loads all three.
// The thunks' "condition" makes sure each list is only loaded once.
export function useAppData() {
  const dispatch = useDispatch();
  const projectsStatus = useSelector(selectProjectsStatus);
  const tasksStatus = useSelector(selectTasksStatus);
  const teamStatus = useSelector(selectTeamStatus);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
    dispatch(fetchTeam());
  }, [dispatch]);

  const statuses = [projectsStatus, tasksStatus, teamStatus];

  return {
    loading: statuses.some((s) => s === "idle" || s === "loading"),
    failed: statuses.includes("failed"),
  };
}
