import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";

const schema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
    .required("Phone is required"),
  dob: yup
    .date()
    .transform((value, originalValue) => {
      if (!originalValue) return null;

      const parsedDate = new Date(originalValue);
      return isNaN(parsedDate) ? null : parsedDate;
    })
    .max(new Date(new Date().setHours(0, 0, 0, 0)), "DOB must be in the past")
    .required("Date of birth is required"),
  gender: yup.string().required("Gender is required"),
  course: yup.string().required("Course is required"),
  year: yup.string().required("Year is required"),
  rollNumber: yup.string().required("Roll Number is required"),
  address: yup.string().min(10, "Address should be at least 10 characters"),
});

const StudentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    toast.success("Form submitted successfully 🎉");
    console.log("Student Data:", data);
  };

  const onError = (errors) => {
    const firstError = Object.values(errors)[0];
    if (firstError?.message) {
      toast.error("Fill the required data");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-4xl">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Student Registration Form
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit, onError)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* First Name */}
          <div>
            <label className="block font-medium mb-1">First Name</label>
            <input
              type="text"
              {...register("firstName")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.firstName?.message}</p>
          </div>

          {/* Last Name */}
          <div>
            <label className="block font-medium mb-1">Last Name</label>
            <input
              type="text"
              {...register("lastName")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.lastName?.message}</p>
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              {...register("email")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium mb-1">Phone</label>
            <input
              type="text"
              {...register("phone")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.phone?.message}</p>
          </div>

          {/* DOB */}
          <div>
            <label className="block font-medium mb-1">Date of Birth</label>
            <input
              type="date"
              {...register("dob")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.dob?.message}</p>
          </div>

          {/* Gender */}
          <div>
            <label className="block font-medium mb-1">Gender</label>
            <select
              {...register("gender")}
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <p className="text-red-500 text-sm">{errors.gender?.message}</p>
          </div>

          {/* Course */}
          <div>
            <label className="block font-medium mb-1">Course</label>
            <input
              type="text"
              {...register("course")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.course?.message}</p>
          </div>

          {/* Year */}
          <div>
            <label className="block font-medium mb-1">Year</label>
            <select
              {...register("year")}
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
            <p className="text-red-500 text-sm">{errors.year?.message}</p>
          </div>

          {/* Roll Number */}
          <div>
            <label className="block font-medium mb-1">Roll Number</label>
            <input
              type="text"
              {...register("rollNumber")}
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.rollNumber?.message}</p>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block font-medium mb-1">Address</label>
            <textarea
              {...register("address")}
              rows="3"
              className="w-full border rounded-lg p-2"
            />
            <p className="text-red-500 text-sm">{errors.address?.message}</p>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
