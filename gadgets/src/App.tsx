import GadgetForm from "./components/GadgetForm";
import GadgetList from "./components/GadgetList";
import GadgetSearch from "./components/GadgetSearch";

function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h1>Gadgets Management</h1>
      <GadgetForm />
      <GadgetSearch />
      <GadgetList />
    </div>
  );
}

export default App;
