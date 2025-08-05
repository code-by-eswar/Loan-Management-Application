import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
  .get("http://localhost:8080/api/admin/users/role/BORROWER", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
      .then((res) => {
        setUsers(res.data);
        setFiltered(res.data);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, []);

  useEffect(() => {
    filterAndSort();
  }, [search, sortField, sortOrder, users]);

  const filterAndSort = () => {
    let data = [...users];

    if (search.trim()) {
      const query = search.toLowerCase();
      data = data.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    data.sort((a, b) => {
      const valA = a[sortField]?.toString().toLowerCase();
      const valB = b[sortField]?.toString().toLowerCase();
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    setFiltered(data);
  };

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 via-purple-100 to-pink-100 min-h-screen animate-fade-in">
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl p-8 transition-all duration-500 hover:scale-[1.01] hover:shadow-purple-300/40">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 mb-8 border-b-2 border-purple-200 pb-3 animate-slide-down">
          👥 Borrower User Management
        </h1>

        <div className="mb-8 flex flex-col md:flex-row md:items-center gap-4">
          <input
            type="text"
            placeholder="🔍 Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 px-5 py-3 border-2 border-purple-200 rounded-xl shadow-md focus:outline-none focus:ring-4 focus:ring-purple-300/40 transition-all duration-300 text-lg"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border-2 border-purple-100 shadow-lg animate-fade-in-up">
          <table className="min-w-full divide-y divide-purple-200">
            <thead className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 uppercase text-base font-bold animate-fade-in">
              <tr>
                <th
                  className="px-7 py-4 text-left cursor-pointer hover:text-purple-900 transition-colors duration-200 select-none group"
                  onClick={() => toggleSort("id")}
                >
                  <span className="flex items-center gap-1">
                    ID
                    {sortField === "id" && (
                      <span className={`transition-transform duration-200 ${sortOrder === "asc" ? "rotate-0" : "rotate-180"}`}>▲</span>
                    )}
                  </span>
                </th>
                <th
                  className="px-7 py-4 text-left cursor-pointer hover:text-purple-900 transition-colors duration-200 select-none group"
                  onClick={() => toggleSort("name")}
                >
                  <span className="flex items-center gap-1">
                    Name
                    {sortField === "name" && (
                      <span className={`transition-transform duration-200 ${sortOrder === "asc" ? "rotate-0" : "rotate-180"}`}>▲</span>
                    )}
                  </span>
                </th>
                <th className="px-7 py-4 text-left">Email</th>
                <th className="px-7 py-4 text-left">Role</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-purple-50 text-gray-700">
              {filtered.length > 0 ? (
                filtered.map((user, idx) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 group animate-fade-in-up"
                    style={{ animationDelay: `${idx * 40}ms` }}
                  >
                    <td className="px-7 py-4 font-semibold transition-colors duration-200 group-hover:text-purple-700">{user.id}</td>
                    <td className="px-7 py-4 font-medium transition-colors duration-200 group-hover:text-purple-700">{user.name}</td>
                    <td className="px-7 py-4">{user.email}</td>
                    <td className="px-7 py-4">
                      <span className="inline-block bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 px-3 py-1 rounded-full text-xs font-bold shadow-sm animate-pulse">
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-purple-400 animate-fade-in">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
// Tailwind custom animations (add to your global CSS if not present):
// .animate-fade-in { @apply opacity-0 animate-[fade-in_0.7s_ease-in-out_forwards]; }
// .animate-fade-in-up { @apply opacity-0 animate-[fade-in-up_0.7s_ease-in-out_forwards]; }
// .animate-slide-down { @apply opacity-0 animate-[slide-down_0.7s_ease-in-out_forwards]; }
// @keyframes fade-in { to { opacity: 1; } }
// @keyframes fade-in-up { to { opacity: 1; transform: translateY(0); } }
// @keyframes slide-down { to { opacity: 1; transform: translateY(0); } }
  );
}
