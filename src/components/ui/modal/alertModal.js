import { Snackbar, IconButton, Alert } from "@mui/material";

// const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success", // 'success', 'error', 'warning', 'info'
//  });
const AlertModal = ({ snackbar, setSnackbar }) => {
  return (
    <Snackbar
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "center",
      }}
      open={snackbar.open}
      autoHideDuration={6000}
      onClose={() => setSnackbar({ ...snackbar, open: false })}
    >
      <Alert
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        sx={{
          backgroundColor:
            snackbar.severity === "success"
              ? "green"
              : snackbar.severity === "error"
              ? "red"
              : snackbar.severity === "warning"
              ? "yellow"
              : snackbar.severity === "info"
              ? "blue"
              : "blue", // fallback
          color: "white",
        }}
      >
        {snackbar.message}
      </Alert>
    </Snackbar>
  );
};

export default AlertModal;
