import PostList from "./components/PostList";
import { posts } from "./data";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="logo">Көліктер</h1>
      <PostList posts={posts} />
    </div>
  );
}

export default App;