import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import MemberCard from "../components/MemberCard";
import MemberForm from "../components/form/MemberForm";
import DeletePopup from "../components/DeletePopup";
import PageMessage from "../components/PageMessage";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";
import { MEMBER_STATUS } from "../utils/constants";
import {
  createMemberThunk,
  updateMemberThunk,
  deleteMemberThunk,
  selectTeam,
} from "../store/teamSlice";
import { selectProjects } from "../store/projectSlice";
import { selectTasks } from "../store/taskSlice";

export default function TeamPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, failed } = useAppData();
  const { user } = useAuth();

  const team = useSelector(selectTeam);
  const projects = useSelector(selectProjects);
  const tasks = useSelector(selectTasks);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editMember, setEditMember] = useState(null);
  const [deleteMember, setDeleteMember] = useState(null);

  // roles that actually exist in the team (for the filter)
  const roles = [...new Set(team.map((m) => m.role))];

  const projectCount = (id) => projects.filter((p) => p.assignedUserIds?.includes(id)).length;
  const taskCount = (id) => tasks.filter((t) => t.assignedUserId === id).length;

  const openAdd = () => {
    setEditMember(null);
    setShowForm(true);
  };

  const openEdit = (member) => {
    setEditMember(member);
    setShowForm(true);
  };

  const handleSave = async (values) => {
    try {
      if (editMember) {
        await dispatch(updateMemberThunk({ ...editMember, ...values })).unwrap();
      } else {
        await dispatch(createMemberThunk(values)).unwrap();
      }
      setShowForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  // safe delete: the thunk refuses if the member still has tasks
  const handleDelete = async () => {
    try {
      await dispatch(deleteMemberThunk(deleteMember.id)).unwrap();
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleteMember(null);
    }
  };

  const filteredTeam = team.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) &&
      (!roleFilter || m.role === roleFilter) &&
      (!statusFilter || m.status === statusFilter),
  );

  if (loading) return <PageMessage>Loading team...</PageMessage>;
  if (failed) return <PageMessage error>Could not load data. Please refresh the page.</PageMessage>;

  return (
    <div className="flex flex-col gap-4">
      {/* ----- Toolbar ----- */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center flex-1">
          <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
          <div className="flex gap-2">
            <FilterSelect label="Role" value={roleFilter} onChange={setRoleFilter} options={roles} />
            <FilterSelect label="Status" value={statusFilter} onChange={setStatusFilter} options={MEMBER_STATUS} />
          </div>
        </div>
        <Button iconType="add" label="Add Member" onClick={openAdd} />
      </div>

      {/* ----- Member cards ----- */}
      {filteredTeam.length === 0 ? (
        <PageMessage>{search || roleFilter || statusFilter ? "No members match your filters" : "No team members yet"}</PageMessage>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTeam.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              projectCount={projectCount(member.id)}
              taskCount={taskCount(member.id)}
              onView={() => navigate(`/team/${member.id}`)}
              onEdit={() => openEdit(member)}
              // you can't remove yourself
              onDelete={member.id === user?.id ? undefined : () => setDeleteMember(member)}
            />
          ))}
        </div>
      )}

      {/* ----- Popups ----- */}
      {showForm && <MemberForm member={editMember} onSave={handleSave} onClose={() => setShowForm(false)} />}

      {deleteMember && (
        <DeletePopup
          message={`Remove ${deleteMember.name} from the team? They will also be removed from their projects.`}
          onConfirm={handleDelete}
          onClose={() => setDeleteMember(null)}
        />
      )}
    </div>
  );
}
