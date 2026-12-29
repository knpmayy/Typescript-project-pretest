# TypeScript Merge Project

A TypeScript function that merges three sorted integer arrays into a single ascending array without using any sort function.

## Requirements

- Node.js
- npm

Tested with Node.js v25.7.0 and npm v11.10.1.

## Installation

```bash
git clone https://github.com/knpmayy/Typescript-project-pretest.git
cd Typescript-project-pretest
npm ci
```

## Run the Program

```bash
npm start
```

## Run Unit Tests

```bash
npm test
```

## Run Type Checking

```bash
npm run typecheck
```

## Run Test Coverage

```bash
npm test -- --coverage --collectCoverageFrom=src/merge.ts
```

## Input Conditions

- Collection 1 and collection 2 must be sorted in ascending order.
- Collection 3 must be sorted in descending order.
- Each value must be a non-negative safe integer.
- The maximum supported value is Number.MAX_SAFE_INTEGER.
- Empty arrays and duplicate values are allowed.
- Invalid data types throw TypeError.
- Invalid numeric values or sorting orders throw RangeError.

## Algorithm

The merge function uses three pointers to compare the smallest remaining value from each collection.

Collection 1 and collection 2 are traversed from left to right, while collection 3 is traversed from right to left.

- Time Complexity: O(n + m + k)
- Auxiliary Space Complexity: O(1), excluding the output array

No sort function is used.

## Test Results

The project contains 54 test scenarios implemented as 60 unit tests.

| Coverage | Result |
|---|---:|
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

All 60 unit tests passed. Coverage is measured for src/merge.ts.

## Project Structure

```text
src/
  merge.ts
  index.ts
tests/
  merge.test.ts
babel.config.cjs
jest.config.cjs
tsconfig.json
package.json
package-lock.json
README.md
```
