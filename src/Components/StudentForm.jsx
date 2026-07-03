import { useEffect, useState } from "react";

const StudentForm = ({
  addStudent,
  editStudent,
  updateStudent,
}) => {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setCourse(editStudent.course);
    }
  }, [editStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !course.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editStudent) {
      updateStudent({
        id: editStudent.id,
        name,
        course,
      });
    } else {
      addStudent({
        name,
        course,
      });
    }

    setName("");
    setCourse("");
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {editStudent ? "✏️ Edit Student" : "➕ Add New Student"}
        </h2>

        <p className="text-gray-500 mt-1">
          Enter student details below
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Student Name
            </label>

            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-emerald-500
                focus:border-emerald-500
              "
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course
            </label>

            <input
              type="text"
              placeholder="Enter course name"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-emerald-500
                focus:border-emerald-500
              "
            />
          </div>
        </div>

        <button
          type="submit"
          className="
            bg-emerald-600
            hover:bg-emerald-700
            text-white
            font-semibold
            px-6
            py-3
            rounded-xl
            transition
            duration-300
          "
        >
          {editStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;