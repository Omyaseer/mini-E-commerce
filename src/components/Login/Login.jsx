import { MdPersonPin } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Field, Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";


export default function LoginForm() {
  const navigate = useNavigate();
  const base_url = "https://dummyjson.com";

  const handleSubmit = async (values) => {
    try {
      const { data } = await axios.post(`${base_url}/auth/login`, values);
      localStorage.setItem("token", data.accessToken);
      toast.success("Login successful!");
      navigate("/");
    } catch (error) {
      toast.error("Login failed");
    }
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  return (
    <Formik
      onSubmit={handleSubmit}
      initialValues={{
        username: "",
        password: "",
      }}
      validationSchema={validationSchema}
    >
      <Form className="form1 m-auto w-fit p-4 flex flex-col gap-8 justify-center items-center">
        <h1 className="text-3xl ">Log in</h1>
        <div className="flex items-center gap-8">
          <Field
            name="username"
            type="text"
            className="p-2 border cyber-input border-b-black"
            placeholder="Enter your email"
          />
          <MdPersonPin className="text-4xl text-sky-400 " />
          <ErrorMessage
          name="username"
          className="text-fuchsia-500 font-bold"
          component={"p"}
        />
        </div>
        
        <div className="flex items-center gap-8">
          <Field
            name="password"
            type="password"
            className="p-2 border cyber-input border-b-black"
            placeholder="Enter your password"
          />
          <TbLockPassword className="text-4xl text-sky-400" />
          <ErrorMessage
          name="username"
          className="text-fuchsia-500 font-bold"
          component={"p"}
        />
        </div>
        
        <div>
          <button type="submit" className="bg-black cyber-button glow text-white px-10 py-2 m-2">
            Log in
          </button>
        </div>
      </Form>
    </Formik>
  );
}
