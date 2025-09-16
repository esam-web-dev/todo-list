import * as React from "react";
// import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";

export default function SnackBar({ Open, Message, ResultColor }) {
  //   const handleClick = () => {
  //     setOpen(true);
  //   };

  //   const handleClose = (event, reason) => {
  //     if (reason === "clickaway") {
  //       return;
  //     }

  //   setOpen(false);
  //   };

  const action = (
    <React.Fragment>
      {/* <Button color="secondary" size="small" onClick={handleClose}> */}
      {/* UNDO */}
      {/* </Button> */}
      {/* <IconButton */}
      {/* size="small" */}
      {/* aria-label="close" */}
      {/* color="inherit" */}
      {/* onClick={Open} */}
      {/* > */}
      {/* <CloseIcon fontSize="small" /> */}
      {/* </IconButton> */}
    </React.Fragment>
  );

  return (
    <div>
      <Snackbar
        open={Open}
        autoHideDuration={6000}
        // onClose={handleClose}
        message="Note archived"
        action={action}
      >
        <Alert
          //   onClose={handleClose}
          severity={ResultColor}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {Message}
        </Alert>
      </Snackbar>
    </div>
  );
}
