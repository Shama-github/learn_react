# Day 1: React Basics & JSX

## What You'll Learn
- How to write JSX
- Component anatomy
- React rendering basics

## Topics Covered
- JSX syntax and rules
- Component structure
- Basic rendering
- Inline styles and className
- Event handlers
- Conditional rendering basics


## Beginner-Friendly Examples

---

## 1️⃣ JSX Syntax & Rules (with examples)

### ✅ What is JSX?

JSX lets you write **HTML-like code inside JavaScript**.

```jsx
const element = <h1>Hello React</h1>;
```

This is **not HTML**.
React converts this into JavaScript behind the scenes.

---

### Rule 1: Must return a single parent element

❌ Wrong:

```jsx
return (
  <h1>Hello</h1>
  <p>Welcome</p>
);
```

✅ Correct:

```jsx
return (
  <div>
    <h1>Hello</h1>
    <p>Welcome</p>
  </div>
);
```

Or using Fragment:

```jsx
return (
  <>
    <h1>Hello</h1>
    <p>Welcome</p>
  </>
);
```

👉 Reason: React components must return **one root element**.

---

### Rule 2: `className` instead of `class`

❌ Wrong:

```jsx
<div class="box">Content</div>
```

✅ Correct:

```jsx
<div className="box">Content</div>
```

👉 Because `class` is a reserved keyword in JavaScript.

---

### Rule 3: JavaScript inside `{}`

```jsx
const name = "React";

<h1>Hello {name}</h1>
```

You can use:

* variables
* expressions
* function calls

```jsx
<h1>{2 + 2}</h1>   // Output: 4
```

---

### Rule 4: camelCase for event handlers

❌ Wrong:

```jsx
<button onclick={handleClick}>Click</button>
```

✅ Correct:

```jsx
<button onClick={handleClick}>Click</button>
```

---

## 2️⃣ Component Structure (with example)

### What is a Component?

A component is a **reusable piece of UI**.

Example:

```jsx
function Welcome() {
  return <h1>Welcome to React</h1>;
}
```

* It’s a JavaScript function
* It returns JSX
* First letter must be **capital**

---

### Using a component

```jsx
function App() {
  return (
    <div>
      <Welcome />
      <Welcome />
    </div>
  );
}
```

👉 Same component reused multiple times.

---

## 3️⃣ Basic Rendering (how UI appears)

### Entry point rendering

```jsx
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
```

👉 This tells React:

* Take `<App />`
* Render it inside the `root` div in HTML

---

### Why React rendering is fast

If state changes:

* React compares old UI vs new UI (Virtual DOM)
* Updates **only the changed part**

Example:

```jsx
<h1>{count}</h1>
```

Only `count` updates — not the entire page.

---

## 4️⃣ Inline Styles & `className`

### Inline styles example

❌ Wrong:

```jsx
<h1 style="color:red">Hello</h1>
```

✅ Correct:

```jsx
<h1 style={{ color: "red", fontSize: "24px" }}>
  Hello
</h1>
```

Rules:

* Style value is an object
* CSS properties use camelCase

---

### Using `className`

```jsx
<h1 className="title">Hello React</h1>
```

CSS:

```css
.title {
  color: blue;
  font-size: 24px;
}
```

👉 Use:

* `className` for reusable styles
* inline styles for dynamic values

---

## 5️⃣ Event Handlers (with examples)

### Button click example

```jsx
function handleClick() {
  console.log("Button clicked");
}

<button onClick={handleClick}>Click Me</button>
```

⚠️ Important:
❌ `onClick={handleClick()}`
✅ `onClick={handleClick}`

---

### Event with arrow function

```jsx
<button onClick={() => alert("Hello!")}>
  Click
</button>
```

---

### Input change example

```jsx
function handleChange(event) {
  console.log(event.target.value);
}

<input onChange={handleChange} />
```

👉 Used in:

* Forms
* Search bars
* Login inputs

---

## 🧠 One-Line Understanding (Great for Shorts)

* **JSX** → HTML-like syntax inside JavaScript
* **Component** → Reusable UI function
* **Rendering** → Showing component in browser
* **className** → CSS in React
* **Events** → Reacting to user actions

---
