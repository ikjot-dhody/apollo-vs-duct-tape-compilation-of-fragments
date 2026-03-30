import React from "react";
import type {
  GetUsersQuery,
  Role,
} from "./__generated__/types";

// -------------------------------------------------------
// The Apollo generated union type for a user node is:
//
//   | { __typename?: 'AdminUser', id, name, email, age?, role, permissions, department, createdAt }
//   | { __typename?: 'BaseUser',  id, name, email, age?, createdAt }
//   | { __typename?: 'GuestUser', id, name, expiresAt, createdAt }
//
// This is a proper discriminated union — you MUST narrow
// via __typename before accessing variant-specific fields.
// -------------------------------------------------------

type UserNode = GetUsersQuery["users"]["edges"][number]["node"];

// --- Child components that receive a UserNode prop ---

function BaseUserCard({ user }: { user: Extract<UserNode, { __typename?: "BaseUser" }> }) {
  return (
    <div style={{ border: "1px solid #4CAF50", borderRadius: 8, padding: 12, margin: 8 }}>
      <h3>👤 Base User</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Age:</strong> {user.age ?? "N/A"}</p>
      <p><strong>Created:</strong> {user.createdAt}</p>
    </div>
  );
}

function AdminUserCard({ user }: { user: Extract<UserNode, { __typename?: "AdminUser" }> }) {
  return (
    <div style={{ border: "1px solid #F44336", borderRadius: 8, padding: 12, margin: 8 }}>
      <h3>🛡️ Admin User</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Department:</strong> {user.department}</p>
      <p><strong>Permissions:</strong> {user.permissions.join(", ")}</p>
      <p><strong>Created:</strong> {user.createdAt}</p>
    </div>
  );
}

function GuestUserCard({ user }: { user: Extract<UserNode, { __typename?: "GuestUser" }> }) {
  return (
    <div style={{ border: "1px solid #FF9800", borderRadius: 8, padding: 12, margin: 8 }}>
      <h3>👻 Guest User</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Expires:</strong> {user.expiresAt}</p>
      <p><strong>Created:</strong> {user.createdAt}</p>
    </div>
  );
}

// --- Parent component renders the correct card based on __typename ---

function UserCard({ user }: { user: UserNode }) {
  switch (user.__typename) {
    case "BaseUser":
      return <BaseUserCard user={user} />;
    case "AdminUser":
      return <AdminUserCard user={user} />;
    case "GuestUser":
      return <GuestUserCard user={user} />;
    default:
      return <div>Unknown user type</div>;
  }
}

// --- Mock data typed to the generated query response ---

const MOCK_DATA: GetUsersQuery = {
  __typename: "Query",
  users: {
    __typename: "UserConnection",
    edges: [
      {
        __typename: "UserEdge",
        cursor: "c1",
        node: {
          __typename: "BaseUser",
          id: "1",
          name: "Alice Johnson",
          email: "alice@example.com",
          age: 30,
          createdAt: "2025-01-15",
        },
      },
      {
        __typename: "UserEdge",
        cursor: "c2",
        node: {
          __typename: "AdminUser",
          id: "2",
          name: "Bob Smith",
          email: "bob@example.com",
          age: 42,
          role: "ADMIN" as Role,
          permissions: ["users:write", "posts:delete", "settings:admin"],
          department: "Engineering",
          createdAt: "2024-06-01",
        },
      },
      {
        __typename: "UserEdge",
        cursor: "c3",
        node: {
          __typename: "GuestUser",
          id: "3",
          name: "Charlie Guest",
          expiresAt: "2026-04-30",
          createdAt: "2026-03-01",
        },
      },
      {
        __typename: "UserEdge",
        cursor: "c4",
        node: {
          __typename: "BaseUser",
          id: "4",
          name: "Diana Prince",
          email: "diana@example.com",
          age: null,
          createdAt: "2025-11-20",
        },
      },
    ],
    pageInfo: {
      __typename: "PageInfo",
      hasNextPage: false,
      endCursor: "c4",
    },
  },
};

export function UsersPage() {
  // In real code: const { data } = useQuery<GetUsersQuery>(GET_USERS);
  const data = MOCK_DATA;

  return (
    <div>
      <h2>Users List ({data.users.edges.length})</h2>
      <p style={{ background: "#e8f5e9", padding: 8, borderRadius: 4 }}>
        ✅ Apollo uses <code>__typename</code> discriminated union — each variant is a distinct type.
        <br />TypeScript narrows correctly in the switch statement.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.users.edges.map((edge) => (
          <UserCard key={edge.node.id} user={edge.node} />
        ))}
      </div>
    </div>
  );
}
