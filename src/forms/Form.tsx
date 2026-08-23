import { createContext, useContext, useState, type ReactNode, type FormEvent } from "react";
import { cn } from "@/libs/utils";

interface FormContextType {
  values: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  setValue: (name: string, value: any) => void;
  setError: (name: string, error: string) => void;
  clearError: (name: string) => void;
  setTouched: (name: string) => void;
  validate: () => boolean;
  reset: () => void;
}

const FormContext = createContext<FormContextType | null>(null);

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) throw new Error("Form components must be used within <Form>");
  return context;
}

interface FormProps {
  children: ReactNode;
  onSubmit?: (values: Record<string, any>) => void;
  initialValues?: Record<string, any>;
  className?: string;
}

function Form({ children, onSubmit, initialValues = {}, className }: FormProps) {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouchedState] = useState<Record<string, boolean>>({});

  const setValue = (name: string, value: any) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    clearError(name);
  };

  const setError = (name: string, error: string) => {
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const clearError = (name: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const setTouched = (name: string) => {
    setTouchedState((prev) => ({ ...prev, [name]: true }));
  };

  const validate = () => {
    return Object.keys(errors).length === 0;
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouchedState({});
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit?.(values);
    }
  };

  return (
    <FormContext.Provider value={{ values, errors, touched, setValue, setError, clearError, setTouched, validate, reset }}>
      <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
        {children}
      </form>
    </FormContext.Provider>
  );
}

interface FormFieldProps {
  name: string;
  children: ReactNode;
  label?: string;
  description?: string;
  required?: boolean;
  className?: string;
}

function FormField({ name, children, label, description, required, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-[var(--text)]">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children}
      {description && <p className="text-xs text-[var(--text-muted)]">{description}</p>}
      <FormMessage name={name} />
    </div>
  );
}

function FormMessage({ name }: { name: string }) {
  const { errors } = useFormContext();
  const error = errors[name];
  if (!error) return null;
  return <p className="text-sm text-red-500">{error}</p>;
}

function FormDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-xs text-[var(--text-muted)]", className)}>{children}</p>;
}

export { Form, FormField, FormMessage, FormDescription };
