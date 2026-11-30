import { useState, useRef, useEffect } from "react";
import {
  IoCreateOutline,
  IoAddCircleOutline,
  IoClipboardOutline,
  IoFolderOutline,
  IoCalendarOutline,
  IoFlagOutline,
  IoPulseOutline,
  IoPersonOutline,
} from "react-icons/io5";
import FormModal from "./FormModal";
import FormField from "./FormField";
import { inputCss, PRIORITY_TEXT, STATUS_TINT } from "../../utils/formStyles";

const today = new Date().toLocaleDateString("en-CA");

export default function TaskForm({ task, projects, onSave, onClose }) {
  const [title, setTitle] = useState(task?.title || "");
  const [projectId, setProjectId] = useState(task?.projectId || "");
  const [status, setStatus] = useState(task?.status || "To Do");
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  const [assignee, setAssignee] = useState(task?.assignee || "");
  const [priority, setPriority] = useState(task?.priority || "Low");

  const isEdit = Boolean(task);

  // focus the title box when the form opens (brief: useRef example)
  const titleRef = useRef(null);
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    onSave({ title, projectId, status, dueDate, assignee, priority });
  };

  return (
    <FormModal
      title={isEdit ? "Edit Task" : "New Task"}
      subtitle={
        isEdit
          ? "Update task details below"
          : "Fill in the details to create a task"
      }
      icon={isEdit ? <IoCreateOutline /> : <IoAddCircleOutline />}
      submitLabel={isEdit ? "Save Changes" : "Create Task"}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="Task Title" icon={<IoClipboardOutline />} required>
        <input
          ref={titleRef}
          className={inputCss}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </FormField>

      <FormField label="Project" icon={<IoFolderOutline />} required>
        <select
          className={inputCss}
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          required
        >
          <option value="">Select project...</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Due Date" icon={<IoCalendarOutline />} required>
          <input
            type="date"
            className={inputCss}
            value={dueDate}
            min={isEdit ? undefined : today}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </FormField>

        <FormField label="Priority" icon={<IoFlagOutline />}>
          <select
            className={`${inputCss} font-medium ${PRIORITY_TEXT[priority]}`}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Status" icon={<IoPulseOutline />}>
          <select
            className={`${inputCss} ${STATUS_TINT[status] || ""}`}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>To Do</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </FormField>

        <FormField label="Assignee" icon={<IoPersonOutline />}>
          <input
            className={inputCss}
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            placeholder="Who is working on it?"
          />
        </FormField>
      </div>
    </FormModal>
  );
}
