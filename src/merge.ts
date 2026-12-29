function validateCollection(
    collection: number[],
    ascending: boolean
): void {
    if (!Array.isArray(collection)) {
        throw new TypeError("Collection must be an array");
    }

    for (let index = 0; index < collection.length; index++) {
        const value = collection[index];

        if (typeof value !== "number") {
            throw new TypeError("Collection must contain numbers");
        }

        if (!Number.isSafeInteger(value) || value < 0) {
            throw new RangeError(
                "Collection must contain non-negative safe integers"
            );
        }

        if (index > 0) {
            const previous = collection[index - 1];

            if (ascending ? previous > value : previous < value) {
                throw new RangeError("Collection is not sorted correctly");
            }
        }
    }
}

export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {
    validateCollection(collection_1, true);
    validateCollection(collection_2, true);
    validateCollection(collection_3, false);

    const result: number[] = [];

    let i = 0;
    let j = 0;
    let k = collection_3.length - 1;

    while (
        i < collection_1.length ||
        j < collection_2.length ||
        k >= 0
    ) {
        const a = collection_1[i] ?? Infinity;
        const b = collection_2[j] ?? Infinity;
        const c = collection_3[k] ?? Infinity;

        if (a <= b && a <= c) {
            result.push(a);
            i++;
        } else if (b <= a && b <= c) {
            result.push(b);
            j++;
        } else {
            result.push(c);
            k--;
        }
    }

    return result;
}