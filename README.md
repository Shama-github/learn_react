# 🚀 30-Day React YouTube Series Project

A comprehensive React learning project covering all major React concepts through 30 days of hands-on practice.

## 📋 Overview

This project contains **30 folders**, one for each day of the React YouTube series. Each folder includes:
- Working code examples
- Mini-projects demonstrating concepts
- README explaining the day's topics
- Comments explaining key concepts

## 🎯 What You'll Learn

### Foundations (Days 1-6)
- **Day 1**: JSX basics, Component structure
- **Day 2**: useState hook
- **Day 3**: useEffect hook
- **Day 4**: Lists & Keys
- **Day 5**: Props
- **Day 6**: Forms (controlled & uncontrolled)

### Projects & Hooks (Days 7-14)
- **Day 7**: Mini Dashboard Project
- **Day 8**: Expense Tracker (useState + useEffect + localStorage)
- **Day 9**: Movie Search App (API + debouncing)
- **Day 10**: Notes App (useRef)
- **Day 11**: Advanced Todo App (useReducer)
- **Day 12**: Context API (Theme/Auth)
- **Day 13**: Custom Hooks Library
- **Day 14**: Rare Hooks (useId, useLayoutEffect, useTransition, etc.)

### Advanced Topics (Days 15-21)
- **Day 15**: React Router
- **Day 16**: Global State Management
- **Day 17**: Performance Optimization
- **Day 18**: UI Component Library
- **Day 19**: Lazy Loading & Suspense
- **Day 20**: Folder Structure & Architecture
- **Day 21**: Week Review

### Real-World Projects (Days 22-30)
- **Day 22**: Image Gallery + Infinite Scroll
- **Day 23**: CRUD Blog App (json-server)
- **Day 24**: Chat UI (Optimistic updates)
- **Day 25**: Charts Dashboard (Chart.js)
- **Day 26**: Deployment (Vercel/Netlify)
- **Day 27**: Full App (Combining everything)
- **Day 28**: AI & Cursor for Development
- **Day 29**: Best Practices
- **Day 30**: Finale & Next Steps

## 🛠️ Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Start json-server (for Day 23):**
   ```bash
   npm run server
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── day01-basics/          # JSX & Components
├── day02-useState/        # useState Hook
├── day03-useEffect/       # useEffect Hook
├── day04-lists-and-keys/  # Lists & Keys
├── day05-props/           # Props
├── day06-forms/           # Forms
├── day07-mini-dashboard/  # Dashboard Project
├── day08-expense-tracker/ # Expense Tracker
├── day09-movie-search/    # Movie Search App
├── day10-notes-app/       # Notes App (useRef)
├── day11-todo-reducer/    # Todo with useReducer
├── day12-context/         # Context API
├── day13-custom-hooks/    # Custom Hooks
├── day14-rare-hooks/      # Rare Hooks
├── day15-react-router/    # React Router
├── day16-global-state/    # Global State
├── day17-performance/     # Performance
├── day18-ui-library/      # UI Components
├── day19-lazy-suspense/   # Lazy Loading
├── day20-folder-structure/# Architecture
├── day21-week-review/     # Review
├── day22-image-gallery/   # Image Gallery
├── day23-crud-blog/       # CRUD Blog
├── day24-chat-ui/         # Chat UI
├── day25-charts-dashboard/# Charts
├── day26-deployment/      # Deployment
├── day27-full-app/        # Full App
├── day28-ai-cursor/       # AI Development
├── day29-best-practices/  # Best Practices
├── day30-finale/          # Finale
├── common-components/     # Shared components
├── hooks/                 # Shared hooks
└── App.jsx               # Main app (switch days here)
```

## 🔄 Switching Between Days

To work on a specific day, edit `src/App.jsx`:

```jsx
// Example: Switch to Day 2
import Day02App from './day02-useState/Counter';

function App() {
  return <Day02App />;
}
```

Uncomment the day you want to work on and comment out the others.

## 📦 Dependencies

- **react** & **react-dom**: Core React library
- **react-router-dom**: Routing
- **chart.js** & **react-chartjs-2**: Charts
- **axios**: HTTP client
- **json-server**: Mock API server (dev dependency)

## 🎓 Learning Path

1. **Start with Day 1** and work through sequentially
2. **Read each day's README** to understand concepts
3. **Experiment** with the code examples
4. **Build** the mini-projects
5. **Review** previous days as you progress

## 🚀 Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag dist folder to Netlify
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [Chart.js](https://chartjs.org)

## 💡 Tips

- **Take notes** as you go through each day
- **Experiment** with the code - break things and fix them
- **Build your own projects** using what you learn
- **Review** previous days regularly
- **Ask questions** in the YouTube comments

## 🎯 Mini Projects Included

1. **Counter + Theme Switcher** (Days 1-3)
2. **Mini Dashboard** (Day 7)
3. **Expense Tracker** (Day 8)
4. **Movie Search App** (Day 9)
5. **Notes App** (Day 10)
6. **Advanced Todo App** (Day 11)
7. **Theme/Auth Context App** (Day 12)
8. **Custom Hooks Library** (Day 13)
9. **Rare Hooks Demo** (Day 14)
10. **Image Gallery + Infinite Scroll** (Day 22)
11. **CRUD Blog App** (Day 23)
12. **Charts Dashboard** (Day 25)

## 🤝 Contributing

Feel free to:
- Report bugs
- Suggest improvements
- Share your projects built with this series

## 📝 License

This project is for educational purposes. Feel free to use it for learning and building your own projects!

---

**Happy Learning! 🎉**

Start with Day 1 and work your way through all 30 days. By the end, you'll have a solid understanding of React and be ready to build amazing applications!

