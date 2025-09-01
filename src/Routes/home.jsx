import { Plus, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Dialog from "../components/dialog";
import {
  createTreatment,
  fetchTreatments,
  removeTreatment,
  selectTreatments,
} from "../store/treatmentSlice";
import { toast } from "react-toastify";

const Home = () => {
  const dispatch = useDispatch();
  const treatments = useSelector(selectTreatments);

  const [showModal, setShowModal] = useState(false);
  const [newTreatment, setNewTreatment] = useState("");

  const handleDelete = (id) => {
    dispatch(removeTreatment(id));
  };

  const handleAdd = () => {
    if (newTreatment.trim() === "") return;
    dispatch(createTreatment({ name: newTreatment }))
      .unwrap()
      .then(() => {
        toast.success("Treatment added successfully!");
        setNewTreatment("");
        setShowModal(false);
      })
      .catch((error) => {
        toast.error(error || "Failed to add treatment");
      });
  };

  useEffect(() => {
    dispatch(fetchTreatments());
  }, [dispatch, handleDelete, handleAdd]);

  return (
    <div className="text-white container mx-auto">
      <div className="py-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Treatments</h1>
          <button
            className="cursor-pointer p-3 rounded-md bg-white/5 backdrop-blur-2xl border border-white/20 flex items-center text-sm"
            onClick={() => setShowModal(true)}
          >
            <Plus className="w-[14px] h-[14px]" />
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {treatments.map((treatment) => (
            <div
              key={treatment.id}
              className="p-4 rounded-md bg-white/5 backdrop-blur-2xl border border-white/20 flex items-center justify-between text-sm"
            >
              <p>{treatment.name}</p>
              <button
                className="cursor-pointer"
                onClick={() => handleDelete(treatment.id)}
              >
                <Trash className="w-[14px] h-[14px]" />
              </button>
            </div>
          ))}
        </div>
      </div>
      {showModal && (
        <Dialog title="Add Treatment" onClose={() => setShowModal(false)}>
          <input
            type="text"
            value={newTreatment}
            onChange={(e) => setNewTreatment(e.target.value)}
            placeholder="Enter treatment name"
            className="w-full p-2 rounded-md mb-4 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none"
          />

          <div className="flex justify-end gap-2">
            <button
              className="px-4 py-2 rounded-md bg-white/10 border border-white/20 text-gray-300 hover:bg-white/20"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
              onClick={handleAdd}
            >
              Submit
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
};

export default Home;
