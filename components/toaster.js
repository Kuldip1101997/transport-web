import Alert from "@mui/material/Alert";

export default function Toaster(props) {
  return (
    <Alert className="!bg-slate-800" severity={props.type}>
      <p className="text-white font-semibold"> {props.message}</p>
    </Alert>
  );
}
