import "./App.css";
import ChatWindow from "./components/ChatWindow";

function App() {
  return (
    <div>
      <h1 className="text-5xl justify-center align-center text-center pd-5 flex m-5 text-white">
        Chat App
      </h1>
      <ChatWindow />
    </div>
  );
}

export default App;
