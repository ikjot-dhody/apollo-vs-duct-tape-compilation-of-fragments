// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

export type Role = "ADMIN" | "MODERATOR" | "USER";
export type UpdateUserInput = {
    id: string;
    name?: string | null | undefined;
    email?: string | null | undefined;
    age?: number | null | undefined;
    role?: Role | null | undefined;
};
export type operationsUpdateUserMutationVariables = {
    input: UpdateUserInput;
};
export type operationsUpdateUserMutationResponse = {
    readonly updateUser: {
        readonly user: {
            readonly id?: string | undefined;
            readonly name?: string | undefined;
            readonly email?: string | undefined;
            readonly age?: number | null | undefined;
            readonly role?: Role | undefined;
        };
    };
};
export type operationsUpdateUserMutation = {
    readonly response: operationsUpdateUserMutationResponse;
    readonly variables: operationsUpdateUserMutationVariables;
};


export const documents: import("@graphitation/apollo-react-relay-duct-tape-compiler").CompiledArtefactModule = (function(){
var v0 = {
  "kind": "Name",
  "value": "input"
},
v1 = {
  "kind": "Variable",
  "name": (v0/*: any*/)
},
v2 = {
  "kind": "Name",
  "value": "__typename"
},
v3 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "id"
  }
},
v4 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "name"
  }
},
v5 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "email"
  }
},
v6 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "age"
  }
};
return {
  "executionQueryDocument": {
    "kind": "Document",
    "definitions": [
      {
        "kind": "OperationDefinition",
        "operation": "mutation",
        "name": {
          "kind": "Name",
          "value": "operationsUpdateUserMutation"
        },
        "variableDefinitions": [
          {
            "kind": "VariableDefinition",
            "variable": (v1/*: any*/),
            "type": {
              "kind": "NonNullType",
              "type": {
                "kind": "NamedType",
                "name": {
                  "kind": "Name",
                  "value": "UpdateUserInput"
                }
              }
            }
          }
        ],
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            {
              "kind": "Field",
              "name": {
                "kind": "Name",
                "value": "updateUser"
              },
              "arguments": [
                {
                  "kind": "Argument",
                  "name": (v0/*: any*/),
                  "value": (v1/*: any*/)
                }
              ],
              "selectionSet": {
                "kind": "SelectionSet",
                "selections": [
                  {
                    "kind": "Field",
                    "name": {
                      "kind": "Name",
                      "value": "user"
                    },
                    "selectionSet": {
                      "kind": "SelectionSet",
                      "selections": [
                        {
                          "kind": "Field",
                          "name": (v2/*: any*/)
                        },
                        {
                          "kind": "InlineFragment",
                          "typeCondition": {
                            "kind": "NamedType",
                            "name": {
                              "kind": "Name",
                              "value": "BaseUser"
                            }
                          },
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v3/*: any*/),
                              (v4/*: any*/),
                              (v5/*: any*/),
                              (v6/*: any*/)
                            ]
                          }
                        },
                        {
                          "kind": "InlineFragment",
                          "typeCondition": {
                            "kind": "NamedType",
                            "name": {
                              "kind": "Name",
                              "value": "AdminUser"
                            }
                          },
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v3/*: any*/),
                              (v4/*: any*/),
                              (v5/*: any*/),
                              (v6/*: any*/),
                              {
                                "kind": "Field",
                                "name": {
                                  "kind": "Name",
                                  "value": "role"
                                }
                              }
                            ]
                          }
                        },
                        {
                          "kind": "InlineFragment",
                          "typeCondition": {
                            "kind": "NamedType",
                            "name": {
                              "kind": "Name",
                              "value": "GuestUser"
                            }
                          },
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v3/*: any*/),
                              (v4/*: any*/)
                            ]
                          }
                        },
                        {
                          "kind": "InlineFragment",
                          "typeCondition": {
                            "kind": "NamedType",
                            "name": {
                              "kind": "Name",
                              "value": "Node"
                            }
                          },
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              {
                                "kind": "Field",
                                "alias": {
                                  "kind": "Name",
                                  "value": "__isNode"
                                },
                                "name": (v2/*: any*/)
                              },
                              (v3/*: any*/)
                            ]
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  }
};
})();

export default documents;