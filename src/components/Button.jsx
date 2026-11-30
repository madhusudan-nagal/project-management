import { IoAddCircle, IoPencil, IoTrash } from "react-icons/io5";

export default function Button({ iconType, label, onClick }) {
  const icons = {
    add: <IoAddCircle className="text-xl" />,
    edit: <IoPencil className="text-xl" />,
    delete: <IoTrash className="text-xl" />,
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-medium whitespace-nowrap bg-blue-600 text-white transition-all hover:bg-blue-700 hover:shadow-lg active:scale-95"
    >
      {icons[iconType]}
      {label}
    </button>
  );
}
