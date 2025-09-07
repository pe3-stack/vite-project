import TextField from "../components/TextField";
import { useForm } from "react-hook-form";
import { useCallback } from "react";

type FormValues = {
  name: string;
};

const InitialPageForm = () => {
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = handleSubmit(
    (data) => {
      console.log(data);
    },
    (err) => {
      console.log(err);
    }
  );

  const handleResetValue = useCallback((name: keyof FormValues) => {
    setValue(name, "");
  }, []);

  return (
    <form onSubmit={onSubmit}>
      <TextField
        labelText={"Name"}
        {...register("name")}
        validationText={"validation"}
        onIconClick={() => handleResetValue("name")}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default InitialPageForm;
