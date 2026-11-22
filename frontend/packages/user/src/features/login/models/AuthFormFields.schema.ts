import * as Yup from 'yup';

export const AuthFormFieldsSchema = Yup.object({
  email: Yup.string().required('Обязательно для заполнения').email('Некорректный email'),
  password: Yup.string().required('Обязательно для заполнения'),
});

export type AuthFormFieldsSchemaType = Yup.InferType<typeof AuthFormFieldsSchema>;
