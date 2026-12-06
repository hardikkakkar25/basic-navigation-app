import {useRef,forwardRef} from "react";

const CustomInput = forwardRef((props, ref) => {
  return (
    <div className="mb-4">
      <label
        htmlFor="customInput"
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        {props.label}
      </label>
      <input
        ref={ref}
        type="text"
        id="customInput"
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder={props.placeholder}
        required
      />
    </div>
  );
});

CustomInput.displayName = "CustomInput"; // Set a display name for the component

function RefProps() {

  const inputRef = useRef(null);
  const secondInputRef = useRef(null);
  
  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const getInputValue = () => {
    if (inputRef.current) {
      alert(`First Input Value: ${inputRef.current.value}`);
    }
  }
  const getSecondInputValue = () => {
    if (secondInputRef.current) {
      alert(`Second Input Value: ${secondInputRef.current.value}`);
    }
  }

  const clearInputValue = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }

  const clearSecondInputValue = () => {
    if (secondInputRef.current) {
      secondInputRef.current.value = '';
    }
  }

  const handleSecondFocus = () => {
    if (secondInputRef.current) {
      secondInputRef.current.focus();
    }
  }
  return (
    <div className="w-full flex flex-col items-center justify-center p-4 rounded-lg shadow-md m-4 text-black bg-gray-100">
      <section>
        {" "}
        <h2 className="text-xl font-bold m-2">Ref Props</h2>
        <p className="text-gray-600 mb-4">
          This component demonstrates the use of refs in React. A ref allows you
          to access the DOM node directly.
        </p>
        <CustomInput
          ref={inputRef}
          label="First Input"
          placeholder="Enter text..."
        />
        <CustomInput
          ref={secondInputRef}
          label="Second Input"
          placeholder="Enter text..."
        />
        <section className="flex space-x-2 justify-between">
          <button
            onClick={handleFocus}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Focus First Input
          </button>
          <button
            onClick={handleSecondFocus}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Focus Second Input
          </button>
          <button
            onClick={getInputValue}
            className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded"
          >
            Get First Input Value
          </button>
          <button
            onClick={getSecondInputValue}
            className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
          >
            Get Second Input Value
          </button>
          <button
            onClick={clearInputValue}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Clear First Input
          </button>
          <button
            onClick={clearSecondInputValue}
            className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded"
          >
            Clear Second Input
          </button>
        </section>
      </section>
    </div>
  );
}

export default RefProps