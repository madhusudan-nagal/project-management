import { useState, useRef, useEffect } from "react";
import {
  IoCreateOutline,
  IoAddCircleOutline,
  IoClipboardOutline,
  IoDocumentTextOutline,
  IoFolderOutline,
  IoCalendarOutline,
  IoFlagOutline,
  IoPulseOutline,
  IoPersonOutline,
} from "react-icons/io5";
import FormModal from "./FormModal";
import FormField from "./FormField";
import { inputCss, textareaCss, PRIORITY_TEXT, STATUS_TINT } from "../../utils/formStyles";
import { TASK_STATUS, PRIORITY } from "../../utils/constants";

const today = new Date().toLocaleDateString("en-CA");

export default function TaskForm({ task, projects, members, defaultProjectId = "", onSave, onClose }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [projectId, setProjectId] = useState(task?.projectId || defaultProjectId);
  const [assignedUserId, setAssignedUserId] = useState(task?.assignedUserId || "");
  const [status, setStatus] = useState(task?.status || "To Do");
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  const [priority, setPriority] = useState(task?.priority || "Medium");

  const isEdit = Boolean(task);

  // focus the title box when the form opens
  const titleRef = useRef(null);
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  // who can be assigned: active members of the selected project
  // (if the project has no members yet, any active member)
  const project = projects.find((p) => p.id === projectId);
  const activeMembers = members.filter((m) => m.status === "Active" || m.id === assignedUserId);
  const projectMembers = activeMembers.filter((m) => project?.assignedUserIds?.includes(m.id));
  const memberOptions = projectMembers.length > 0 ? projectMembers : activeMembers;

  // switching project: clear the assignee if they aren't in the new project
  const changeProject = (id) => {
    setProjectId(id);
    const next = projects.find((p) => p.id === id);
    if (next?.assignedUserIds?.length && !next.assignedUserIds.includes(assignedUserId)) {
      setAssignedUserId("");
    }
  };

  const handleSubmit = () => {
    onSave({ title, description, projectId, assignedUserId, status, dueDate, priority });
  };

  return (
    <FormModal
      title={isEdit ? "Edit Task" : "New Task"}
      subtitle={isEdit ? "Update task details below" : "Fill in the details to create a task"}
      icon={isEdit ? <IoCreateOutline /> : <IoAddCircleOutline />}
      submitLabel={isEdit ? "Save Changes" : "Create Task"}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="Task Title" icon={<IoClipboardOutline />} required>
        <input ref={titleRef} className={inputCss} value={title} onChange={(e) => setTitle(e.target.value)} required />
      </FormField>

      <FormField label="Description" icon={<IoDocumentTextOutline />}>
        <textarea className={textareaCss} value={description} onChange={(e) => setDescription(e.target.value)}
          placeholder="What needs to be done?" />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Project" icon={<IoFolderOutline />} required>
          <select className={inputCss} value={projectId} onChange={(e) => changeProject(e.target.value)} required>
            <option value="">Select project...</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Assigned To" icon={<IoPersonOutline />} required>
          <select className={inputCss} value={assignedUserId} onChange={(e) => setAssignedUserId(e.target.value)} required>
            <option value="">Select member...</option>
            {memberOptions.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FormField label="Due Date" icon={<IoCalendarOutline />} required>
          <input type="date" className={inputCss} value={dueDate} min={isEdit ? undefined : today}
            onChange={(e) => setDueDate(e.target.value)} required />
        </FormField>

        <FormField label="Priority" icon={<IoFlagOutline />}>
          <select className={`${inputCss} font-medium ${PRIORITY_TEXT[priority]}`} value={priority}
            onChange={(e) => setPriority(e.target.value)}>
            {PRIORITY.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Status" icon={<IoPulseOutline />}>
          <select className={`${inputCss} ${STATUS_TINT[status] || ""}`} value={status}
            onChange={(e) => setStatus(e.target.value)}>
            {TASK_STATUS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </FormField>
      </div>
    </FormModal>
  );
}
