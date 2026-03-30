import { gql } from "@apollo/client";

const BASE_USER_FRAGMENT = gql`
  fragment BaseUserFields on BaseUser {
    id
    name
    email
    age
    createdAt
  }
`;

const ADMIN_USER_FRAGMENT = gql`
  fragment AdminUserFields on AdminUser {
    id
    name
    email
    age
    role
    permissions
    department
    createdAt
  }
`;

const GUEST_USER_FRAGMENT = gql`
  fragment GuestUserFields on GuestUser {
    id
    name
    expiresAt
    createdAt
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...BaseUserFields
      ...AdminUserFields
      ...GuestUserFields
    }
  }
  ${BASE_USER_FRAGMENT}
  ${ADMIN_USER_FRAGMENT}
  ${GUEST_USER_FRAGMENT}
`;

export const GET_USERS = gql`
  query GetUsers($first: Int, $after: String) {
    users(first: $first, after: $after) {
      edges {
        node {
          ...BaseUserFields
          ...AdminUserFields
          ...GuestUserFields
        }
        cursor
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
  ${BASE_USER_FRAGMENT}
  ${ADMIN_USER_FRAGMENT}
  ${GUEST_USER_FRAGMENT}
`;

export const GET_VIEWER = gql`
  query GetViewer {
    viewer {
      id
      user {
        ...BaseUserFields
        ...AdminUserFields
        ...GuestUserFields
      }
      notifications(first: 10) {
        edges {
          node {
            id
            message
            read
            createdAt
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${BASE_USER_FRAGMENT}
  ${ADMIN_USER_FRAGMENT}
  ${GUEST_USER_FRAGMENT}
`;

export const GET_USER_WITH_POSTS = gql`
  query GetUserWithPosts($id: ID!, $first: Int, $after: String) {
    user(id: $id) {
      ... on BaseUser {
        id
        name
      }
      ... on AdminUser {
        id
        name
        department
      }
    }
  }
`;

export const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      user {
        ...BaseUserFields
        ...AdminUserFields
        ...GuestUserFields
      }
    }
  }
  ${BASE_USER_FRAGMENT}
  ${ADMIN_USER_FRAGMENT}
  ${GUEST_USER_FRAGMENT}
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($input: UpdateUserInput!) {
    updateUser(input: $input) {
      user {
        ...BaseUserFields
        ...AdminUserFields
        ...GuestUserFields
      }
    }
  }
  ${BASE_USER_FRAGMENT}
  ${ADMIN_USER_FRAGMENT}
  ${GUEST_USER_FRAGMENT}
`;

export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id) {
      deletedId
      success
    }
  }
`;
