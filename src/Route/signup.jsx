// import { useState } from "react";

// export default function Signup() {
//   const [role, setRole] = useState("user");
//   const [formData, setFormData] = useState({
//     name: "",
//     age: "",
//     dob: "",
//     contact: "",
//     password: "",
//     question1: "",
//     question2: "",
//     experience: "",
//     qualification: "",
//     serviceType: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Role:", role);
//     console.log("Form Data:", formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
//       <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-blue-100 p-6">
//         <h1 className="text-2xl font-bold text-center mb-6 text-blue-700">Signup</h1>

//         {/* Role Selection */}
//         <div className="flex justify-center gap-6 mb-6">
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="radio"
//               name="role"
//               value="user"
//               checked={role === "user"}
//               onChange={() => setRole("user")}
//             />
//             <span>User</span>
//           </label>

//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="radio"
//               name="role"
//               value="provider"
//               checked={role === "provider"}
//               onChange={() => setRole("provider")}
//             />
//             <span>Service Provider</span>
//           </label>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Common Fields */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleChange}
//               className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//             />

//             <input
//               type="number"
//               name="age"
//               placeholder="Age"
//               value={formData.age}
//               onChange={handleChange}
//               className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//             />

//             <input
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//             />

//             <input
//               type="text"
//               name="contact"
//               placeholder="Phone Number or Email"
//               value={formData.contact}
//               onChange={handleChange}
//               className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//             />
//           </div>

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//           />

//           {/* Personal Questions */}
//           <div className="space-y-3">
//             <input
//               type="text"
//               name="question1"
//               placeholder="Why do you want to use this platform?"
//               value={formData.question1}
//               onChange={handleChange}
//               className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//             />

//             <input
//               type="text"
//               name="question2"
//               placeholder="Preferred service location"
//               value={formData.question2}
//               onChange={handleChange}
//               className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//             />
//           </div>

//           {/* Service Provider Specific Fields */}
//           {role === "provider" && (
//             <div className="mt-4 border-t pt-4 space-y-3">
//               <h2 className="text-lg font-semibold">Service Provider Details</h2>

//               <input
//                 type="text"
//                 name="serviceType"
//                 placeholder="Service Type (Electrician, Plumber, etc)"
//                 value={formData.serviceType}
//                 onChange={handleChange}
//                 className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//               />

//               <input
//                 type="number"
//                 name="experience"
//                 placeholder="Years of Experience"
//                 value={formData.experience}
//                 onChange={handleChange}
//                 className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//               />

//               <input
//                 type="text"
//                 name="qualification"
//                 placeholder="Qualification / Certification"
//                 value={formData.qualification}
//                 onChange={handleChange}
//                 className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-2 w-full outline-none"
//               />
//             </div>
//           )}

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
//           >
//             Create Account
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";

// ✅ ADDED: Firebase imports
import { ref, push } from "firebase/database";
import { database } from "../firebase"; // ⚠️ adjust path if needed

export default function Signup() {
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    dob: "",
    contact: "",
    password: "",
    question1: "",
    question2: "",
    experience: "",
    qualification: "",
    serviceType: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ UPDATED: handleSubmit now saves data to Firebase
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userData = {
        role: role,
        name: formData.name,
        age: formData.age,
        dob: formData.dob,
        contact: formData.contact,
        password: formData.password, // ⚠️ for learning only
        question1: formData.question1,
        question2: formData.question2,
        experience: role === "provider" ? formData.experience : "",
        qualification: role === "provider" ? formData.qualification : "",
        serviceType: role === "provider" ? formData.serviceType : "",
        createdAt: new Date().toISOString(),
      };

      // users OR providers node based on role
      const dbRef = ref(
        database,
        role === "provider" ? "providers" : "users"
      );

      await push(dbRef, userData);

      alert("Signup successful!");

      // optional reset
      setFormData({
        name: "",
        age: "",
        dob: "",
        contact: "",
        password: "",
        question1: "",
        question2: "",
        experience: "",
        qualification: "",
        serviceType: "",
      });
      setRole("user");
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-blue-100 p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-700">
          Signup
        </h1>

        {/* Role Selection */}
        <div className="flex justify-center gap-6 mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="role"
              value="user"
              checked={role === "user"}
              onChange={() => setRole("user")}
            />
            <span>User</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="role"
              value="provider"
              checked={role === "provider"}
              onChange={() => setRole("provider")}
            />
            <span>Service Provider</span>
          </label>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Common Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="border rounded-lg p-2"
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              className="border rounded-lg p-2"
            />

            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="border rounded-lg p-2"
            />

            <input
              type="text"
              name="contact"
              placeholder="Phone Number or Email"
              value={formData.contact}
              onChange={handleChange}
              className="border rounded-lg p-2"
            />
          </div>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />

          {/* Personal Questions */}
          <input
            type="text"
            name="question1"
            placeholder="Why do you want to use this platform?"
            value={formData.question1}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />

          <input
            type="text"
            name="question2"
            placeholder="Preferred service location"
            value={formData.question2}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />

          {/* Provider Fields */}
          {role === "provider" && (
            <>
              <input
                type="text"
                name="serviceType"
                placeholder="Service Type"
                value={formData.serviceType}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />

              <input
                type="number"
                name="experience"
                placeholder="Years of Experience"
                value={formData.experience}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />

              <input
                type="text"
                name="qualification"
                placeholder="Qualification"
                value={formData.qualification}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
