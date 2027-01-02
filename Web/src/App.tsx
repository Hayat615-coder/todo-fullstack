import { useEffect, useState } from "react";
import { useUi } from "./stores/ui";
import { useTodos } from "./hooks/todos";
import { useLists } from "./hooks/lists";
import { useStats } from "./hooks/stats";

function App() {
  const view = useUi((s) => s.view);
  const listId = useUi((s) => s.listId);
  const priority = useUi((s) => s.priority);
  const search = useUi((s) => s.search);
  const sort = useUi((s) => s.sort);
  const showView = useUi((s) => s.showView);
  const showList = useUi((s) => s.showList);
  const setSearch = useUi((s) => s.setSearch);

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const todos = useTodos({
    view,
    listId,
    priority,
    q: debouncedSearch,
    sort,
  });

  const lists = useLists();
  const stats = useStats();

  if (todos.isPending || lists.isPending || stats.isPending) {
    return <p>Loading...</p>;
  }

  if (todos.isError || lists.isError || stats.isError) {
    return <p>Unable to load your todos.</p>;
  }

  return (
    <main>
      <h1>Shiera Todo</h1>

      <p>
        {stats.data.open} open, {stats.data.completed} done
      </p>

      <nav>
        <button onClick={() => showView("all")}>All todos</button>
        <button onClick={() => showView("today")}>Today</button>
        <button onClick={() => showView("upcoming")}>Upcoming</button>
        <button onClick={() => showView("completed")}>Completed</button>
      </nav>

      <section>
        {lists.data.map((list) => (
          <button key={list.id} onClick={() => showList(list.id)}>
            {list.name} ({list.openCount})
          </button>
        ))}
      </section>

      <input
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {todos.data.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
