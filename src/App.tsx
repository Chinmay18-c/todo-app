import React, { useMemo, useState, type FormEvent } from "react";

function App() {
  type Filter = "all" | "active" | "completed";
  type Todo = { id: string; text: string; done: boolean };

  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [newText, setNewText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([
    { id: crypto.randomUUID(), text: "Design the Todo UI", done: false },
    { id: crypto.randomUUID(), text: "Add filters + search", done: true },
    { id: crypto.randomUUID(), text: "Keep it UI-only", done: false }
  ]);

  const { total, done, left } = useMemo(() => {
    const totalCount = todos.length;
    const doneCount = todos.filter((t) => t.done).length;
    return { total: totalCount, done: doneCount, left: totalCount - doneCount };
  }, [todos]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return todos.filter((t) => {
      const matchesQuery = q ? t.text.toLowerCase().includes(q) : true;
      const matchesFilter =
        filter === "all" ? true : filter === "active" ? !t.done : t.done;
      return matchesQuery && matchesFilter;
    });
  }, [filter, query, todos]);

  function addTodo(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = newText.trim();
    if (!text) return;
    setTodos((prev) => [{ id: crypto.randomUUID(), text, done: false }, ...prev]);
    setNewText("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.done));
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <header className="mb-6 text-left">
        <h1 className="m-0">Todo</h1>
        <p className="mt-2 text-sm" style={{ opacity: 0.9 }}>
          UI-only Todo screen (filters + search).
        </p>
      </header>

      <section
        className="rounded-2xl border p-4 text-left"
        style={{ borderColor: "var(--border)", boxShadow: "var(--shadow)" }}
      >
        <form onSubmit={addTodo} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Add a new todo…"
            className="w-full rounded-xl border px-3 py-2"
            style={{ borderColor: "var(--border)" }}
          />
          <button
            type="submit"
            className="rounded-xl px-4 py-2 font-semibold"
            style={{
              background: "var(--accent)",
              color: "white"
            }}
          >
            Add
          </button>
        </form>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "active", "completed"] as const).map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className="rounded-full px-3 py-1 text-sm font-medium"
                  style={{
                    background: active ? "var(--accent)" : "var(--accent-bg)",
                    color: active ? "white" : "var(--text-h)",
                    border: `1px solid ${active ? "transparent" : "var(--accent-border)"}`
                  }}
                  aria-pressed={active}
                >
                  {f[0].toUpperCase() + f.slice(1)}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="w-full rounded-xl border px-3 py-2 sm:w-56"
              style={{ borderColor: "var(--border)" }}
            />

            <button
              type="button"
              onClick={clearCompleted}
              disabled={done === 0}
              className="rounded-xl px-3 py-2 text-sm font-medium"
              style={{
                background: "var(--social-bg)",
                opacity: done === 0 ? 0.5 : 1,
                cursor: done === 0 ? "not-allowed" : "pointer"
              }}
            >
              Clear completed
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full px-3 py-1" style={{ background: "var(--social-bg)" }}>
            <strong style={{ color: "var(--text-h)" }}>{left}</strong> left
          </span>
          <span className="rounded-full px-3 py-1" style={{ background: "var(--social-bg)" }}>
            <strong style={{ color: "var(--text-h)" }}>{done}</strong> done
          </span>
          <span className="rounded-full px-3 py-1" style={{ background: "var(--social-bg)" }}>
            <strong style={{ color: "var(--text-h)" }}>{total}</strong> total
          </span>
        </div>
      </section>

      <section className="mt-4 text-left">
        {visible.length === 0 ? (
          <div
            className="rounded-2xl border border-dashed p-6"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="m-0">No todos match your filters.</p>
            <p className="mt-2 text-sm" style={{ opacity: 0.85 }}>
              Try changing the filter or clearing search.
            </p>
          </div>
        ) : (
          <ul className="m-0 grid list-none gap-2 p-0">
            {visible.map((t) => (
              <li
                key={t.id}
                className="flex items-start justify-between gap-3 rounded-2xl border bg-white/5 p-3"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={() => toggleTodo(t.id)}
                  className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border"
                  style={{
                    borderColor: t.done ? "transparent" : "var(--border)",
                    background: t.done ? "rgb(16 185 129)" : "transparent",
                    color: t.done ? "white" : "transparent"
                  }}
                  aria-label={t.done ? "Mark as not done" : "Mark as done"}
                  aria-pressed={t.done}
                >
                  ✓
                </button>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    className="m-0 text-sm"
                    style={{
                      color: t.done ? "var(--text)" : "var(--text-h)",
                      textDecoration: t.done ? "line-through" : "none",
                      overflowWrap: "anywhere"
                    }}
                  >
                    {t.text}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTodo(t.id)}
                  className="rounded-xl px-2 py-1 text-sm font-medium"
                  style={{ background: "var(--social-bg)" }}
                  aria-label="Delete todo"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
