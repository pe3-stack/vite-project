import {
  useForm,
  FieldValues,
  UseFormProps,
  UseFormReturn,
  Path,
} from "react-hook-form";

type UseCustomFormReturn<T extends FieldValues> = UseFormReturn<T> & {
  registerTextInput: (
    name: Path<T>,
    options?: Parameters<UseFormReturn<T>["register"]>[1]
  ) => {
    validationText?: string;
  } & ReturnType<UseFormReturn<T>["register"]>;
};

export default function useCustomForm<T extends FieldValues>(
  props?: UseFormProps<T>
): UseCustomFormReturn<T> {
  const form = useForm<T>({
    ...props,
  });

  const { register, formState } = form;

  const registerTextInput = (
    name: Path<T>,
    options?: Parameters<typeof register>[1]
  ) => {
    const field = register(name, options);
    const error = formState.errors[name];
    return {
      ...field,
      validationText: error?.message as string | undefined,
    };
  };

  return {
    ...form,
    registerTextInput,
  };
}
