import axios from 'axios';

export const getErrorMessage = (error: unknown, fallback = 'Щось пішло не так.') => {
  if (axios.isAxiosError(error)) {
    return (error.response?.data?.message as string) || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
