// import Container from "@mui/material/Container";
// import CardContent from "@mui/material/CardContent";
// import Typography from "@mui/material/Typography";
// import Divider from "@mui/material/Divider";
// import ToggleButton from "@mui/material/ToggleButton";
// import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
// import Todo from "./Todo";
// import { Grid } from "@mui/material";
// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";
// import { useState } from "react";
// import { useContext } from "react";
// import { todosContext } from "../Contexts/Context";
// import { v4 as uuidv4 } from "uuid";
// import { useEffect } from "react";
// import { useMemo } from "react";

// //

// import Dialog from "@mui/material/Dialog";
// import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import DialogContentText from "@mui/material/DialogContentText";
// import DialogTitle from "@mui/material/DialogTitle";

// export default function ToDolist() {
//   //** Start Staetes **//

//   // useContext
//   let { todos, setTodos } = useContext(todosContext);
//   // Dialog states
//   const [dialogTodo, setdialogTodo] = useState(null);
//   const [showDaialogDel, setDaialogDel] = useState(false);
//   const [showDaialogEdit, setDaialogEdit] = useState(false);

//   let [inpoValue, setinpoValue] = useState("");
//   const [filedTextValue, SetfiledTextValue] = useState({
//     title: "",
//     details: "",
//   });

//   //** End Staetes **//

//   //** Start Display From Local Storage **//

//   // هيك الاستدعاء غلط وقعنا بمشكلة ري ريندر متكررة
//   // let todosStorage = JSON.parse(localStorage.getItem("todosLocal"));
//   // setTodos(todosStorage);

//   // هون حطينا اليوزستيت ميمو مشان يتم يفلتر عرايح وعجاية فقققققط اذا تغيرت بدو بيعمل ري رندر عليها غير هيك لا
//   // ....completedTodos والقيمة المؤقتة تخزنت هون ب

//   useEffect(() => {
//     let todosStorage = JSON.parse(localStorage.getItem("todosLocal")) || [];
//     setTodos(todosStorage);
//   }, []);

//   //** End Display From Local Storage **//

//   //** Start Handular Functions **//
//   function handleClickAdd() {
//     const newTodo = {
//       id: uuidv4(),
//       title: inpoValue,
//       details: "",
//       isCompleted: false,
//     };

//     const updatedTodos = [...todos, newTodo];
//     setTodos(updatedTodos); // ضروري تخزنة بنفس المتغير
//     setinpoValue("");
//     localStorage.setItem("todosLocal", JSON.stringify(updatedTodos)); // ضروري تخزنة بنفس المتغير مشان الايدي مايختلف ويتسجل..=> مرة بل سيت شكل ومرة بل لوكل ستورج شكل
//   }

//   function handleChangeBtns(e) {
//     setdisplayTodosType(e.target.value);
//   }

//   function handleClickClosenforDialogDelet() {
//     setDaialogDel(false);
//   }

//   //{* Start Dialog Delet *}//
//   function showDeleDialog(todo) {
//     setdialogTodo(todo);
//     setDaialogDel(true);
//   }

//   function handleConformDel() {
//     let filterdArrTodps = todos.filter((todf) => {
//       return todf.id !== dialogTodo.id;
//     });
//     setTodos(filterdArrTodps);
//     localStorage.setItem("todosLocal", JSON.stringify(filterdArrTodps));
//     setDaialogDel(false);
//   }
//   //{* End Dialog Delet *}//

//   //{* Start Dialog Edite *}//
//   function showEdiDialog(todo) {
//     setdialogTodo(todo);
//     setDaialogEdit(true);
//   }

//   function handleConformEdi() {
//     let todosEdited = todos.map((tod) => {
//       if (tod.id == dialogTodo.id) {
//         // هي في حال تودو بساوي بعضن هاتو وعدل تايتل وديتيل وباقي تفصيل خليا نفسة
//         return {
//           ...tod,
//           title: dialogTodo.title,
//           details: dialogTodo.details,
//         };
//       } else {
//         return tod; // مشان يرجعلك الاوبجكتات القديمة يلي ماصار عليها تعديل نفسة.
//       }
//     });

//     setTodos(todosEdited);
//     setDaialogEdit(false);
//     localStorage.setItem("todosLocal", JSON.stringify(todosEdited));
//   }

//   function handleClickClosenforDialogEdit() {
//     setDaialogEdit(false);
//   }
//   //{* End Dialog Edite *}//

//   //** End Handular Functions **//

//   // {**Start Feltration Arrays**} //

//   let [displayTodosTypeValue, setdisplayTodosType] = useState("all");

//   let completedTodos = useMemo(() => {
//     // console.log("Hlo From Comp");
//     return todos.filter((tod) => {
//       return tod.isCompleted;
//     });
//   }, [todos]);
//   // ....notCompletedTodos والقيمة المؤقتة تخزنت هون ب
//   let notCompletedTodos = useMemo(() => {
//     // console.log("Hlo From Not-Comp");
//     return todos.filter((tod) => {
//       return !tod.isCompleted;
//     });
//   }, [todos]);

//   // هون مشان فلتر مين بدي يطبع
//   let todosTobeRender;

//   if (displayTodosTypeValue === "all") {
//     todosTobeRender = todos;
//   } else if (displayTodosTypeValue === "completed") {
//     todosTobeRender = completedTodos;
//   } else {
//     todosTobeRender = notCompletedTodos;
//   }

//   //  {**End Feltration Arrays**}

//   //** for Display  **//
//   let todosJsx = todosTobeRender.map((todo) => {
//     //  يقوم بأنشاء مكون لكل عنصر تودو
//     return (
//       <Todo
//         key={todo.id}
//         todo={todo}
//         showDelet={showDeleDialog}
//         showeEdit={showEdiDialog}
//       />
//     );
//   });

//   return (
//     <>
//       {/* Start Dialog for Delet */}
//       <Dialog
//         sx={{ direction: "rtl" }}
//         open={showDaialogDel} // هاد يلي عم يتحكم بأظهاراها واغلاقها للديالوغ
//         onClose={handleClickClosenforDialogDelet}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <DialogTitle id="alert-dialog-title">
//           هل انت متأكد من حذف هذه المهمة؟
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description">
//             لايمكنك التراجع عن الحذف في حال اكدت الحذف
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClickClosenforDialogDelet}>اغلاق</Button>
//           <Button autoFocus onClick={handleConformDel}>
//             نعم قم بالحذف
//           </Button>
//         </DialogActions>
//       </Dialog>
//       {/* End Dialog for Delet */}

//       {/* Start Dialog for Edite */}
//       <Dialog
//         sx={{ direction: "rtl" }}
//         open={showDaialogEdit} // هاد يلي عم يتحكم بأظهاراها واغلاقها للديالوغ
//         onClose={handleClickClosenforDialogEdit}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <DialogTitle id="alert-dialog-title">
//           هل انت متأكد من تعديل المهمة؟
//         </DialogTitle>
//         <DialogContent>
//           <TextField
//             autoFocus
//             required
//             margin="dense"
//             id="name"
//             name="email"
//             label="ادخل المهمة للتعديل"
//             type="text"
//             fullWidth
//             variant="standard"
//             value={filedTextValue.title}
//             onChange={(ev) => {
//               SetfiledTextValue({ ...dialogTodo, title: ev.target.value }); //Noted
//             }}
//           />
//           <TextField
//             autoFocus
//             required
//             margin="dense"
//             id="name"
//             name="email"
//             label="تفصيل المهمة"
//             type="text"
//             fullWidth
//             variant="standard"
//             value={filedTextValue.details}
//             onChange={(ev) => {
//               SetfiledTextValue({
//                 ...filedTextValue,
//                 details: ev.target.value,
//               });
//             }}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClickClosenforDialogEdit}>اغلاق</Button>
//           <Button autoFocus onClick={handleConformEdi}>
//             تأكيد بالتعديل
//           </Button>
//         </DialogActions>
//       </Dialog>
//       {/* End Dialog for Edite */}

//       <Container maxWidth="sm">
//         <CardContent
//           sx={{ backgroundColor: "white", height: "80vh", overflow: "scroll" }}
//         >
//           <Typography variant="h3" style={{ fontWeight: "200" }}>
//             مهامي
//           </Typography>
//           <Divider />
//           {/* Start Btns Display */}
//           <ToggleButtonGroup
//             exclusive
//             aria-label="text alignment"
//             style={{ marginTop: "20px" }}
//             value={displayTodosTypeValue}
//             onChange={handleChangeBtns}
//             color="primary"
//           >
//             <ToggleButton value="all">الكل</ToggleButton>
//             <ToggleButton value="completed">المنجز</ToggleButton>
//             <ToggleButton value="non-completed">غير المنجز</ToggleButton>
//           </ToggleButtonGroup>
//           {/* End Btns Display */}
//           {/*Start All Todos  */}
//           {todosJsx}
//           {/*End All Todos  */}
//           <Grid container spacing={2} style={{ marginTop: "20px" }}>
//             <Grid item size={{ xs: 12, sm: 6, md: 8 }}>
//               <TextField
//                 id="outlined-basic"
//                 label="عنوان المهمة"
//                 variant="outlined"
//                 sx={{ width: "100%" }}
//                 value={inpoValue}
//                 onChange={(e) => {
//                   setinpoValue(e.target.value);
//                 }}
//               />
//             </Grid>
//             <Grid item size={{ xs: 12, sm: 6, md: 4 }}>
//               <Button
//                 variant="contained"
//                 sx={{ width: "100%", height: "100%" }}
//                 onClick={handleClickAdd}
//                 disabled={inpoValue === ""}
//               >
//                 اضافة
//               </Button>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Container>
//     </>
//   );
// }
// ToDolist.

import Container from "@mui/material/Container";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import { Grid } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState, useContext, useEffect, useMemo, useReducer } from "react";
// import { ToastContext } from "../Contexts/ContextToast"; // هون بتستدعي الكونتكست يلي عاملة اكسبورت وليس المكون الاساسي
// import { todosContext } from "../Contexts/Context";
// import { v4 as uuidv4 } from "uuid";
import { useToast } from "../Contexts/ContextToast";
// import reducerFun from "../Redusers/TodosRedusers";
import { useDataReducer } from "../Contexts/Context";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

// import { TodosConext } from "../Contexts/Context";
export default function ToDolist() {
  // const { todos, setTodos } = useContext(todosContext); // طرسقة لستست العادية
  // let {showHideToast} = useContext(ContextToast) // فيك تعرفة هيك وفيك عن طريق وضع متغير متل سطر تحتاني
  let tost = useToast();
  let { resTodos2K, dispatchK } = useDataReducer(); // هون دمجت ريديوسر مع الكونتيكست كبروفايدر
  // ** Start Reuduser ** //

  // const [resReduser, dispatch] = useReducer(reducerFun, []);

  // ** End Reuduser ** //

  //
  const [dialogTodo, setdialogTodo] = useState(null);
  const [showDaialogDel, setDaialogDel] = useState(false);
  const [showDaialogEdit, setDaialogEdit] = useState(false);

  const [inpoValue, setinpoValue] = useState("");
  const [filedTextValue, SetfiledTextValue] = useState({
    title: "",
    details: "",
  });

  useEffect(() => {
    dispatchK({ type: "getLocalStorage" }); // كأني عم قلو عميل سيت
  }, []);

  function handleClickAdd() {
    // const newTodo = {
    // id: uuidv4(),
    // title: inpoValue,
    // details: "",
    // isCompleted: false,
    // };

    // const updatedTodos = [...todos, newTodo];
    // const updatedTodos = [...resReduser, newTodo];
    // setTodos(updatedTodos);
    // setinpoValue("");
    // localStorage.setItem("todosLocal", JSON.stringify(updatedTodos));
    // tost.showHideToast("تمت اضافة المهمة بنجاح");
    // ** ط2 ** //
    dispatchK({ type: "added", payload: { inpoValueTitle: inpoValue } });
    setinpoValue("");
    tost.showHideToast("تمت اضافة المهمة بنجاح");
  }

  function handleChangeBtns(e) {
    setdisplayTodosType(e.target.value);
  }

  function handleClickClosenforDialogDelet() {
    setDaialogDel(false);
  }

  function showDeleDialog(todoparmetarFromChild) {
    setdialogTodo(todoparmetarFromChild); // خنخزن المهمة يلي ضغطنا عليها
    setDaialogDel(true); // فتح نافذة الحذف
  }

  function handleConformDel() {
    // let filterdArrTodps = todos.filter((todf) => todf.id !== dialogTodo.id);
    dispatchK({
      type: "delet",
      payload: { todoSelectedFromChild: dialogTodo },
    });

    setDaialogDel(false);
    tost.showHideToast("تم الحذف بنجاح", "error");
  }

  function showEdiDialog(todo) {
    // ..... انتبه هي تدو نأخدت من الابن كبرميتر لنعرف اي ابن تم تعامل معو من حذف او تعديل او
    setdialogTodo(todo); // خنخزن المهمة يلي ضغطنا عليها
    SetfiledTextValue({ title: todo.title, details: todo.details }); // ✅
    setDaialogEdit(true); // فتح نافذة تعديل
  }

  function handleConformEdi() {
    // let todosEdited = todos.map((tod) => {
    // let todosEdited = resReduser.map((tod) => {
    //   if (tod.id === dialogTodo.id) {
    //     return {
    //       ...tod,
    //       title: filedTextValue.title,
    //       details: filedTextValue.details,
    //     };
    //   } else {
    //     return tod;
    //   }
    // });

    // setTodos(todosEdited);
    // localStorage.setItem("todosLocal", JSON.stringify(todosEdited));

    // ** ط2 ** //
    dispatchK({
      type: "Edit",
      payload: {
        newTitleFromDialog: filedTextValue.title,
        newDetailsFromDialog: filedTextValue.details,
        todoSelectedFromChild: dialogTodo,
      },
    });
    setDaialogEdit(false);
    tost.showHideToast("تم التعديل بنجاح", "success");
  }

  function handleClickClosenforDialogEdit() {
    setDaialogEdit(false);
  }

  let [displayTodosTypeValue, setdisplayTodosType] = useState("all");

  let completedTodos = useMemo(() => {
    // return todos.filter((tod) => tod.isCompleted);
    return resTodos2K.filter((tod) => tod.isCompleted);
  }, [resTodos2K]);

  let notCompletedTodos = useMemo(() => {
    return resTodos2K.filter((tod) => !tod.isCompleted);
  }, [resTodos2K]);

  let todosTobeRender =
    displayTodosTypeValue === "all"
      ? resTodos2K
      : displayTodosTypeValue === "completed"
      ? completedTodos
      : notCompletedTodos;

  let todosJsx = todosTobeRender.map((todo) => {
    return (
      <Todo
        key={todo.id}
        todo={todo}
        showTodoDelet={showDeleDialog}
        showeTodoEdit={showEdiDialog}
      />
    );
  });

  return (
    <>
      {/* Dialog Delete */}
      <Dialog
        sx={{ direction: "rtl" }}
        open={showDaialogDel}
        onClose={handleClickClosenforDialogDelet}
      >
        <DialogTitle>هل انت متأكد من حذف هذه المهمة؟</DialogTitle>
        <DialogContent>
          لايمكنك التراجع عن الحذف في حال اكدت الحذف
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClickClosenforDialogDelet}>اغلاق</Button>
          <Button autoFocus onClick={handleConformDel}>
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog Edit */}
      <Dialog
        sx={{ direction: "rtl" }}
        open={showDaialogEdit}
        onClose={handleClickClosenforDialogEdit}
      >
        <DialogTitle>هل انت متأكد من تعديل المهمة؟</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="ادخل المهمة للتعديل"
            fullWidth
            variant="standard"
            value={filedTextValue.title}
            onChange={(e) =>
              SetfiledTextValue({
                ...filedTextValue,
                title: e.target.value,
              })
            }
          />
          <TextField
            margin="dense"
            label="تفصيل المهمة"
            fullWidth
            variant="standard"
            value={filedTextValue.details}
            onChange={(e) =>
              SetfiledTextValue({
                ...filedTextValue,
                details: e.target.value,
              })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClickClosenforDialogEdit}>اغلاق</Button>
          <Button autoFocus onClick={handleConformEdi}>
            تأكيد بالتعديل
          </Button>
        </DialogActions>
      </Dialog>

      {/* Main UI */}
      <Container maxWidth="sm">
        <CardContent
          sx={{
            backgroundColor: "white",
            height: "80vh",
            overflow: "scroll",
          }}
        >
          <Typography variant="h3" style={{ fontWeight: "200" }}>
            مهامي
          </Typography>
          <Divider />

          {/* Filter Buttons */}
          <ToggleButtonGroup
            exclusive
            aria-label="text alignment"
            style={{ marginTop: "20px" }}
            value={displayTodosTypeValue}
            onChange={handleChangeBtns}
            color="primary"
          >
            <ToggleButton value="all">الكل</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
          </ToggleButtonGroup>

          {/* Todos */}
          {todosJsx}

          {/* Add New Todo */}
          <Grid container spacing={2} style={{ marginTop: "20px" }}>
            <Grid item xs={8}>
              <TextField
                label="عنوان المهمة"
                variant="outlined"
                sx={{ width: "100%" }}
                value={inpoValue}
                onChange={(e) => setinpoValue(e.target.value)}
              />
            </Grid>
            <Grid item xs={4}>
              <Button
                variant="contained"
                sx={{ width: "100%", height: "100%" }}
                onClick={handleClickAdd}
                disabled={inpoValue === ""}
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Container>
    </>
  );
}
