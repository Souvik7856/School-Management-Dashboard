const StudentList = ({
  students,
  deleteStudent,
  setEditStudent,
}) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Student List
        </h2>

        <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg font-medium">
          Total: {students.length}
        </span>
      </div>

      {students.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg">
            No students found.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  ID
                </th>

                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  Student Name
                </th>

                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  Course
                </th>

                <th className="text-center px-4 py-3 font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {students.map((student, index) => (
                <tr
                  key={student.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-4">
                    {index + 1}
                  </td>

                  <td className="px-4 py-4 font-medium">
                    {student.name}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {student.course}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setEditStudent(student)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;