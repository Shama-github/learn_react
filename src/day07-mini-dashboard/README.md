# Day 7: Mini Dashboard Project

## Topics Covered
- Component composition
- Reusable components
- Data visualization basics
- State management across components
- Layout design

## What You'll Learn
- Building a complete mini-project
- Component reusability
- Dashboard UI patterns

## 1️⃣ Component Composition

**What it is:**
Building complex UI by combining small components.

**Why used:**

* Easy to understand
* Easy to maintain
* Scales well in real projects

### Example

```jsx
function Dashboard() {
  return (
    <>
      <Header />
      <Stats />
      <UserList />
    </>
  );
}
```

Here:

* `Dashboard` is the parent
* `Header`, `Stats`, `UserList` are child components

✔ Real-world React apps always follow this pattern.

---

## 2️⃣ Reusable Components

**What it is:**
A component that works for different data using props.

**Why used:**

* Avoid duplicate code
* Clean and professional code

### Example

```jsx
function StatCard({ title, value }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}
```

### Usage

```jsx
<StatCard title="Users" value="1200" />
<StatCard title="Revenue" value="$5K" />
```

✔ One component, multiple uses.

---

## 3️⃣ Data Visualization Basics

**What it is:**
Showing data in a visual format like cards or lists.

**Why used:**
Humans understand visuals faster than raw numbers.

### Example (Simple Card View)

```jsx
const stats = [
  { title: "Users", value: 1200 },
  { title: "Orders", value: 300 }
];

stats.map((stat) => (
  <StatCard key={stat.title} title={stat.title} value={stat.value} />
));
```

✔ Data → UI using `map()`.

---

## 4️⃣ State Management Across Components

### a) Lifting State Up (Props)

**What it is:**
State lives in parent, shared with children.

### Example

```jsx
function Dashboard() {
  const [users, setUsers] = useState(10);

  return <Stats users={users} />;
}

function Stats({ users }) {
  return <p>Total Users: {users}</p>;
}
```

✔ Single source of truth.

---

### b) Using Context (Concept)

**What it is:**
Avoids prop drilling when many components need same data.

```jsx
const UserContext = createContext();
```

✔ Used in medium & large apps.


## 🔥 Interview One-liners

* Component composition = building blocks of UI
* Reusable components = props-based flexibility
* Lifting state up = shared state via parent
* Context = avoid deep prop drilling

---
