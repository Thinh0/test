"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {logout} from "@/services/auth";

export default function Sidebar() {
  const router = useRouter();

  function handleLogout() {
    // clear the token before returning to the login page
    logout();

    router.push("/login");
  }

  return (
    <div
      style={{
        width: "220px",
        background:
          "#f4f4f4",
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <h2>Admin</h2>

      <nav
        style={{
          display: "flex",
          flexDirection:
            "column",
          gap: "10px",
        }}
      >
        <Link href="/dashboard">
          Dashboard
        </Link>

        <Link href="/users">
          User Manager
        </Link>

        <button
          onClick={
            handleLogout
          }
        >
          Logout
        </button>
      </nav>
    </div>
  );
}
