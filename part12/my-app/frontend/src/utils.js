// finds the error message that the backend sent
export const getErrorMessage = (error) => {
  return error.response?.data?.error || 'something went wrong with the request'
}
