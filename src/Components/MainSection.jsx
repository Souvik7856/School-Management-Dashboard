import { useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

const MainSection = () => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Souvik",
      course: "React",
    },
    {
      id: 2,
      name: "Rahul",
      course: "Node.js",
    },
    {
      id: 3,
      name: "Priya",
      course: "Java",
    },
  ]);

  const [editStudent, setEditStudent] = useState(null);
  const [search, setSearch] = useState("");

  // CREATE
  const addStudent = (student) => {
    setStudents([
      ...students,
      {
        id: Date.now(),
        ...student,
      },
    ]);
  };

  // DELETE
  const deleteStudent = (id) => {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  };

  // UPDATE
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );

    setEditStudent(null);
  };

  // SEARCH
  const filteredStudents = students.filter((student) =>
    student.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  const indexOfLastStudent =
    currentPage * studentsPerPage;

  const indexOfFirstStudent =
    indexOfLastStudent - studentsPerPage;

  const currentStudents =
    filteredStudents.slice(
      indexOfFirstStudent,
      indexOfLastStudent
    );

  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-gray-800">
            🎓 Student Management Dashboard
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Manage students and courses efficiently
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500 mb-2">
              Total Students
            </h3>

            <p className="text-4xl font-bold text-emerald-600">
              {students.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500 mb-2">
              Total Courses
            </h3>

            <p className="text-4xl font-bold text-blue-600">
              {new Set(
                students.map(
                  (student) => student.course
                )
              ).size}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500 mb-2">
              Status
            </h3>

            <p className="text-4xl font-bold text-green-600">
              Active
            </p>
          </div>

        </div>

        {/* Student Form */}
        <StudentForm
          addStudent={addStudent}
          editStudent={editStudent}
          updateStudent={updateStudent}
        />

        {/* Search Box */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <input
            type="text"
            placeholder="🔍 Search student by name..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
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
            "
          />
        </div>

        {/* Student List */}
        <StudentList
          students={currentStudents}
          deleteStudent={deleteStudent}
          setEditStudent={setEditStudent}
        />
        <div className="flex justify-end items-center gap-3 mt-6">
  <button
    disabled={currentPage === 1}
    onClick={() => setCurrentPage(currentPage - 1)}
    className="px-4 py-2 border rounded-lg disabled:opacity-50"
  >
    Previous
  </button>

  <span className="font-medium">
    Page {currentPage} of {totalPages}
  </span>

  <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage(currentPage + 1)}
    className="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:opacity-50"
  >
    Next
  </button>
</div>

      </div>
    </main>
  );
};

export default MainSection;