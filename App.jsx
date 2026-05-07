import { useState, createContext, useContext } from "react";

// ── Task 2: Context Setup ──
const MyContext = createContext();

function ChildDisplay() {
  const { user } = useContext(MyContext);
  return (
    <div style={{ background: "#e8f4fd", padding: "16px", borderRadius: "12px",
      fontFamily: "'Segoe UI', sans-serif", marginTop: "12px" }}>
      <h4 style={{ margin: "0 0 8px" }}>Child Component (via Context)</h4>
      <p style={{ margin: 0 }}>Name: <strong>{user.name}</strong></p>
      <p style={{ margin: 0 }}>Age: <strong>{user.age}</strong></p>
    </div>
  );
}

function Parent() {
  const user = { name: "Yuvraj", age: 19 };
  return (
    <MyContext.Provider value={{ user }}>
      <div style={{ background: "#fff", padding: "16px", borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)", fontFamily: "'Segoe UI', sans-serif" }}>
        <h4 style={{ margin: "0 0 8px" }}>Parent Component</h4>
        <p style={{ margin: 0 }}>Providing: name="{user.name}", age={user.age}</p>
        <ChildDisplay />
      </div>
    </MyContext.Provider>
  );
}

// ── Task 1: Counter ──
function Counter() {
  const [count, setCount] = useState(0);
  const btn = (color, label, onClick) => (
    <button onClick={onClick} style={{
      background: color, color: "#fff", border: "none",
      padding: "10px 20px", borderRadius: "8px", fontSize: "16px",
      cursor: "pointer", margin: "0 6px"
    }}>{label}</button>
  );
  return (
    <div style={{ background: "#fff", padding: "24px", borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)", textAlign: "center",
      fontFamily: "'Segoe UI', sans-serif", marginBottom: "24px" }}>
      <h2 style={{ margin: "0 0 16px" }}>Count: {count}</h2>
      {btn("#4CAF50", "+ Increment", () => setCount(count + 1))}
      {btn("#f44336", "− Decrement", () => setCount(count - 1))}
      {btn("#888", "Reset", () => setCount(0))}
    </div>
  );
}

export default function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px 16px" }}>
      <h1 style={{ fontFamily: "'Segoe UI', sans-serif", textAlign: "center" }}>
        Set - 2 Practical
      </h1>
      <h2 style={{ fontFamily: "'Segoe UI', sans-serif" }}>1. Counter App</h2>
      <Counter />
      <h2 style={{ fontFamily: "'Segoe UI', sans-serif" }}>2. Context API</h2>
      <Parent />
    </div>
  );
}