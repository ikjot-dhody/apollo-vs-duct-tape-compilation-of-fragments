// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

export type Role = "ADMIN" | "MODERATOR" | "USER";
export type operationsGetUserQueryVariables = {
    id: string;
};
export type operationsGetUserQueryResponse = {
    readonly user: {
        readonly id?: string | undefined;
        readonly name?: string | undefined;
        readonly email?: string | undefined;
        readonly age?: number | null | undefined;
        readonly createdAt?: string | undefined;
        readonly role?: Role | undefined;
        readonly permissions?: ReadonlyArray<string> | undefined;
        readonly department?: string | undefined;
        readonly expiresAt?: string | undefined;
    } | null;
};
export type operationsGetUserQuery = {
    readonly response: operationsGetUserQueryResponse;
    readonly variables: operationsGetUserQueryVariables;
};


export const documents: import("@graphitation/apollo-react-relay-duct-tape-compiler").CompiledArtefactModule = (function(){
var v0 = {
  "kind": "Name",
  "value": "id"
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
  "name": (v0/*: any*/)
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
},
v7 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "createdAt"
  }
},
v8 = {
  "kind": "Document",
  "definitions": [
    {
      "kind": "OperationDefinition",
      "operation": "query",
      "name": {
        "kind": "Name",
        "value": "operationsGetUserQuery"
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
                "value": "ID"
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
              "value": "user"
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
                      (v6/*: any*/),
                      (v7/*: any*/)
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
                      },
                      {
                        "kind": "Field",
                        "name": {
                          "kind": "Name",
                          "value": "permissions"
                        }
                      },
                      {
                        "kind": "Field",
                        "name": {
                          "kind": "Name",
                          "value": "department"
                        }
                      },
                      (v7/*: any*/)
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
                      (v4/*: any*/),
                      {
                        "kind": "Field",
                        "name": {
                          "kind": "Name",
                          "value": "expiresAt"
                        }
                      },
                      (v7/*: any*/)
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
};
return {
  "executionQueryDocument": (v8/*: any*/),
  "watchQueryDocument": (v8/*: any*/)
};
})();

export default documents;