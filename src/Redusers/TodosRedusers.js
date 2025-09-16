import { v4 as uuidv4 } from "uuid";

export default function reducerFun(currentResult, action) {
  switch (action.type) {
    case "added": {
      const newTodo = {
        id: uuidv4(),
        title: action.payload.inpoValueTitle,
        details: "",
        isCompleted: false,
      };

      const updatedTodos = [...currentResult, newTodo];
      localStorage.setItem("todosLocal", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "delet": {
      let filterdArrTodps = currentResult.filter(
        (todf) => todf.id !== action.payload.todoSelectedFromChild.id //Not...................
      );
      localStorage.setItem("todosLocal", JSON.stringify(filterdArrTodps));
      return filterdArrTodps;
    }

    case "Edit": {
      let todosEdited = currentResult.map((tod) => {
        if (tod.id === action.payload.todoSelectedFromChild) {
          return {
            ...tod,
            title: action.payload.newTitleFromDialog,
            details: action.payload.newDetailsFromDialog,
          };
        } else {
          return tod;
        }
      });
      localStorage.setItem("todosLocal", JSON.stringify(todosEdited));
      return todosEdited;
    }

    case "check": {
      let updateTodos = currentResult.map((tod) => {
        if (tod.id === action.payload.todoFromchild.id) {
          return { ...tod, isCompleted: !tod.isCompleted };
        }
        return tod;
      });

      localStorage.setItem("todosLocal", JSON.stringify(updateTodos));
      return updateTodos;
    }

    case "getLocalStorage": {
      let todosStorage = JSON.parse(localStorage.getItem("todosLocal")) || [];
      return todosStorage;
    }

    default: {
      throw Error("Unknown Type" + action.type);
    }
  }
}
