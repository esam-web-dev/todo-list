import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import Box from "@mui/material/Box";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
// import { useContext } from "react";
// import { todosContext } from "../Contexts/Context";
// import { useState } from "react";
// import { ToastContext } from "../Contexts/ContextToast"; ماعد الها داعي عملت بروفايدركومبوننت
import { useToast } from "../Contexts/ContextToast"; // هيك كأني عم اعمل يوز ستيت بس هي مختصرة
import { useDataReducer } from "../Contexts/Context";

export default function Todo({ todo, showTodoDelet, showeTodoEdit }) {
  // const { todos, setTodos } = useContext(todosContext);
  // تعديل للحالة
  // const toast = useContext(ToastContext);
  // تعديل للحالة لاني عملت بروفايدر كمكون
  const toast = useToast(); // Note.. : الاقواس هون لانو هية دالة تابع يعني
  let { resTodos2K, dispatchK } = useDataReducer();

  function handleClickCheck() {
    dispatchK({ type: "check", payload: { todoFromchild: todo } });
    toast.showHideToast("تم تعديل بنجاح");
  }

  function handleClickDel() {
    showTodoDelet(todo); //هيك بنوصل المهمة من الابن للأب عبر استدعاء الدالة يلي الأب أعطاها للابن
  }
  function handleClickEdi() {
    showeTodoEdit(todo); //هيك بنوصل المهمة من الابن للأب عبر استدعاء الدالة يلي الأب أعطاها للابن
  }

  return (
    <>
      <CardContent
        className="toDo"
        sx={{
          color: "secondary",
          minWidth: "270px",
          backgroundColor: "#283593",
          marginTop: 5,
          borderRadius: 3,
          border: "3px solid green",
        }}
      >
        <Grid container spacing={4} alignItems="center">
          {/* العمود الاول */}
          <Grid item size={8}>
            <Typography
              style={{
                textDecoration: todo.isCompleted ? "line-through" : "none",
              }}
              variant="h5"
            >
              {todo.title}
            </Typography>
            <Typography variant="body2"> {todo.details} </Typography>
          </Grid>
          {/* العمود الثاني */}
          <Grid item size={4}>
            <Box
              display="flex"
              gap={1} // مسافة بين الأزرار
            >
              <IconButton
                className="btnIcon"
                style={{
                  backgroundColor: todo.isCompleted ? "#8bc34a" : "white",
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  border: "1px solid green",
                }}
                onClick={handleClickCheck}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                onClick={handleClickEdi}
                className="btnIcon"
                style={{
                  backgroundColor: "white",
                  color: "#8bc34a",
                  border: "1px solid #8bc34a",
                }}
              >
                <EditOutlinedIcon />
              </IconButton>
              <IconButton
                className="btnIcon"
                style={{
                  backgroundColor: "white",
                  color: "#b23c17",
                  border: "1px solid #b23c17",
                }}
                onClick={handleClickDel}
              >
                <DeleteOutlinedIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </>
  );
}
