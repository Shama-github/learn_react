# Day 2: useState Hook

## What You'll Learn
- How to manage component state
- When to use useState
- Best practices for state management

## Topics Covered
- useState hook basics
- State updates
- Multiple state variables
- Functional updates
- State with objects and arrays
- State batching


## Examples for Beginners

---

## 1️⃣ What is `useState`? (Basic example)

### Simple counter example

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

### What’s happening here?

* `useState(0)` → initial value is `0`
* `count` → current state value
* `setCount` → function to update state

👉 When `setCount` is called, **React re-renders the component**.

---

## 2️⃣ State Updates (Re-render example)

```jsx
const [name, setName] = useState("React");

<button onClick={() => setName("JavaScript")}>
  Change Name
</button>
```

When button is clicked:

* State changes
* Component re-renders
* UI updates automatically

👉 No manual DOM updates needed.

---

## 3️⃣ Multiple State Variables

You can use **multiple `useState` hooks** in the same component.

```jsx
function UserProfile() {
  const [name, setName] = useState("John");
  const [age, setAge] = useState(25);

  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>

      <button onClick={() => setAge(age + 1)}>
        Increase Age
      </button>
    </div>
  );
}
```

👉 Each state:

* Is independent
* Has its own setter function

---

## 4️⃣ Functional Updates (Important Concept)

### ❌ Problematic way

```jsx
setCount(count + 1);
setCount(count + 1);
```

React may batch updates → result might be wrong.

---

### ✅ Correct way (functional update)

```jsx
setCount(prevCount => prevCount + 1);
setCount(prevCount => prevCount + 1);
```

### Full example:

```jsx
<button onClick={() => {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}}>
  +2
</button>
```

👉 Use functional updates **when new state depends on old state**.

---

## 5️⃣ State with Objects (Immutability rule)

### ❌ Wrong (mutating state directly)

```jsx
user.name = "Alex";
setUser(user);
```

---

### ✅ Correct way (create new object)

```jsx
const [user, setUser] = useState({
  name: "John",
  age: 25
});

<button onClick={() => {
  setUser({
    ...user,
    age: user.age + 1
  });
}}>
  Increase Age
</button>
```

👉 Always create a **new object**.

---

## 6️⃣ State with Arrays (Common use case)

### Example: Todo list

```jsx
const [todos, setTodos] = useState([]);
```

### Adding new item

```jsx
setTodos([...todos, "Learn React"]);
```

### Full example:

```jsx
function TodoApp() {
  const [todos, setTodos] = useState([]);

  return (
    <div>
      <button onClick={() => setTodos([...todos, "New Task"])}>
        Add Task
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}
```

👉 Never use:

```js
todos.push("Task"); // ❌
```

---

## 7️⃣ Common Beginner Mistakes (Great teaching moment)

❌ Direct state mutation
❌ Forgetting setter function
❌ Using state outside component
❌ Expecting state to update immediately

Example mistake:

```jsx
setCount(count + 1);
console.log(count); // still old value
```

👉 State updates are **asynchronous**.

---

## 🧠 One-Line Understanding (Perfect for Shorts)

* `useState` → adds memory to component
* `setState` → updates state & re-renders
* Multiple states → independent values
* Functional update → safe state change
* Objects/arrays → never mutate directly

---

## ✅ How you can use this content

* 🎬 **Shorts** → One example per short
* 📹 **Long video** → Live coding walkthrough
* 🧪 **Practice task** → Modify counter / todo

---

## 🔥 Suggested DAY 2 Shorts Topics

1. Why useState is needed
2. Why state re-renders component
3. Functional update explained
4. Object state mistake
5. Array state push vs spread

