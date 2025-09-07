import React from "react";
import { Alert, Box, Grid, IconButton, Typography } from "@mui/material";
import Input, { InputProps } from "@mui/material/Input";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";

interface TextField extends InputProps {
  labelText: string;
  name?: string;
  value?: string | number;
  validationText?: string;
  onIconClick: (value?: string) => void;
}

const StyledInput = styled(Input)(() => ({
  width: "100%",
  input: {
    padding: "10px",
  },
  "&:hover": {
    backgroundColor: "#efefef",
  },
}));

const TextField = React.forwardRef<HTMLInputElement, TextField>(
  ({ labelText, name, onIconClick, validationText, ...props }, ref) => (
    <Grid container flexDirection="column">
      <Grid p={1}>
        <Grid>
          <Typography variant="body2" color={"var(--color-label-primary)"}>
            {labelText}
          </Typography>
        </Grid>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #ccc",
            borderRadius: 1,
            paddingLeft: 1,
            paddingRight: 0.5,
            width: "100%",
          }}
        >
          <StyledInput
            autoComplete="Close"
            {...props}
            name={name}
            inputRef={ref}
          />
          <IconButton onClick={() => onIconClick(name)}>
            <CloseIcon />
          </IconButton>
        </Box>
        {validationText && (
          <Grid mt={2}>
            <Alert severity="error">{validationText}</Alert>
          </Grid>
        )}
      </Grid>
    </Grid>
  )
);

export default TextField;
