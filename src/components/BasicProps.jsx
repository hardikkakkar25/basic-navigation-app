function Button({ Text , Color,Size,Disabled, onClick }) {
  return (
    <button
      style={{ backgroundColor: Color }}
      className={` hover:bg-${Color}-700 text-white font-bold py-2 px-4 rounded-lg ${Size === "sm" ? "text-sm px-2":""} ${Size === "md" ? "text-md px-4" :""} ${Size === "lg" ? "text-lg px-6" :""} transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`}
      onClick={onClick}
      disabled={Disabled}
    >
      {Text}
    </button>
  );
}
import { useState } from "react";
function BasicProps() {
    const [clickCount, setClickCount] = useState(0);
  return (
    <div
      className=" bg-white flex flex-col items-center justify-center p-4 m-4 rounded-lg shadow-md m-4 text-black"
      id="basic-props"
    >
      <h1 className="text-3xl font-bold mb-4 mt-4">Basic Props</h1>
      <p className="text-gray-600 mb-4 text-center text-lg">
        Provides a simple example of how to use props in a React component. The
        Button component accepts several props, including Text, Color, Size,
        Disabled, and onClick. These props allow you to customize the button's
        appearance and behavior when it is rendered in the BasicProps component.
        also, the BasicProps component demonstrates how to use the Button
        component with different prop values, showcasing the flexibility and
        reusability of React components.
      </p>
      <h1 className="text-2xl font-bold m-4">Click Count: {clickCount}</h1>
      <section
        id="basic-props"
        className="w-full flex items-center justify-between p-4 rounded-lg shadow-md m-4 text-black bg-gray-100"
      >
        <h2 className="text-xl font-bold m-2">
          Different Button Color Variants
        </h2>
        <Button
          Text="Click me!"
          Color="blue"
          Size="md"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
        <Button
          Text="Click me!"
          Color="red"
          Size="md"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
        <Button
          Text="Click me!"
          Color="green"
          Size="md"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />

      </section>
      <section
        id="basic-props"
        className="w-full flex items-center justify-between p-4 rounded-lg shadow-md m-4 text-black bg-gray-100"
      >
        <h2 className="text-xl font-bold m-2">
          Different Button Disabled Variants
        </h2>
        <Button
          Text="Click me!"
          Color="blue"
          Size="md"
          Disabled={true}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
        <Button
          Text="Click me!"
          Color="red"
          Size="md"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
        <Button
          Text="Click me!"
          Color="green"
          Size="md"
          Disabled={true}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
      </section>
      <section
        id="basic-props"
        className="w-full flex items-center justify-between p-4 rounded-lg shadow-md m-4 text-black bg-gray-100"
      >
        <h2 className="text-xl font-bold m-2">
          Different Button size Variants
        </h2>
        <Button
          Text="Click me!"
          Color="blue"
          Size="sm"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
        <Button
          Text="Click me!"
          Color="red"
          Size="md"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
        <Button
          Text="Click me!"
          Color="green"
          Size="lg"
          Disabled={false}
          onClick={() => {
            setClickCount(clickCount + 1);
          }}
        />
      </section>
    </div>
  );
}

export default BasicProps