// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

export type operationsGetUserWithPostsQueryVariables = {
    id: string;
};
export type operationsGetUserWithPostsQueryResponse = {
    readonly user: {
        readonly id?: string | undefined;
        readonly name?: string | undefined;
        readonly department?: string | undefined;
    } | null;
};
export type operationsGetUserWithPostsQuery = {
    readonly response: operationsGetUserWithPostsQueryResponse;
    readonly variables: operationsGetUserWithPostsQueryVariables;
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
  "kind": "Document",
  "definitions": [
    {
      "kind": "OperationDefinition",
      "operation": "query",
      "name": {
        "kind": "Name",
        "value": "operationsGetUserWithPostsQuery"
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
                      "value": "AdminUser"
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
                          "value": "department"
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
  "executionQueryDocument": (v5/*: any*/),
  "watchQueryDocument": (v5/*: any*/)
};
})();

export default documents;