import { TextField } from "@mui/material";

export default function SmallTimeInput(props: any) {
  return (
    <TextField
      {...props}
      type="time"
      fullWidth
      InputLabelProps={{
        shrink: true,
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          height: 38,
          borderRadius: "10px",
        },
        "& .MuiInputBase-input": {
          padding: "6px 12px",
          fontSize: "12px",
        },
        ...props.sx,
      }}
    />
  );
}
