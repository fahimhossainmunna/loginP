import React, { useState } from "react";

const Form = () => {
  const data = {
    email: "",
    password: "",
    remember: false,
  };

  const [inputData, setInputData] = useState(data);
  const [showToast, setShowToast] = useState(false);

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setInputData({
      ...inputData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const submit = (event) => {
    event.preventDefault();

    if (!inputData.email || !inputData.password || !inputData.remember) {
      alert("All fields are mandatory");
    } else {
      setShowToast(true);

      // toast auto hide after 2 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 2000);

      // reset form
      setInputData(data);
    }
  };

  return (
    <div className="relative">
      {/* Toast */}
      {showToast && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg animate-fadeIn">
          Signup successful!
        </div>
      )}

      <form
        onSubmit={submit}
        className="max-w-sm mx-auto bg-[#efecec] p-10 mt-10 rounded-2xl"
      >
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your email
          </label>
          <input
            type="email"
            id="email"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="name@flowbite.com"
            onChange={handleInput}
            value={inputData.email}
            name="email"
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="password"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your password
          </label>
          <input
            type="password"
            id="password"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="••••••••"
            onChange={handleInput}
            value={inputData.password}
            name="password"
          />
        </div>

        <label htmlFor="remember" className="flex items-center mb-5">
          <input
            id="remember"
            type="checkbox"
            name="remember"
            checked={inputData.remember}
            className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
            onChange={handleInput}
          />
          <p className="ms-2 text-sm font-medium text-heading select-none">
            I agree with the{" "}
            <a href="#" className="text-fg-brand hover:underline">
              terms and conditions
            </a>
            .
          </p>
        </label>

        <button
          type="submit"
          className="text-white bg-blue-900 border border-transparent hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 shadow-xs font-medium rounded-[5px] text-sm px-4 py-2.5 duration-300 focus:outline-none"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
