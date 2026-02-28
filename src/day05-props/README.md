# Day 5: Props

## Topics Covered
- Passing props to components
- Default props
- Props destructuring
- Children prop
- Prop drilling concept
- Props vs State

## What You'll Learn
- How to pass data between components
- Component composition patterns
- When to use props vs state

## Passing Props

### What it is

Passing props is how **data flows from a parent component to a child component** in React.

### Why it’s used

* React follows **one-way data flow**
* Makes components **reusable**
* Keeps UI **predictable and easy to debug**

### Example

```jsx
function Parent() {
  return <User name="Sony" age={24} />;
}

function User(props) {
  return <p>{props.name} is {props.age} years old</p>;
}
```

### Key Points

* Props are **read-only**
* Child **cannot modify** props
* If child needs to change data → pass a **callback function**

### Interview Hook

> “Why can’t child components modify props?”

Answer:
Because React enforces **unidirectional data flow** to avoid unpredictable UI state.

---

## Default Props

### What it is

Default props are **fallback values** used when a prop is not passed.

### Why it’s used

* Prevents `undefined` bugs
* Makes components **safer and self-contained**
* Improves developer experience

### Example (Modern Way)

```jsx
function Button({ text = "Click Me" }) {
  return <button>{text}</button>;
}
```

Usage:

```jsx
<Button />
<Button text="Submit" />
```

### Key Points

* Uses **default parameters**
* Older approach: `Component.defaultProps` (less common now)

### Interview Hook

> “What happens if a prop is not passed?”

Answer:
It becomes `undefined` unless a **default value** is provided.

---

## PropTypes (Concept)

### What it is

PropTypes allow you to **type-check props at runtime**.

### Why it’s used

* Catches bugs early
* Acts as **documentation**
* Useful in **large codebases**

### Example

```jsx
import PropTypes from "prop-types";

function User({ name, age }) {
  return <p>{name} - {age}</p>;
}

User.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number
};
```

### Key Points

* Works only in **development**
* Not a replacement for TypeScript
* Mostly used in **older JS projects**

### Interview Hook

> “PropTypes vs TypeScript?”

Answer:
PropTypes → runtime validation
TypeScript → compile-time safety (preferred today)

---

## Props Destructuring

### What it is

Extracting values directly from props using **ES6 destructuring**.

### Why it’s used

* Cleaner code
* Less repetitive `props.` usage
* Easier to read and maintain

### Example

❌ Without destructuring:

```jsx
function User(props) {
  return <p>{props.name}</p>;
}
```

✅ With destructuring:

```jsx
function User({ name }) {
  return <p>{name}</p>;
}
```

### Key Points

* Common industry standard
* Makes components look **professional**

### Interview Hook

> “Why is destructuring preferred?”

Answer:
Improves readability and reduces boilerplate.

---

## Children Prop

### What it is

`children` is a **special prop** that contains everything between component tags.

### Why it’s used

* Enables **component composition**
* Makes highly reusable layouts
* Used heavily in UI libraries

### Example

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
```

Usage:

```jsx
<Card>
  <h2>Title</h2>
  <p>Description</p>
</Card>
```

### Key Points

* `children` can be text, JSX, or components
* Core concept behind **layouts, modals, wrappers**

### Interview Hook

> “How do UI libraries like MUI work?”

Answer:
They rely heavily on the `children` prop for composition.

---
d
## Prop Drilling

### What it is

Passing props through **multiple intermediate components** that don’t need them.

### Why it’s a problem

* Makes code hard to maintain
* Creates unnecessary dependencies
* Breaks scalability

### Example

```jsx
function App() {
  return <Parent user="Sony" />;
}

function Parent({ user }) {
  return <Child user={user} />;
}

function Child({ user }) {
  return <p>{user}</p>;
}

```

### Problems

* Every component must forward props
* Small changes ripple through the tree

### Solution

* **Context API**
* Redux / Zustand
* Lifting state smartly

### Interview Hook

> “How do you avoid prop drilling?”

Answer:
By using **Context API or global state management**.
