// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

export type Role = "ADMIN" | "MODERATOR" | "USER";
export type operationsGetViewerQueryVariables = {};
export type operationsGetViewerQueryResponse = {
    readonly viewer: {
        readonly id: string;
        readonly user: {
            readonly id?: string | undefined;
            readonly name?: string | undefined;
            readonly email?: string | undefined;
            readonly role?: Role | undefined;
            readonly expiresAt?: string | undefined;
        };
        readonly notifications: {
            readonly edges: ReadonlyArray<{
                readonly node: {
                    readonly id: string;
                    readonly message: string;
                    readonly read: boolean;
                    readonly createdAt: string;
                };
            }>;
            readonly pageInfo: {
                readonly hasNextPage: boolean;
                readonly endCursor: string | null;
            };
        };
    };
};
export type operationsGetViewerQuery = {
    readonly response: operationsGetViewerQueryResponse;
    readonly variables: operationsGetViewerQueryVariables;
};


export const documents: import("@graphitation/apollo-react-relay-duct-tape-compiler").CompiledArtefactModule = (function(){
var v0 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "id"
  }
},
v1 = {
  "kind": "Name",
  "value": "__typename"
},
v2 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "name"
  }
},
v3 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "email"
  }
},
v4 = {
  "kind": "Document",
  "definitions": [
    {
      "kind": "OperationDefinition",
      "operation": "query",
      "name": {
        "kind": "Name",
        "value": "operationsGetViewerQuery"
      },
      "selectionSet": {
        "kind": "SelectionSet",
        "selections": [
          {
            "kind": "Field",
            "name": {
              "kind": "Name",
              "value": "viewer"
            },
            "selectionSet": {
              "kind": "SelectionSet",
              "selections": [
                (v0/*: any*/),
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
                        "name": (v1/*: any*/)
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
                            (v0/*: any*/),
                            (v2/*: any*/),
                            (v3/*: any*/)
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
                            (v0/*: any*/),
                            (v2/*: any*/),
                            (v3/*: any*/),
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
                            (v0/*: any*/),
                            (v2/*: any*/),
                            {
                              "kind": "Field",
                              "name": {
                                "kind": "Name",
                                "value": "expiresAt"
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
                              "name": (v1/*: any*/)
                            },
                            (v0/*: any*/)
                          ]
                        }
                      }
                    ]
                  }
                },
                {
                  "kind": "Field",
                  "name": {
                    "kind": "Name",
                    "value": "notifications"
                  },
                  "arguments": [
                    {
                      "kind": "Argument",
                      "name": {
                        "kind": "Name",
                        "value": "first"
                      },
                      "value": {
                        "kind": "IntValue",
                        "value": "10"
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
                          "value": "edges"
                        },
                        "selectionSet": {
                          "kind": "SelectionSet",
                          "selections": [
                            {
                              "kind": "Field",
                              "name": {
                                "kind": "Name",
                                "value": "node"
                              },
                              "selectionSet": {
                                "kind": "SelectionSet",
                                "selections": [
                                  (v0/*: any*/),
                                  {
                                    "kind": "Field",
                                    "name": {
                                      "kind": "Name",
                                      "value": "message"
                                    }
                                  },
                                  {
                                    "kind": "Field",
                                    "name": {
                                      "kind": "Name",
                                      "value": "read"
                                    }
                                  },
                                  {
                                    "kind": "Field",
                                    "name": {
                                      "kind": "Name",
                                      "value": "createdAt"
                                    }
                                  }
                                ]
                              }
                            }
                          ]
                        }
                      },
                      {
                        "kind": "Field",
                        "name": {
                          "kind": "Name",
                          "value": "pageInfo"
                        },
                        "selectionSet": {
                          "kind": "SelectionSet",
                          "selections": [
                            {
                              "kind": "Field",
                              "name": {
                                "kind": "Name",
                                "value": "hasNextPage"
                              }
                            },
                            {
                              "kind": "Field",
                              "name": {
                                "kind": "Name",
                                "value": "endCursor"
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
    }
  ]
};
return {
  "executionQueryDocument": (v4/*: any*/),
  "watchQueryDocument": (v4/*: any*/)
};
})();

export default documents;