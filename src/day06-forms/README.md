# Day 6: Forms

## Topics Covered
- Controlled components
- Uncontrolled components
- Form validation
- Multiple inputs management
- Form submission handling
- useRef for form inputs

## What You'll Learn
- How to handle form inputs in React
- When to use controlled vs uncontrolled
- Form validation patterns


## 1️⃣ Controlled Components

**What it is:**
A form input whose value is controlled by React state.

**Why used:**
Single source of truth, easy validation, predictable behavior.

### Example

```jsx
import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");

  return (
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter email"
    />
  );
}
```

✔ Input value always comes from React state.

---

## 2️⃣ Uncontrolled Components

**What it is:**
Form inputs manage their own state. React accesses values using `ref`.

**Why used:**
Simple forms, less re-renders, legacy integrations.

### Example

```jsx
import { useRef } from "react";

function ContactForm() {
  const nameRef = useRef();

  const handleSubmit = () => {
    alert(nameRef.current.value);
  };

  return (
    <>
      <input ref={nameRef} placeholder="Enter name" />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
```

✔ React does not control input value.

---

## 3️⃣ Form Validation

**What it is:**
Checking user input before submission.

**Why used:**
Prevents invalid data and improves UX.

### Example

```jsx
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const handleSubmit = () => {
  if (password.length < 6) {
    setError("Password too short");
  }
};
```

✔ Validation before API call.

---

## 4️⃣ Handling Multiple Inputs

**What it is:**
Using one state object for many inputs.

**Why used:**
Cleaner and scalable code.

### Example

```jsx
const [form, setForm] = useState({
  username: "",
  email: ""
});

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

<input name="username" onChange={handleChange} />
<input name="email" onChange={handleChange} />
```

✔ One handler for all inputs.

---

## 5️⃣ Form Submission

**What it is:**
Handling form submit without page reload.

**Why used:**
React apps don’t refresh pages.

### Example

```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  console.log("Form submitted");
};

<form onSubmit={handleSubmit}>
  <button type="submit">Submit</button>
</form>
```

✔ Prevents browser reload.

---

## 6️⃣ useRef for Forms

**What it is:**
Direct access to DOM elements.

**Why used:**
Focus inputs, read values, avoid re-render.

### Example

```jsx
const inputRef = useRef();

<button onClick={() => inputRef.current.focus()}>
  Focus Input
</button>

<input ref={inputRef} />
```

✔ No state, no re-render.

---

## 🧠 Interview Summary (1-liner)

* Controlled → React controls value
* Uncontrolled → DOM controls value
* Validation → prevents bad data
* useRef → DOM access without re-render
