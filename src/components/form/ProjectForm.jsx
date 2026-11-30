import { useState } from "react";
import {
  IoCreateOutline,
  IoAddCircleOutline,
  IoFolderOutline,
  IoDocumentTextOutline,
  IoCalendarOutline,
  IoFlagOutline,
  IoPulseOutline,
} from "react-icons/io5";
import FormModal from "./FormModal";
import FormField from "./FormField";
import {
  inputCss,
  textareaCss,
  PRIORITY_TEXT,
  STATUS_TINT,
} from "../../utils/formStyles";

const MAX_DESCRIPTION = 500;
const today = new Date().toLocaleDateString("en-CA");

export default function ProjectForm({ project, onSave, onClose }) {
  const [name, setName] = useState(project?.name || "");
  const [description, setDescription] = useState(project?.description || "");
  const [status, setStatus] = useState(project?.status || "Planned");
  const [dueDate, setDueDate] = useState(project?.dueDate || "");
  const [priority, setPriority] = useState(project?.priority || "Low");

  const isEdit = Boolean(project);

  const handleSubmit = () => {
    onSave({ name, description, status, dueDate, priority });
  };

  return (
    <FormModal
      title={isEdit ? "Edit Project" : "New Project"}
      subtitle={
        isEdit
          ? "Update project details below"
          : "Fill in the details to create a project"
      }
      icon={isEdit ? <IoCreateOutline /> : <IoAddCircleOutline />}
      submitLabel={isEdit ? "Save Changes" : "Create Project"}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="Project Name" icon={<IoFolderOutline />} required>
        <input
          className={inputCss}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </FormField>

      <FormField
        label="Description"
        icon={<IoDocumentTextOutline />}
        hint={`${description.length} / ${MAX_DESCRIPTION}`}
      >
        <textarea
          className={textareaCss}
          value={description}
          maxLength={MAX_DESCRIPTION}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is this project about?"
        />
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

      <FormField label="Status" icon={<IoPulseOutline />}>
        <select
          className={`${inputCss} ${STATUS_TINT[status] || ""}`}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Planned</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </FormField>
    </FormModal>
  );
}
