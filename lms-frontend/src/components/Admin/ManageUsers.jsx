import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiSearch } from "react-icons/fi";
import { Users } from "lucide-react";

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
        headers: { Authorization: `Bearer ${token}` },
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
    <div className="">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        
        <h1 className="text-2xl font-extrabold text-blue-800 tracking-tight">
          Borrower User Management
        </h1>
      </div>

      {/* Search Bar */}
      <div className="mb-5 flex items-center w-full md:w-1/3 bg-white rounded-full shadow px-3 py-2 border border-gray-200">
        <FiSearch className="text-blue-500 mr-2" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none text-sm bg-transparent"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border bg-white shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800">
            <tr>
              {["id", "name"].map((field) => (
                <th
                  key={field}
                  className="p-3 text-left cursor-pointer select-none"
                  onClick={() => toggleSort(field)}
                >
                  <span className="flex items-center gap-1 font-semibold">
                    {field === "id" ? "ID" : "Name"}
                    {sortField === field && (
                      <span
                        className={`transition-transform duration-200 ${
                          sortOrder === "asc" ? "rotate-0" : "rotate-180"
                        }`}
                      >
                        ▲
                      </span>
                    )}
                  </span>
                </th>
              ))}
              <th className="p-3 text-left font-semibold">Email</th>
              <th className="p-3 text-left font-semibold">Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-blue-50 hover:shadow-sm transition-all duration-200"
                >
                  <td className="p-3 font-semibold text-gray-800">{user.id}</td>
                  <td className="p-3 font-medium">{user.name}</td>
                  <td className="p-3 text-gray-600">{user.email}</td>
                  <td className="p-3">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs shadow">
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-gray-400 italic"
                >
                  No users found ✨
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
