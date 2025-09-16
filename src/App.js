import "./App.css";
import ToDolist from "./Commponnts/ToDolist";
import { createTheme, ThemeProvider } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { todosContext } from "./Contexts/Context";
// import SnackBar from "./Commponnts/SnackBar";
// import { ToastContext } from "./Contexts/ContextToast"; // ماعد الها طعمة استدعائها لانو عملت بروفيدر كمكون
import { ToastProvider } from "./Contexts/ContextToast";
import TodosProvider from "./Contexts/Context";

let theme = createTheme({
  typography: {
    fontFamily: ["Alex"],
  },
  palette: {
    primary: { main: "#65400c" },
    secondary: { main: "#aad245" },
  },
});

let initialValtodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "هذا كتاب عصام المظلوم يلي نظلم بحياته 0992911126",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "صلاة",
    details: "اداء صصلوات الخمس في اوقاتها",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "صدقة",
    details: "اعطاء صدقة لكل من يستحق",
    isCompleted: false,
  },
];

function App() {
  let [todos, setTodos] = useState(initialValtodos);

  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        {/* تم اختصار الكونتكست مع البروفايدر الى كومبو بروفايدر  */}
        <ToastProvider>
          <div
            className="App"
            style={{
              backgroundColor: "#191b1f",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              direction: "rtl",
            }}
          >
            <ToDolist />
          </div>
        </ToastProvider>
      </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
