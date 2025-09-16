import { createContext } from "react";
import { useReducer } from "react";
import { useContext } from "react";
import reducerFun from "../Redusers/TodosRedusers";

export let TodosConext = createContext([]);

// Not...
let TodosProvider = ({ children }) => {
  // رح عرف هون اليوز رديوسر لانو لازم تعرفة بقلب فنكشن
  let [resTodos2, dispatch] = useReducer(reducerFun, []);

  return (
    <TodosConext.Provider
      value={{ resTodos2K: resTodos2, dispatchK: dispatch }}
    >
      {children}
    </TodosConext.Provider>
  );
};

export default TodosProvider;

// شان اذا حدا بدو يستخدم البيانات تبع  الكونكست بعمل اليوز هون

export let useDataReducer = () => {
  return useContext(TodosConext);
};
