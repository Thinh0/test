"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {isAuthenticated} from "@/services/auth";
import api from "@/services/api";

export default function DashboardPage() {
  const router = useRouter();

  const [users, setUsers] = useState([]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // keep guests out of the dashboard
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    // load users once so the dashboard can show summary information
    api
      .get("/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Failed to load dashboard", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [router]);

  // show the latest five users first
  const recentUsers = useMemo(() => users.slice(-5).reverse(),[users]);

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <div>
          <h1 style={titleStyle}>
            Dashboard
          </h1>

          <p style={subtitleStyle}>
            Overview of your admin workspace.
          </p>
        </div>
      </div>

      <div style={statsGridStyle}>
        <section style={cardStyle}>
          <p style={labelStyle}>
            Total Users
          </p>

          <strong style={valueStyle}>
            {isLoading
              ? "..."
              : users.length}
          </strong>
        </section>
      </div>

      <section style={panelStyle}>
        <div style={panelHeaderStyle}>
          <h2 style={sectionTitleStyle}>
            Recent Users
          </h2>

          <Link
            href="/users"
            style={textLinkStyle}
          >
            View all
          </Link>
        </div>

        {recentUsers.length === 0 ? (
          <p style={emptyStyle}>
            No users found.
          </p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>
                  Username
                </th>
                <th style={thStyle}>
                  Email
                </th>
              </tr>
            </thead>

            <tbody>
              {recentUsers.map((user) => (
                <tr key={user.id}>
                  <td style={tdStyle}>
                    {user.username}
                  </td>
                  <td style={tdStyle}>
                    {user.email}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

const pageStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
};

const titleStyle = {
  margin: 0,
};

const subtitleStyle = {
  margin: "6px 0 0",
  color: "#666",
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "16px",
};

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "18px",
  background: "white",
};

const labelStyle = {
  margin: "0 0 10px",
  color: "#666",
  fontSize: "14px",
};

const valueStyle = {
  display: "block",
  fontSize: "28px",
};

const panelStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "18px",
  background: "white",
};

const panelHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "12px",
};

const sectionTitleStyle = {
  margin: 0,
  fontSize: "20px",
};

const textLinkStyle = {
  color: "#2563eb",
  textDecoration: "none",
};

const emptyStyle = {
  color: "#666",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  textAlign: "left",
  borderBottom: "1px solid #ddd",
  padding: "10px 8px",
};

const tdStyle = {
  borderBottom: "1px solid #eee",
  padding: "10px 8px",
};
