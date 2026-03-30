import React from "react";
import type { operationsGetUsersQueryResponse } from "./__generated__/operationsGetUsersQuery.graphql";
import type { User } from "./types";
// -------------------------------------------------------
// The duct-tape generated type for a user node is FLAT:
//
// {
//   readonly id?: string | undefined;
//   readonly name?: string | undefined;
//   readonly email?: string | undefined;
//   readonly role?: Role | undefined;
//   readonly permissions?: ReadonlyArray<string> | undefined;
//   readonly department?: string | undefined;
//   readonly expiresAt?: string | undefined;
// }
//
// ALL fields from ALL union members are merged into ONE
// type with everything optional. No __typename, no
// discriminated union, no type narrowing possible.
// -------------------------------------------------------

type UserNode = User;

// --- Child component — CANNOT narrow by type, must guard every field ---

function UserCard({ user }: { user: UserNode }) {
  // We have to guess the "kind" from which fields are present
  const isAdmin = !!user.department;
  const isGuest = !!user.expiresAt && !user.email;

  return (
    <div
      style={{
        border: `1px solid ${isAdmin ? "#F44336" : isGuest ? "#FF9800" : "#4CAF50"}`,
        borderRadius: 8,
        padding: 12,
        margin: 8,
      }}
    >
      <h3>
        {isAdmin ? "🛡️ Admin" : isGuest ? "👻 Guest" : "👤 Base"} User
      </h3>
      {/* Every field needs ?. because everything is optional */}
      <p><strong>Name:</strong> {user.name ?? "N/A"}</p>
      {user.email && <p><strong>Email:</strong> {user.email}</p>}
      {user.role && <p><strong>Role:</strong> {user.role}</p>}
      {user.department && <p><strong>Department:</strong> {user.department}</p>}
      {user.permissions && (
        <p><strong>Permissions:</strong> {user.permissions.join(", ")}</p>
      )}
      {user.expiresAt && <p><strong>Expires:</strong> {user.expiresAt}</p>}
    </div>
  );
}

// --- Mock data matching the duct-tape flattened shape ---

const MOCK_DATA: operationsGetUsersQueryResponse = {
  users: {
    edges: [
      {
        cursor: "c1",
        node: {
          id: "1",
          name: "Alice Johnson",
          email: "alice@example.com",
        },
      },
      {
        cursor: "c2",
        node: {
          id: "2",
          name: "Bob Smith",
          email: "bob@example.com",
          role: "ADMIN",
          permissions: ["users:write", "posts:delete", "settings:admin"],
          department: "Engineering",
        },
      },
      {
        cursor: "c3",
        node: {
          id: "3",
          name: "Charlie Guest",
          expiresAt: "2026-04-30",
        },
      },
      {
        cursor: "c4",
        node: {
          id: "4",
          name: "Diana Prince",
          email: "diana@example.com",
        },
      },
    ],
    pageInfo: {
      hasNextPage: false,
      endCursor: "c4",
    },
  },
};

export function UsersPage() {
  // In real code: const { data } = useQuery(GetUsersQuery);
  const data = MOCK_DATA;

  return (
    <div>
      <h2>Users List ({data.users.edges.length})</h2>
      <p style={{ background: "#fff3e0", padding: 8, borderRadius: 4 }}>
        ⚠️ Duct-tape flattens union into one type — all fields are optional.
        <br />No <code>__typename</code>, no discriminated union, no type narrowing.
        <br />You must null-check every field.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.users.edges.map((edge) => (
          <UserCard key={edge.node.id} user={edge.node} />
        ))}
      </div>
    </div>
  );
}

