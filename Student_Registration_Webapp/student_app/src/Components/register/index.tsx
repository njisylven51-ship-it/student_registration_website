import React, { useState, ChangeEvent, FormEvent } from "react";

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

const Registar: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    dob: "",
    phone: "",
    department: "",
    level: "",
    photo: null as File | null,
  });

  const BACKEND_URL = "http://127.0.0.1:8000";

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setForm({ ...form, photo: file });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const required = ["name", "email", "gender", "dob", "phone", "department", "level", "photo"];
    for (const field of required) {
      if ((form as any)[field] === "" || (form as any)[field] === null) {
        alert("Please complete all fields before submitting.");
        return;
      }
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null) formData.append(key, value as any);
    });

    try {
      const res = await fetch(`${BACKEND_URL}/students`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to register student");

      alert("Student registered successfully!");
      setForm({
        name: "",
        email: "",
        gender: "",
        dob: "",
        phone: "",
        department: "",
        level: "",
        photo: null,
      });
    } catch (err) {
      console.error(err);
      alert("Error submitting the student.");
    }
  };

  // ✅ Common input style
  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2 transition focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-00";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 text-center">
          <h1 className="text-3xl font-extrabold tracking-wide">Student Registration</h1>
          <p className="text-sm opacity-90 mt-1">Join your academic journey with us!</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Student Name"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@email.com"
                className={inputClass}
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* DOB */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Phone</label>
              <input
                type="number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+237 6XX XXX XXX"
                className={inputClass}
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Department</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Business Management">Business Management</option>
              </select>
            </div>

            {/* Level */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Level / Year</label>
              <select
                name="level"
                value={form.level}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select level</option>
                <option value="Level 100">Level 100</option>
                <option value="Level 200">Level 200</option>
                <option value="Level 300">Level 300</option>
                <option value="Level 400">Level 400</option>
              </select>
            </div>

            {/* Photo */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 font-semibold mb-1">Profile Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                className="w-full text-sm text-gray-600 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400"
              />
              {form.photo && (
                <div className="flex justify-center mt-4">
                  <img
                    src={URL.createObjectURL(form.photo)}
                    alt="Preview"
                    className="w-24 h-24 rounded-full object-cover border-4 border-blue-500 shadow-lg"
                  />
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:opacity-90 transition"
          >
            Register Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registar;
