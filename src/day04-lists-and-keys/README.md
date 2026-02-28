# Day 4: Lists & Keys

## Topics Covered
- Rendering lists with map()
- Keys and their importance
- Filtering lists
- Conditional rendering in lists
- List item updates

## What You'll Learn
- How to render dynamic lists
- Why keys are crucial for performance
- Best practices for list rendering
        
## 1. Rendering Lists

Use JavaScript’s `map()` to convert an array into JSX elements.

```jsx
const names = ["React", "Vue", "Angular"];

function List() {
  return (
    <ul>
      {names.map(name => (
        <li>{name}</li>
      ))}
    </ul>
  );
}
```

Each item in the array becomes a React element.

---

## 2. Using `map()` in React

`map()` creates a new array by transforming each element.

```js
const numbers = [1, 2, 3];

const doubled = numbers.map(n => n * 2);
// [2, 4, 6]
```

In React, this transformed array is rendered as JSX.

---

## 3. Keys and Why They’re Important

Keys help React identify which items have changed, been added, or removed.

❌ Incorrect (no key):

```jsx
{names.map(name => (
  <li>{name}</li>
))}
```

✅ Correct (with key):

```jsx
{names.map(name => (
  <li key={name}>{name}</li>
))}
```

### Key rules:

* Keys must be **unique among siblings**
* Keys should be **stable**
* Avoid array index as key (unless list is static)

---

## 4. Rendering Lists of Objects

```jsx
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

function Users() {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Using `id` as key is recommended.

---

## 5. Why Not Use Index as Key?

❌ Problematic:

```jsx
{users.map((user, index) => (
  <li key={index}>{user.name}</li>
))}
```

Issues:

* Causes incorrect UI updates
* Breaks animations
* Confuses React when items are reordered

Use index only if:

* List is static
* No additions/removals

---

## 6. Filtering Lists

Use `filter()` to display a subset of data.

```jsx
const numbers = [1, 2, 3, 4, 5];

function EvenNumbers() {
  return (
    <ul>
      {numbers
        .filter(n => n % 2 === 0)
        .map(n => (
          <li key={n}>{n}</li>
        ))}
    </ul>
  );
}
```

---

## 7. Conditional Rendering in Lists

### Using `&&`

```jsx
{users.map(user => (
  user.isActive && <li key={user.id}>{user.name}</li>
))}
```

---

### Using Ternary Operator

```jsx
{users.map(user => (
  <li key={user.id}>
    {user.isActive ? "Active" : "Inactive"}
  </li>
))}
```

---

## 8. Rendering Different UI Based on Item Data

```jsx
{products.map(product => (
  <li key={product.id}>
    {product.price > 1000 ? "Premium" : "Regular"} - {product.name}
  </li>
))}
```

---

## 9. Empty List Handling

```jsx
{items.length === 0 && <p>No items found</p>}
```

---

## 10. Summary

* Use `map()` to render lists
* Always provide a unique `key`
* Prefer IDs over array index
* Use `filter()` for subset rendering
* Apply conditional rendering inside `map()`

---

## 11. Common Mistakes

❌ Missing keys
❌ Using index as key unnecessarily
❌ Mutating arrays directly
❌ Rendering undefined values
