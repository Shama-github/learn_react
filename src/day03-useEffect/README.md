# Day 3: useEffect Hook

## What You'll Learn
- How to handle side effects
- When to use useEffect
- Preventing memory leaks with cleanup


## Topics Covered
- useEffect hook basics
- Dependency array
- Cleanup functions
- Fetching data with useEffect
- Side effects management
- Common useEffect patterns


## 1. Basic `useEffect` Usage

Runs after every render.

```jsx
import { useEffect } from "react";

function Example() {
  useEffect(() => {
    console.log("Component rendered");
  });

  return <h1>Hello</h1>;
}
```

---

## 2. `useEffect` with Dependency Array

### Runs only once (on mount)

```jsx
useEffect(() => {
  console.log("Runs once on mount");
}, []);
```

---

### Runs when a dependency changes

```jsx
import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}
```

---

## 3. Cleanup Function

Used to prevent memory leaks.

```jsx
import { useEffect } from "react";

function Timer() {
  useEffect(() => {
    const id = setInterval(() => {
      console.log("Running...");
    }, 1000);

    return () => {
      clearInterval(id);
    };
  }, []);

  return <p>Timer running</p>;
}
```

---

## 4. Fetching Data with `useEffect`

```jsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

---

## 5. `useEffect` with Error Handling

```jsx
useEffect(() => {
  async function fetchData() {
    try {
      const res = await fetch("/api/data");
      const data = await res.json();
      setData(data);
    } catch (err) {
      setError("Failed to load data");
    }
  }

  fetchData();
}, []);
```

---

## 6. Multiple `useEffect` Hooks

```jsx
useEffect(() => {
  console.log("Runs once");
}, []);

useEffect(() => {
  console.log("Runs when count changes");
}, [count]);
```

---

## 7. Side Effects: Event Listener

```jsx
useEffect(() => {
  function handleResize() {
    console.log(window.innerWidth);
  }

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

---

## 8. Common Mistake: Infinite Loop

❌ Incorrect:

```jsx
useEffect(() => {
  setCount(count + 1);
}, [count]);
```

✔ Correct:

```jsx
useEffect(() => {
  setCount(prev => prev + 1);
}, []);
```

---

## 9. Summary

* `useEffect` handles side effects
* Runs after render
* Dependency array controls execution
* Cleanup prevents memory leaks
* Ideal for API calls, timers, subscriptions
