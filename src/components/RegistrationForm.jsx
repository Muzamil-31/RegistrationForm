import { useFormik } from "formik";
import validateRegistration from "../validation/validateRegistration";

const fields = [
  { name: "fullName", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
];

export default function RegistrationForm() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate: validateRegistration,
    onSubmit(values, { resetForm, setStatus }) {
      const name = values.fullName.trim();
      resetForm();
      setStatus(`Registration successful, ${name}!`);
    },
  });

  return (
    <section className="w-full max-w-md rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Student Registration
      </h1>

      <form
        noValidate
        onSubmit={formik.handleSubmit}
        onChange={() => {
          if (formik.status) formik.setStatus(undefined);
        }}
        className="space-y-4"
      >
        {fields.map(({ name, label, type, autoComplete }) => {
          const error = formik.touched[name] && formik.errors[name];

          return (
            <div key={name}>
              <label
                htmlFor={name}
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                {label}
              </label>

              <input
                id={name}
                type={type}
                autoComplete={autoComplete}
                required
                {...formik.getFieldProps(name)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${name}-error` : undefined}
                className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 ${
                  error
                    ? "border-red-500 focus:ring-red-300"
                    : "border-slate-300 focus:ring-blue-300"
                }`}
              />

              {error && (
                <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <button
          type="submit"
          className="w-full rounded-md bg-blue-700 py-2 font-semibold text-white hover:bg-blue-800"
        >
          Register
        </button>
      </form>

      <p role="status" className="text-sm font-medium text-green-700">
        {formik.status && <span className="mt-4 block">{formik.status}</span>}
      </p>
    </section>
  );
}