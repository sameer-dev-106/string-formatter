# String Formatter

A simple JavaScript string formatter built as part of the [roadmap.sh JavaScript Foundations](https://roadmap.sh/projects/js-string-formatter) practice projects.

This project normalizes inconsistent name inputs by removing unnecessary spaces, standardizing letter casing, and generating properly formatted display names.

## Features

- Remove leading and trailing whitespace.
- Capitalize the first character of a string.
- Convert remaining characters to lowercase.
- Format first and last names into a clean display name.
- Reuse smaller helper functions to avoid repeating logic.

## Functions

### 1. `cleanText(text)`

Removes whitespace from the beginning and end of a string using `trim()`.

### 2. `capitalize(text)`

Converts the first character to uppercase and the remaining characters to lowercase.

Returns an empty string if the cleaned input is empty.

### 3. `formatDisplayName(firstName, lastName)`

Cleans and capitalizes both names, then combines them into a properly formatted full name.

## Code

```javascript
const cleanText = (text) => text.trim();

const capitalize = (text) => {
  const cleaned = cleanText(text).toLowerCase();

  if (cleaned.length === 0) {
    return "";
  }

  return cleaned[0].toUpperCase() + cleaned.slice(1);
};

const formatDisplayName = (firstName, lastName) => {
  const cleanFirstName = capitalize(firstName);
  const cleanLastName = capitalize(lastName);

  return `${cleanFirstName} ${cleanLastName}`;
};

console.log(formatDisplayName("  ava", "STONE  "));
console.log(formatDisplayName("nOAh", "  kim"));
console.log(formatDisplayName("  mINA  ", "pATEL"));
```

## Expected Output

```text
Ava Stone
Noah Kim
Mina Patel
```

## How to Run

1. Clone the repository:

   ```bash
   git clone https://github.com/sameer-dev-106/string-formatter.git
   ```

2. Navigate to the project directory:

   ```bash
   cd string-formatter
   ```

3. Run the JavaScript file using Node.js:

   ```bash
   node index.js
   ```

## Concepts Practiced

- JavaScript String Methods
- `trim()`
- `toLowerCase()`
- `toUpperCase()`
- `slice()`
- Conditional Statements
- Template Literals
- Function Composition
- Code Reusability

## Project Reference

[roadmap.sh - String Formatter](https://roadmap.sh/projects/js-string-formatter)

---

_Built with JavaScript_.
