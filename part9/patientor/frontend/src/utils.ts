import axios from "axios";

interface ValidationIssue {
  path: string[];
  message: string;
}

// makes a readable text from the errors that the backend sends
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<{ error?: ValidationIssue[] }>(error)) {
    const issues = error.response?.data?.error;

    if (Array.isArray(issues)) {
      return issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join(', ');
    }

    return error.message;
  }

  return "Unknown error";
};
