import { graphql } from "@graphitation/graphql-js-tag";

export const GetUserQuery = graphql`
  query operationsGetUserQuery($id: ID!) {
    user(id: $id) {
      ... on BaseUser {
        id
        name
        email
        age
        createdAt
      }
      ... on AdminUser {
        id
        name
        email
        age
        role
        permissions
        department
        createdAt
      }
      ... on GuestUser {
        id
        name
        expiresAt
        createdAt
      }
    }
  }
`;

export const GetUsersQuery = graphql`
  query operationsGetUsersQuery($first: Int, $after: String) {
    users(first: $first, after: $after) {
      edges {
        node {
          ... on BaseUser {
            id
            name
            email
          }
          ... on AdminUser {
            id
            name
            email
            role
            permissions
            department
          }
          ... on GuestUser {
            id
            name
            expiresAt
          }
        }
        cursor
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GetViewerQuery = graphql`
  query operationsGetViewerQuery {
    viewer {
      id
      user {
        ... on BaseUser {
          id
          name
          email
        }
        ... on AdminUser {
          id
          name
          email
          role
        }
        ... on GuestUser {
          id
          name
          expiresAt
        }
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
`;

export const GetUserWithPostsQuery = graphql`
  query operationsGetUserWithPostsQuery($id: ID!) {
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

export const CreateUserMutation = graphql`
  mutation operationsCreateUserMutation($input: CreateUserInput!) {
    createUser(input: $input) {
      user {
        ... on BaseUser {
          id
          name
          email
        }
        ... on AdminUser {
          id
          name
          email
          role
        }
        ... on GuestUser {
          id
          name
        }
      }
    }
  }
`;

export const UpdateUserMutation = graphql`
  mutation operationsUpdateUserMutation($input: UpdateUserInput!) {
    updateUser(input: $input) {
      user {
        ... on BaseUser {
          id
          name
          email
          age
        }
        ... on AdminUser {
          id
          name
          email
          age
          role
        }
        ... on GuestUser {
          id
          name
        }
      }
    }
  }
`;

export const DeleteUserMutation = graphql`
  mutation operationsDeleteUserMutation($id: ID!) {
    deleteUser(id: $id) {
      deletedId
      success
    }
  }
`;
