export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type AdminUser = Node & {
  __typename?: 'AdminUser';
  age?: Maybe<Scalars['Int']['output']>;
  createdAt: Scalars['String']['output'];
  department: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  permissions: Array<Scalars['String']['output']>;
  role: Role;
};

export type BaseUser = Node & {
  __typename?: 'BaseUser';
  age?: Maybe<Scalars['Int']['output']>;
  createdAt: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Comment = Node & {
  __typename?: 'Comment';
  author: BaseUser;
  body: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  post: Post;
};

export type CommentConnection = {
  __typename?: 'CommentConnection';
  edges: Array<CommentEdge>;
  pageInfo: PageInfo;
};

export type CommentEdge = {
  __typename?: 'CommentEdge';
  cursor: Scalars['String']['output'];
  node: Comment;
};

export type CreateUserInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  role: Role;
};

export type CreateUserPayload = {
  __typename?: 'CreateUserPayload';
  user: User;
};

export type DeleteUserPayload = {
  __typename?: 'DeleteUserPayload';
  deletedId: Scalars['ID']['output'];
  success: Scalars['Boolean']['output'];
};

export type GuestUser = Node & {
  __typename?: 'GuestUser';
  createdAt: Scalars['String']['output'];
  expiresAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createUser: CreateUserPayload;
  deleteUser: DeleteUserPayload;
  updateUser: UpdateUserPayload;
};


export type MutationCreateUserArgs = {
  input: CreateUserInput;
};


export type MutationDeleteUserArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateUserArgs = {
  input: UpdateUserInput;
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type Notification = Node & {
  __typename?: 'Notification';
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  message: Scalars['String']['output'];
  read: Scalars['Boolean']['output'];
};

export type NotificationConnection = {
  __typename?: 'NotificationConnection';
  edges: Array<NotificationEdge>;
  pageInfo: PageInfo;
};

export type NotificationEdge = {
  __typename?: 'NotificationEdge';
  cursor: Scalars['String']['output'];
  node: Notification;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type Post = Node & {
  __typename?: 'Post';
  author: BaseUser;
  body: Scalars['String']['output'];
  comments: CommentConnection;
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  status: PostStatus;
  tags: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['String']['output']>;
};


export type PostCommentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PostConnection = {
  __typename?: 'PostConnection';
  edges: Array<PostEdge>;
  pageInfo: PageInfo;
};

export type PostEdge = {
  __typename?: 'PostEdge';
  cursor: Scalars['String']['output'];
  node: Post;
};

export enum PostStatus {
  Archived = 'ARCHIVED',
  Draft = 'DRAFT',
  Published = 'PUBLISHED'
}

export type Query = {
  __typename?: 'Query';
  user?: Maybe<User>;
  users: UserConnection;
  viewer: Viewer;
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};


export type QueryUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export enum Role {
  Admin = 'ADMIN',
  Moderator = 'MODERATOR',
  User = 'USER'
}

export type UpdateUserInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Role>;
};

export type UpdateUserPayload = {
  __typename?: 'UpdateUserPayload';
  user: User;
};

export type User = AdminUser | BaseUser | GuestUser;

export type UserConnection = {
  __typename?: 'UserConnection';
  edges: Array<UserEdge>;
  pageInfo: PageInfo;
};

export type UserEdge = {
  __typename?: 'UserEdge';
  cursor: Scalars['String']['output'];
  node: User;
};

export type Viewer = {
  __typename?: 'Viewer';
  id: Scalars['ID']['output'];
  notifications: NotificationConnection;
  user: User;
};


export type ViewerNotificationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BaseUserFieldsFragment = { __typename?: 'BaseUser', id: string, name: string, email: string, age?: number | null, createdAt: string };

export type AdminUserFieldsFragment = { __typename?: 'AdminUser', id: string, name: string, email: string, age?: number | null, role: Role, permissions: Array<string>, department: string, createdAt: string };

export type GuestUserFieldsFragment = { __typename?: 'GuestUser', id: string, name: string, expiresAt: string, createdAt: string };

export type GetUserQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetUserQuery = { __typename?: 'Query', user?:
    | { __typename?: 'AdminUser', id: string, name: string, email: string, age?: number | null, role: Role, permissions: Array<string>, department: string, createdAt: string }
    | { __typename?: 'BaseUser', id: string, name: string, email: string, age?: number | null, createdAt: string }
    | { __typename?: 'GuestUser', id: string, name: string, expiresAt: string, createdAt: string }
   | null };

export type GetUsersQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetUsersQuery = { __typename?: 'Query', users: { __typename?: 'UserConnection', edges: Array<{ __typename?: 'UserEdge', cursor: string, node:
        | { __typename?: 'AdminUser', id: string, name: string, email: string, age?: number | null, role: Role, permissions: Array<string>, department: string, createdAt: string }
        | { __typename?: 'BaseUser', id: string, name: string, email: string, age?: number | null, createdAt: string }
        | { __typename?: 'GuestUser', id: string, name: string, expiresAt: string, createdAt: string }
       }>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } };

export type GetViewerQueryVariables = Exact<{ [key: string]: never; }>;


export type GetViewerQuery = { __typename?: 'Query', viewer: { __typename?: 'Viewer', id: string, user:
      | { __typename?: 'AdminUser', id: string, name: string, email: string, age?: number | null, role: Role, permissions: Array<string>, department: string, createdAt: string }
      | { __typename?: 'BaseUser', id: string, name: string, email: string, age?: number | null, createdAt: string }
      | { __typename?: 'GuestUser', id: string, name: string, expiresAt: string, createdAt: string }
    , notifications: { __typename?: 'NotificationConnection', edges: Array<{ __typename?: 'NotificationEdge', node: { __typename?: 'Notification', id: string, message: string, read: boolean, createdAt: string } }>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } } };

export type GetUserWithPostsQueryVariables = Exact<{
  id: Scalars['ID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetUserWithPostsQuery = { __typename?: 'Query', user?:
    | { __typename?: 'AdminUser', id: string, name: string, department: string }
    | { __typename?: 'BaseUser', id: string, name: string }
    | { __typename?: 'GuestUser' }
   | null };

export type CreateUserMutationVariables = Exact<{
  input: CreateUserInput;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', createUser: { __typename?: 'CreateUserPayload', user:
      | { __typename?: 'AdminUser', id: string, name: string, email: string, age?: number | null, role: Role, permissions: Array<string>, department: string, createdAt: string }
      | { __typename?: 'BaseUser', id: string, name: string, email: string, age?: number | null, createdAt: string }
      | { __typename?: 'GuestUser', id: string, name: string, expiresAt: string, createdAt: string }
     } };

export type UpdateUserMutationVariables = Exact<{
  input: UpdateUserInput;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser: { __typename?: 'UpdateUserPayload', user:
      | { __typename?: 'AdminUser', id: string, name: string, email: string, age?: number | null, role: Role, permissions: Array<string>, department: string, createdAt: string }
      | { __typename?: 'BaseUser', id: string, name: string, email: string, age?: number | null, createdAt: string }
      | { __typename?: 'GuestUser', id: string, name: string, expiresAt: string, createdAt: string }
     } };

export type DeleteUserMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteUserMutation = { __typename?: 'Mutation', deleteUser: { __typename?: 'DeleteUserPayload', deletedId: string, success: boolean } };
