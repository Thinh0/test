"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/services/auth";
import api from "@/services/api";
import UserModal from "@/components/UserModal";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const router = useRouter();

  const pageSize = 5;

  useEffect(() => {
    // redirect guests before loading protected user data
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    // load the initial table data when the page first renders
    loadUsers();
  }, [router]);

  async function loadUsers() {
    try {
      // read the latest users from the backend API
      const response = await api.get("/users");

      setUsers(response.data);
    } catch (error) {
      console.error("Failed to load users", error);
    }
  }

  async function createUser(data) {
    try {
      // create the user then refresh the table with the saved data
      await api.post("/users", data);

      await loadUsers();

      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to create user", error);
    }
  }

  async function updateUser(data) {
    try {
      // save changes for the user currently selected in the modal
      await api.put(`/users/${selectedUser.id}`, data);

      await loadUsers();

      setSelectedUser(null);
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to update user", error);
    }
  }

  async function deleteUser(id) {
    const confirmed = window.confirm("Delete this user?");

    if (!confirmed) return;

    try {
      await api.delete(`/users/${id}`);

      await loadUsers();
    } catch (error) {
      console.error("Failed to delete user", error);
    }
  }

  function openCreateModal() {
    // no selected user means the modal is in create mode
    setSelectedUser(null);
    setIsModalOpen(true);
  }

  function openEditModal(user) {
    // passing a user fills the modal for edit mode
    setSelectedUser(user);
    setIsModalOpen(true);
  }

  const filteredUsers = useMemo(() => {
    // filter locally so the table updates as the user types
    return users.filter((user) => {
      const search = searchTerm.toLowerCase();

      return (
        user.username
          ?.toLowerCase()
          .includes(search) ||
        user.email
          ?.toLowerCase()
          .includes(search)
      );
    });
  }, [users, searchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const paginatedUsers = useMemo(() => {
    // show only the users that belong on the current page
    const start = (currentPage - 1) * pageSize;

    const end = start + pageSize;

    return filteredUsers.slice(start, end);
  }, [filteredUsers, currentPage]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Management</h1>

      <hr />

      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <label>
          Search User:
        </label>

        <br />

        <input
          type="text"
          placeholder="Search by username or email"
          value={searchTerm}
          onChange={(e) => {
            // restart pagination when a new search changes the result set
            setCurrentPage(1);
            setSearchTerm(
              e.target.value
            );
          }}
          style={{
            width: "300px",
            marginTop: "5px",
          }}
        />
      </div>

      <button
        onClick={openCreateModal}
        style={{
          marginBottom: "20px",
        }}
      >
        Create User
      </button>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginatedUsers.map(
            (user) => (
              <tr key={user.id}>
                <td>{user.id}</td>

                <td>
                  {user.username}
                </td>

                <td>
                  {user.email}
                </td>

                <td>
                  <button
                    onClick={() =>
                      openEditModal(
                        user
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteUser(
                        user.id
                      )
                    }
                    style={{
                      marginLeft:
                        "10px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <button
          disabled={
            currentPage === 1
          }
          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }
        >
          Previous
        </button>

        <span>
          Page {currentPage} of{" "}
          {totalPages || 1}
        </span>

        <button
          disabled={
            currentPage ===
            totalPages ||
            totalPages === 0
          }
          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }
        >
          Next
        </button>
      </div>

      {isModalOpen && (
        <UserModal
          key={selectedUser?.id ?? "create"}
          isOpen={isModalOpen}
          user={selectedUser}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedUser(null);
          }}
          onSave={(data) => {
            // the same modal handles both create and edit actions
            if (selectedUser) {
              updateUser(data);
            } else {
              createUser(data);
            }
          }}
        />
      )}
    </div>
  );
}
