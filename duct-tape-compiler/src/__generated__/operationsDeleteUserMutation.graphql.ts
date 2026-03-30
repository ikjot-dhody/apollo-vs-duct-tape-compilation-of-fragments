// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

export type operationsDeleteUserMutationVariables = {
    id: string;
};
export type operationsDeleteUserMutationResponse = {
    readonly deleteUser: {
        readonly deletedId: string;
        readonly success: boolean;
    };
};
export type operationsDeleteUserMutation = {
    readonly response: operationsDeleteUserMutationResponse;
    readonly variables: operationsDeleteUserMutationVariables;
};


export const documents: import("@graphitation/apollo-react-relay-duct-tape-compiler").CompiledArtefactModule = (function(){
var v0 = {
  "kind": "Name",
  "value": "id"
},
v1 = {
  "kind": "Variable",
  "name": (v0/*: any*/)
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
          "value": "operationsDeleteUserMutation"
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
                "value": "deleteUser"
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
                      "value": "deletedId"
                    }
                  },
                  {
                    "kind": "Field",
                    "name": {
                      "kind": "Name",
                      "value": "success"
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