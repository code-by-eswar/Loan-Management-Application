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
    <>
      <h1 className="text-xl font-bold text-blue-800 mb-3 tracking-tight">Borrower User Management</h1>
      <div className="mb-3 flex flex-col md:flex-row md:items-center gap-2">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 px-2 py-1 border rounded shadow text-xs"
        />
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-xs">
          <thead className="bg-purple-100 text-purple-700 uppercase font-semibold">
            <tr>
              <th
                className="p-2 text-left cursor-pointer select-none"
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
                className="p-2 text-left cursor-pointer select-none"
                onClick={() => toggleSort("name")}
              >
                <span className="flex items-center gap-1">
                  Name
                  {sortField === "name" && (
                    <span className={`transition-transform duration-200 ${sortOrder === "asc" ? "rotate-0" : "rotate-180"}`}>▲</span>
                  )}
                </span>
              </th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Role</th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {filtered.length > 0 ? (
              filtered.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-purple-50 transition-all"
                >
                  <td className="p-2 font-semibold">{user.id}</td>
                  <td className="p-2 font-medium">{user.name}</td>
                  <td className="p-2">{user.email}</td>
                  <td className="p-2">
                    <span className="inline-block bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full text-xs font-bold">
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4 text-purple-400">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
