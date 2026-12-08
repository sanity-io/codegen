import {type SchemaType} from 'groq-js'
import {describe, expect, test} from 'vitest'

import {TypeGenerator} from '../typeGenerator.js'
import {type ExtractedModule, type ExtractedProjection, type ExtractedQuery} from '../types.js'

const book: SchemaType[number] = {
  attributes: {
    _id: {type: 'objectAttribute', value: {type: 'string'}},
    _type: {type: 'objectAttribute', value: {type: 'string', value: 'book'}},
    pair: {
      type: 'objectAttribute',
      value: {of: [{type: 'string'}, {type: 'number'}], type: 'union'},
    },
    single: {type: 'objectAttribute', value: {of: [{type: 'string'}], type: 'union'}},
  },
  name: 'book',
  type: 'document',
}

const author: SchemaType[number] = {
  attributes: {
    _id: {type: 'objectAttribute', value: {type: 'string'}},
    _type: {type: 'objectAttribute', value: {type: 'string', value: 'author'}},
  },
  name: 'author',
  type: 'document',
}

function query(name: string, text: string): ExtractedQuery {
  return {filename: '/src/queries.ts', query: text, variable: {id: {name, type: 'Identifier'}}}
}

function projection(name: string, text: string): ExtractedProjection {
  return {
    documentType: 'book',
    filename: '/src/projections.ts',
    projection: text,
    variable: {id: {name, type: 'Identifier'}},
  }
}

async function* modules(): AsyncGenerator<ExtractedModule> {
  yield {
    errors: [],
    filename: '/src/projections.ts',
    projections: [
      projection('bookSingle', '{single}'),
      projection('bookIds', '{_id}'),
      projection('otherBookIds', '{_id}'),
    ],
    queries: [],
  }
  yield {
    errors: [],
    filename: '/src/queries.ts',
    queries: [
      query('bookQuery', '*[_type == "book"][0]{single}'),
      query('idsQuery', '*[_type == "book"]._id'),
      query('otherIdsQuery', '*[_type == "book"]._id'),
    ],
  }
}

describe('TypeGenerator unions', () => {
  test('prints a one-member union as its member, and longer unions without a leading `|`', async () => {
    const {code} = await new TypeGenerator().generateTypes({
      queries: modules(),
      resource: {dataset: 'test', projectId: 'abc123'},
      root: '/src',
      schema: [book],
    })

    expect(code).not.toMatch(/[:=<(]\s*\|/)
    expect(code).toMatchInlineSnapshot(`
      "export declare const internalGroqTypeReferenceTo: unique symbol;

      export type Book = {
        _id: string;
        _type: "book";
        pair: string | number;
        single: string;
      };

      export type AllSanitySchemaTypes = Book;

      // Source: queries.ts
      // Variable: bookQuery
      // Query: *[_type == "book"][0]{single}
      export type BookQueryResult = {
        single: string;
      } | null;

      // Source: queries.ts
      // Variable: idsQuery
      // Query: *[_type == "book"]._id
      export type IdsQueryResult = Array<string>;

      // Source: queries.ts
      // Variable: otherIdsQuery
      // Query: *[_type == "book"]._id
      export type OtherIdsQueryResult = Array<string>;

      // Source: projections.ts
      // Variable: bookSingle
      // Projection on book: {single}
      export type BookSingleResult = {
        single: string;
      };

      // Source: projections.ts
      // Variable: bookIds
      // Projection on book: {_id}
      export type BookIdsResult = {
        _id: string;
      };

      // Source: projections.ts
      // Variable: otherBookIds
      // Projection on book: {_id}
      export type OtherBookIdsResult = {
        _id: string;
      };

      // Query TypeMap
      declare global {
        interface SanityQueries {
          "*[_type == \\"book\\"][0]{single}": BookQueryResult;
          "*[_type == \\"book\\"]._id": IdsQueryResult | OtherIdsQueryResult;
        }
      }
      // Lets @sanity/client releases that predate the global registry read it too
      declare module "@sanity/client" {
        interface SanityQueries extends globalThis.SanityQueries {}
      }

      // Resource TypeMap: abc123.test
      declare global {
        interface SanitySchemasByResource {
          "abc123.test": AllSanitySchemaTypes;
        }
        interface SanityQueriesByResource {
          "abc123.test": {
            "*[_type == \\"book\\"][0]{single}": BookQueryResult;
            "*[_type == \\"book\\"]._id": IdsQueryResult | OtherIdsQueryResult;
          };
        }
        interface SanityProjectionsByResource {
          "abc123.test": {
            "book": {
              "{single}": BookSingleResult;
              "{_id}": BookIdsResult | OtherBookIdsResult;
            };
          };
        }
      }

      "
    `)
  })

  test('joins several schema types in `AllSanitySchemaTypes`', async () => {
    const {code} = await new TypeGenerator().generateTypes({
      queries: modules(),
      root: '/src',
      schema: [book, author],
    })

    expect(code).toContain('export type AllSanitySchemaTypes = Book | Author;')
  })
})
