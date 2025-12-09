import { useEffect, useState } from "react";
import ButtonAppBar from "./components/AppBar";
import TodoUi from "./components/TodoUi";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import AddTodo from "./components/AddTodo";

// ⭐️ NEW: Define the local server URL here! ⭐️
// Your server is running on port 5000, so we use that address.
const API_BASE_URL = "http://localhost:5000"; 

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [todos, setTodos] = useState({});
  const darkTheme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  useEffect(() => {
    // ⭐️ FIXED: Now using the local server address for fetching the list! ⭐️
    fetch(`${API_BASE_URL}/todos`, { 
      method: "GET",
    }).then((resp) => {
      resp.json().then((data) => {
        // console.log(data);
        setTodos(data);
      });
    });
  }, []);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        <ButtonAppBar
          check={darkMode}
          darkMode={darkMode}
          change={() => setDarkMode(!darkMode)}
        />
        {/* ⭐️ FIXED: Pass the local server URL as a prop to children components ⭐️ */}
        <TodoUi darkMode={darkMode} setTodos={setTodos} API_BASE_URL={API_BASE_URL} />
        <AddTodo todos={todos} setTodos={setTodos} API_BASE_URL={API_BASE_URL} />
      </div>
    </ThemeProvider>
  );
}

export default App;