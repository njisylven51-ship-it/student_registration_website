import React, { useState, useEffect } from "react";

interface Student {
  id: number;
  name: string;
  email: string;
  gender: string;
  dob: string;
  phone: string;
  department: string;
  level: string;
  photo: string;
}

const Student_list: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [pendingDeletes, setPendingDeletes] = useState<{
    [key: number]: NodeJS.Timeout;
  }>({});
  const BACKEND_URL = "http://127.0.0.1:8000";

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/students`);
      if (!res.ok) throw new Error("Failed to fetch students");
      const data: Student[] = await res.json();
      setStudents(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const confirmDelete = async (id: number) => {
    try {
      const res = await fetch(`${BACKEND_URL}/students/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Backend delete failed");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteStudent = (id: number) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));

    const timer = setTimeout(() => {
      confirmDelete(id);
      setPendingDeletes((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }, 4000);

    setPendingDeletes((prev) => ({ ...prev, [id]: timer }));
  };

  const undoDelete = (id: number) => {
    const timer = pendingDeletes[id];
    if (timer) clearTimeout(timer);

    setPendingDeletes((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });

    fetchStudents();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-6 relative">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-blue-700 mb-12">
        🎓 Registered Students
      </h1>

      {students.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No students registered yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {students.map((student) => (
            <div
              key={student.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-r from-blue-400 to-purple-500 flex justify-center items-center py-6">
                <img
                  src={`${BACKEND_URL}/uploads/${student.photo}`}
                  alt={student.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{student.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{student.email}</p>

                <div className="text-left space-y-1 text-sm text-gray-700">
                  <p><span className="font-medium text-gray-800">Phone:</span> {student.phone}</p>
                  <p><span className="font-medium text-gray-800">Gender:</span> {student.gender}</p>
                  <p><span className="font-medium text-gray-800">DOB:</span> {student.dob}</p>
                  <p><span className="font-medium text-gray-800">Department:</span> {student.department}</p>
                  <p><span className="font-medium text-gray-800">Level:</span> {student.level}</p>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-xl font-medium text-sm hover:opacity-90 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {Object.keys(pendingDeletes).length > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white shadow-xl rounded-xl px-6 py-4 flex items-center gap-4 border border-blue-200">
          <p className="text-sm text-gray-700">Student removed. Undo?</p>
          {Object.keys(pendingDeletes).map((id) => (
            <button
              key={id}
              onClick={() => undoDelete(Number(id))}
              className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:opacity-90"
            >
              Undo
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Student_list;