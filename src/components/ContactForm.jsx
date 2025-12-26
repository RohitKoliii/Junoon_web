import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";
const ContactForm = () => {
  const [isLoading, setisLoading] = useState(false);
  const [checkValue, setcheckValue] = useState(false);

  const formik = useFormik({
    initialValues: {
      CaseNumber: "",
      Email: "",
      MobileNumber: "",
      Remarks: "",
      Product_Code: "JC",
      Company_Id: "JCP",
    },

    validationSchema: Yup.object({
      CaseNumber: Yup.string().required("Required"),
      MobileNumber: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Invalid mobile number.")
        .required("Required"),
      Email: Yup.string()
        .email("Email id must be valid")
        .required("Email id is required"),
      Remarks: Yup.string(),
    }),

    onSubmit: async (Values, { resetForm }) => {

      if(!checkValue){
        toast.info("Kindly check the declaration checkbox to proceed.")
        return;
      }

      setisLoading(true);
      try {
        const response = await axios.post(
          "http://localdev.earlywages.in/api/Common/ContactUs",
          Values,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status) {
          toast.success(
            response?.data?.Message || "Form Submitted Succesfully"
          );
        } else {
          toast.error(response?.data?.Message || "Something went wrong!");
        }

        setisLoading(false);
      } catch (error) {
        console.error(error.response?.data || error.message);
        toast.error(response.message || "Something went wrong!");
        setisLoading(false);
      }
      setisLoading(false);

      console.log(Values);
      resetForm();
    },
  });

  return (
    <>
      <div>
        <form
          onSubmit={formik.handleSubmit}
          className="border-b-2 border-b-primary bg-white p-10 max-md:px-5 rounded-xl max-lg:w-full m-auto shadow-xs shadow-gray-400"
        >
          <p className="text-lg font-semibold mb-0 head2">Track a Case</p>
          <p className="text-secondary mb-5">
            Reach out to us by calling, emailing or visiting our office to
            address grievance, or any other problems.
          </p>
          <div className="flex gap-4 max-md:flex-col">
            <div className="flex flex-col w-full">
              <label htmlFor="CaseNumber">Case Number:</label>
              <input
                className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                placeholder="Enter case number"
                type="text"
                name="CaseNumber"
                id=""
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.CaseNumber}
              />
              {formik.touched.CaseNumber && formik.errors.CaseNumber && (
                <p className="text-red-500 text-sm">
                  {formik.errors.CaseNumber}
                </p>
              )}
            </div>
            <div className="flex flex-col w-full">
              <label htmlFor="Email">Email:</label>
              <input
                className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                placeholder="Enter Email Id"
                type="text"
                name="Email"
                id="Email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.Email}
              />
              {formik.touched.Email && formik.errors.Email && (
                <p className="text-red-500 text-sm">{formik.errors.Email}</p>
              )}
            </div>
          </div>
          <div className="flex gap-4 mt-3">
            <div className="flex flex-col w-full">
              <label htmlFor="MobileNumber">Mobile Number:</label>
              <input
                className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                placeholder="Enter Mobile number"
                type="text"
                name="MobileNumber"
                id="MobileNumber"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.MobileNumber}
                maxLength={10}
              />
              {formik.touched.MobileNumber && formik.errors.MobileNumber && (
                <p className="text-red-500 text-sm">
                  {formik.errors.MobileNumber}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-4 mt-3">
            <div className="flex flex-col w-full">
              <label htmlFor="Remarks">Remark:</label>
              <textarea
                className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                placeholder="Write your Message here."
                type="text"
                name="Remarks"
                id="Remarks"
                rows={4}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.Remarks}
              />
              {formik.touched.Remarks && formik.errors.Remarks && (
                <p className="text-red-500 text-sm">{formik.errors.Remarks}</p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-2 w-full my-2">
            <input onChange={()=> setcheckValue(!checkValue)} type="checkbox" className="mt-2" id="check" checked={checkValue}/>
            <label className="text-sm leading-relaxed" htmlFor="check">
              I hereby authorize to send notification on SMS/Messages/
              Promotion/ Information messages.
            </label>
          </div>

          <div className="flex flex-col w-full my-5">
            <button
              disabled={isLoading}
              type="submit"
              className={`btn ${isLoading ? "bg-gray-300" : "btn-primary"}`}
            >
              {isLoading ? "Submiting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ContactForm;
