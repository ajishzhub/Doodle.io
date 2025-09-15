import { useState } from "react";

type CreateBoardModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (
    name: string,
    description: string,
    // creator: string,
    template: string
  ) => void;
};

const CreateBoardModal: React.FC<CreateBoardModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  // const [creator, setCreator] = useState("");
  const [template] = useState("Blank"); // Default

  const handleCreate = () => {
    if (name.trim() === "") {
      alert("Please enter a board name.");
      return;
    }
    onCreate(name, description, template);
    setName("");
    setDescription("");
    // setCreator("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Dim background */}
      <div
        className="absolute inset-0 bg-black opacity-40"
        onClick={onClose} // click outside to close
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg p-6 w-full max-w-md shadow-lg z-50 text-black">
        <h2 className="text-xl font-semibold mb-4">Create New Board</h2>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Board Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            placeholder="Enter board name"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            placeholder="Enter description"
          />
        </div>
        {/* <div className="mb-4">
          <label className="block mb-1 text-gray-700">Creator</label>
          <textarea
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            placeholder="Enter description"
          />
        </div> */}

        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Template</label>
          <input
            type="text"
            value={template}
            disabled
            className="w-full border border-gray-300 px-3 py-2 rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div className="flex justify-center space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded text-white bg-gray-500 hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-4 py-2 rounded bg-cyan-700 text-white hover:bg-cyan-800"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateBoardModal;
