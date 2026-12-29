import { describe, expect, test } from "@jest/globals";
import { merge } from "../src/merge";

const MAX = Number.MAX_SAFE_INTEGER;

type ValidCase = [
    string,
    number[],
    number[],
    number[],
    number[]
];

type InvalidCase = [
    string,
    unknown,
    unknown,
    unknown
];

function validCases(cases: ValidCase[]): void {
    test.each(cases)("%s", (_, a, b, c, expected) => {
        expect(merge(a, b, c)).toEqual(expected);
    });
}

function invalidCases(
    cases: InvalidCase[],
    error: typeof TypeError | typeof RangeError
): void {
    test.each(cases)("%s", (_, a, b, c) => {
        expect(() =>
            Reflect.apply(merge, undefined, [a, b, c])
        ).toThrow(error);
    });
}

describe("TC-01 Functional", () => {
    validCases([
        [
            "TC-01-01 Normal case",
            [1, 4, 7],
            [2, 5, 8],
            [9, 6, 3, 0],
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        ]
    ]);
});

describe("TC-02 Empty Array", () => {
    validCases([
        ["TC-02-01 All collections empty",
            [], [], [], []],

        ["TC-02-02 Collection 1 empty",
            [], [2, 4], [5, 1], [1, 2, 4, 5]],

        ["TC-02-03 Collection 2 empty",
            [1, 3], [], [4, 2], [1, 2, 3, 4]],

        ["TC-02-04 Collection 3 empty",
            [1, 3], [2, 4], [], [1, 2, 3, 4]],

        ["TC-02-05 Only collection 1",
            [0, 2, 4], [], [], [0, 2, 4]],

        ["TC-02-06 Only collection 2",
            [], [0, 2, 4], [], [0, 2, 4]],

        ["TC-02-07 Only collection 3",
            [], [], [4, 2, 0], [0, 2, 4]]
    ]);
});

describe("TC-03 Array Length", () => {
    validCases([
        ["TC-03-01 Single element",
            [2], [0], [1], [0, 1, 2]],

        ["TC-03-02 Two elements",
            [0, 3], [1, 4], [5, 2], [0, 1, 2, 3, 4, 5]],

        ["TC-03-03 Different lengths",
            [1], [0, 3, 5, 8], [7, 2],
            [0, 1, 2, 3, 5, 7, 8]]
    ]);
});

describe("TC-04 Duplicate Values", () => {
    validCases([
        ["TC-04-01 Duplicates within collections",
            [0, 0, 4], [1, 1, 5], [6, 3, 3],
            [0, 0, 1, 1, 3, 3, 4, 5, 6]],

        ["TC-04-02 Duplicates between collections 1 and 2",
            [1, 4], [1, 5], [6, 2],
            [1, 1, 2, 4, 5, 6]],

        ["TC-04-03 Duplicates between collections 1 and 3",
            [1, 4], [2, 5], [6, 1],
            [1, 1, 2, 4, 5, 6]],

        ["TC-04-04 Duplicates between collections 2 and 3",
            [2, 4], [1, 5], [6, 1],
            [1, 1, 2, 4, 5, 6]],

        ["TC-04-05 All values equal",
            [7, 7], [7, 7], [7, 7],
            [7, 7, 7, 7, 7, 7]],

        ["TC-04-06 Duplicate zeros",
            [0, 1], [0, 2], [3, 0],
            [0, 0, 0, 1, 2, 3]]
    ]);
});

describe("TC-05 Lower Boundary", () => {
    invalidCases([
        ["TC-05-01 Collection 1 below minimum",
            [-1], [2], [3]],

        ["TC-05-02 Collection 2 below minimum",
            [2], [-1], [3]],

        ["TC-05-03 Collection 3 below minimum",
            [2], [3], [-1]]
    ], RangeError);

    validCases([
        ["TC-05-04 Collection 1 at minimum",
            [0], [2], [3], [0, 2, 3]],

        ["TC-05-05 Collection 2 at minimum",
            [2], [0], [3], [0, 2, 3]],

        ["TC-05-06 Collection 3 at minimum",
            [2], [3], [0], [0, 2, 3]],

        ["TC-05-07 Collection 1 above minimum",
            [1], [2], [3], [1, 2, 3]],

        ["TC-05-08 Collection 2 above minimum",
            [2], [1], [3], [1, 2, 3]],

        ["TC-05-09 Collection 3 above minimum",
            [2], [3], [1], [1, 2, 3]]
    ]);
});

describe("TC-06 Upper Boundary", () => {
    validCases([
        ["TC-06-01 Collection 1 below maximum",
            [MAX - 1], [2], [3], [2, 3, MAX - 1]],

        ["TC-06-02 Collection 2 below maximum",
            [2], [MAX - 1], [3], [2, 3, MAX - 1]],

        ["TC-06-03 Collection 3 below maximum",
            [2], [3], [MAX - 1], [2, 3, MAX - 1]],

        ["TC-06-04 Collection 1 at maximum",
            [MAX], [2], [3], [2, 3, MAX]],

        ["TC-06-05 Collection 2 at maximum",
            [2], [MAX], [3], [2, 3, MAX]],

        ["TC-06-06 Collection 3 at maximum",
            [2], [3], [MAX], [2, 3, MAX]]
    ]);

    invalidCases([
        ["TC-06-07 Collection 1 above maximum",
            [MAX + 1], [2], [3]],

        ["TC-06-08 Collection 2 above maximum",
            [2], [MAX + 1], [3]],

        ["TC-06-09 Collection 3 above maximum",
            [2], [3], [MAX + 1]]
    ], RangeError);
});

describe("TC-07 Large Dataset", () => {
    test("TC-07-01 Merge 30000 elements", () => {
        const a = Array.from(
            { length: 10000 }, (_, i) => i * 3
        );

        const b = Array.from(
            { length: 10000 }, (_, i) => i * 3 + 1
        );

        const c = Array.from(
            { length: 10000 }, (_, i) => 29999 - i * 3
        );

        const expected = Array.from(
            { length: 30000 }, (_, i) => i
        );

        expect(merge(a, b, c)).toEqual(expected);
    });
});

describe("TC-08 Invalid Sorting Order", () => {
    invalidCases([
        ["TC-08-01 Collection 1 descending",
            [3, 2, 1], [4], [5]],

        ["TC-08-02 Collection 2 descending",
            [1], [4, 3, 2], [5]],

        ["TC-08-03 Collection 3 ascending",
            [1], [2], [3, 4, 5]],

        ["TC-08-04 Collection 1 partially unsorted",
            [0, 3, 2, 4], [1], [5]],

        ["TC-08-05 Collection 2 partially unsorted",
            [1], [0, 2, 1, 4], [5]],

        ["TC-08-06 Collection 3 partially unsorted",
            [1], [2], [5, 2, 3, 0]]
    ], RangeError);
});

describe("TC-09 Invalid Numeric Value", () => {
    invalidCases([
        ["TC-09-01 Decimal",
            [0.5, 1], [2], [3]],

        ["TC-09-02 NaN",
            [NaN], [2], [3]],

        ["TC-09-03 Positive infinity",
            [1], [2, Infinity], [3]],

        ["TC-09-04 Negative infinity",
            [1], [2], [-Infinity]]
    ], RangeError);
});

describe("TC-10 Invalid Data Types", () => {
    invalidCases([
        ["TC-10-01 String element",
            ["2"], [2], [3]],

        ["TC-10-02 Boolean element",
            [1], [true], [3]],

        ["TC-10-03-a Null element",
            [1], [2], [null]],

        ["TC-10-03-b Undefined element",
            [1], [2], [undefined]],

        ["TC-10-04 Sparse array",
            [1, , 3], [2], [3]],

        ["TC-10-05-a Null input",
            null, [2], [3]],

        ["TC-10-05-b Undefined input",
            undefined, [2], [3]],

        ["TC-10-05-c Number input",
            123, [2], [3]],

        ["TC-10-05-d String input",
            "123", [2], [3]],

        ["TC-10-05-e Object input",
            {}, [2], [3]],

        ["TC-10-06-a Nested array",
            [[1, 2]], [2], [3]],

        ["TC-10-06-b Object element",
            [{}], [2], [3]],

        ["TC-10-07 BigInt element",
            [1], [2], [1n]]
    ], TypeError);
});

describe("TC-11 Missing Input", () => {
    test("TC-11-01 Missing collection 3", () => {
        expect(() =>
            Reflect.apply(merge, undefined, [[1], [2]])
        ).toThrow(TypeError);
    });
});