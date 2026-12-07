import { useState } from "react";
import {
  IoCreateOutline,
  IoPersonAddOutline,
  IoPersonOutline,
  IoMailOutline,
  IoBriefcaseOutline,
  IoImageOutline,
  IoPulseOutline,
} from "react-icons/io5";
import FormModal from "./FormModal";
import FormField from "./FormField";
import Avatar from "../Avatar";
import { inputCss } from "../../utils/formStyles";
import { ROLES, MEMBER_STATUS } from "../../utils/constants";

// used for adding/editing team members AND for editing your own profile in Settings
export default function MemberForm({ member, title, onSave, onClose, showStatus = true }) {
  const [name, setName] = useState(member?.name || "");
  const [email, setEmail] = useState(member?.email || "");
  const [role, setRole] = useState(member?.role || ROLES[0]);
  const [avatar, setAvatar] = useState(member?.avatar || "");
  const [status, setStatus] = useState(member?.status || "Active");

  const isEdit = Boolean(member);

  // keep a role that isn't in the list (so editing never loses it)
  const roleOptions = ROLES.includes(role) ? ROLES : [role, ...ROLES];

  const handleSubmit = () => {
    onSave({ name, email, role, avatar, status });
  };

  return (
    <FormModal
      title={title || (isEdit ? "Edit Member" : "New Member")}
      subtitle={isEdit ? "Update the member's details" : "Add a new person to the team"}
      icon={isEdit ? <IoCreateOutline /> : <IoPersonAddOutline />}
      submitLabel={isEdit ? "Save Changes" : "Add Member"}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      {/* live preview of the avatar */}
      <div className="flex items-center gap-3">
        <Avatar src={avatar} name={name || "New"} className="h-14 w-14 text-lg" />
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Paste an image link, or leave it empty to show initials.
        </p>
      </div>

      <FormField label="Full Name" icon={<IoPersonOutline />} required>
        <input className={inputCss} value={name} onChange={(e) => setName(e.target.value)} required />
      </FormField>

      <FormField label="Email" icon={<IoMailOutline />} required>
        <input type="email" className={inputCss} value={email} onChange={(e) => setEmail(e.target.value)} required />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Role" icon={<IoBriefcaseOutline />}>
          <select className={inputCss} value={role} onChange={(e) => setRole(e.target.value)}>
            {roleOptions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </FormField>

        {showStatus && (
          <FormField label="Status" icon={<IoPulseOutline />}>
            <select className={inputCss} value={status} onChange={(e) => setStatus(e.target.value)}>
              {MEMBER_STATUS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </FormField>
        )}
      </div>

      <FormField label="Avatar URL" icon={<IoImageOutline />}>
        <input type="url" className={inputCss} value={avatar} onChange={(e) => setAvatar(e.target.value)}
          placeholder="https://..." />
      </FormField>
    </FormModal>
  );
}
