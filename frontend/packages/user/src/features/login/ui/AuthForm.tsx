'use client';

import { useState } from 'react';
import { useFormik } from 'formik';
import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material';
import { DependencyContainer, type CommonResponse } from '@app/shared';
import { AuthDataFactory, type AuthRepositoryInterface, AuthRepositoryServiceId } from '@app/user/entities';
import { AuthFormFieldsSchema, type AuthFormFieldsSchemaType } from '@app/user/features/login/models/AuthFormFields.schema';

const authRepository: AuthRepositoryInterface = DependencyContainer.get(AuthRepositoryServiceId);

const AuthForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const formik = useFormik<AuthFormFieldsSchemaType>({
    initialValues: AuthDataFactory.createInitial(),
    validationSchema: AuthFormFieldsSchema,
    validateOnChange: false,
    validateOnBlur: true,
    onSubmit: async (values: AuthFormFieldsSchemaType) => {
      setError(null);
      try {
        setLoading(true);
        const response: CommonResponse = await authRepository.login(AuthDataFactory.create(values));
        setSuccess(response.message ?? '');
        setLoading(false);
      } catch (exception: unknown) {
        setError((exception as Error).message);
      }
    },
  });

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      noValidate
      sx={{ maxWidth: 400, width: '100%' }}
    >
      <Stack spacing={3}>
        <Typography variant="h5">Авторизация</Typography>
        {success && <Alert severity="error">{success}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && !!formik.errors.email}
          helperText={formik.touched.email && formik.errors.email}
          fullWidth
        />
        <TextField
          name="password"
          label="Пароль"
          type="password"
          autoComplete="current-password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && !!formik.errors.password}
          helperText={formik.touched.password && formik.errors.password}
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          loading={loading}
          fullWidth
        >
          Войти
        </Button>
      </Stack>
    </Box>
  );
};
