# Spreadsheet Formulas

A spreadsheet cell holds either a literal value (a number or text) or a formula. A formula starts with `=` and computes its value from other cells, so results update automatically when inputs change.

## Cell references

- A cell is named by its column letter and row number: `A1` is the first column, first row; `B3` is the second column, third row.
- A reference uses the current value of that cell: `=A1` copies the value of `A1`, and `=A1+B1` adds the two cells.
- A range names a rectangle of cells with a colon: `A1:A10` is the ten cells from `A1` down to `A10`, and `A1:B2` is a 2x2 block.

## Arithmetic operators

Formulas use the usual operators: `+` add, `-` subtract, `*` multiply, `/` divide, and `^` for powers. Parentheses group sub-expressions, and multiplication and division bind more tightly than addition and subtraction, so `=2+3*4` is 14 while `=(2+3)*4` is 20.

## Functions

Functions take arguments in parentheses and summarise ranges:

- `=SUM(A1:A10)` adds every value in the range.
- `=AVERAGE(A1:A10)` returns the mean of the values.
- `=MIN(A1:A10)` and `=MAX(A1:A10)` return the smallest and largest values.
- `=COUNT(A1:A10)` counts the numeric cells in the range.

Functions can be nested and combined with operators, for example `=SUM(A1:A10)/COUNT(A1:A10)`.

## Circular reference errors

A circular reference happens when a formula depends on itself, directly (`A1` containing `=A1+1`) or through a chain (`A1` uses `B1`, and `B1` uses `A1`). There is no consistent value for such cells, so the evaluator reports an error instead of looping forever. To fix one, break the cycle: point one of the formulas at an input cell rather than at another computed cell in the loop.
