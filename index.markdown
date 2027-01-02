---
layout: home
title: Binary search in C
---

## How binary search works

Binary search finds a value in a **sorted** list by repeatedly cutting the
remaining search range in half. If the middle value is smaller than the target,
continue in the right half; otherwise, continue in the left half.

## C implementation

```c
#include <stdio.h>

int binary_search(const int values[], int size, int target) {
    int low = 0;
    int high = size;

    while (low < high) {
        int middle = low + (high - low) / 2;

        if (values[middle] == target) {
            return middle;
        }
        if (values[middle] < target) {
            low = middle + 1;
        } else {
            high = middle;
        }
    }

    return -1;
}

int main(void) {
    int values[] = { -4, 2, 7, 11, 18, 23 };
    int size = (int)(sizeof values / sizeof values[0]);
    int index = binary_search(values, size, 11);

    if (index >= 0) {
        printf("Found 11 at index %d\n", index);
    } else {
        puts("11 is not in the list");
    }

    return 0;
}
```

## Complexity

The function returns the matching index, or `-1` if the value is absent. It
takes **O(log n)** time and **O(1)** extra space. The list must already be
sorted in ascending order.
