import { useState } from "react";

const Users = {
  user: [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      address: {
        street: "123 Main St",
        city: "Anytown",
        state: "CA",
        zip: "12345",
      },
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      address: {
        street: "456 Oak Ave",
        city: "Somewhere",
        state: "NY",
        zip: "67890",
      },
    },
  ],
  themeData: [
    {
      primaryColor: "#3498db",
      secondaryColor: "#2ecc71",
      backgroundColor: "#f5f5f5",
      textColor: "#333333",
    },
  ],
  actions: [
    {
      type: "ADD_USER",
      payload: {
        id: 3,
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        address: {
          street: "789 Pine Rd",
          city: "Elsewhere",
          state: "TX",
          zip: "11223",
        },
      },
    },
    {
      type: "REMOVE_USER",
      payload: {
        id: 1,
      },
    },
  ],
};


function UsersComponent({ user, setUser, themeData, actions }) {
  function handleAddUser() {
    const newUser = actions.find((action) => action.type === "ADD_USER").payload;
    setUser((prevUsers) => [...prevUsers, newUser]);
  }
  function handleRemoveUser() {
    const userIdToRemove = actions.find((action) => action.type === "REMOVE_USER").payload.id;
    const indexToRemove = user.findIndex((u) => u.id === userIdToRemove);
    if (indexToRemove !== -1) {
      setUser((prevUsers) => prevUsers.filter((u) => u.id !== userIdToRemove));
    }
  }
  function handleChangeTheme() {
    document.getElementById("complex-props").style.backgroundColor = themeData[0].backgroundColor;
    let randomColor = Math.floor(Math.random()*16777215).toString(16);
    document.getElementById("complex-props").style.backgroundColor = "#" + randomColor;
  }
  return (
    <div className="w-full flex flex-col items-center justify-center p-4 rounded-lg shadow-md m-4 text-black bg-gray-100">
      <h2 className="text-xl font-bold m-2">Users List</h2>
      <ul className="list-disc pl-6">
        {user.map((u) => (
          <li key={u.id} className="mb-2">
            <strong>{u.name}</strong> - {u.email}
            <br />
            Address: {u.address.street}, {u.address.city}, {u.address.state}{" "}
            {u.address.zip}
          </li>
        ))}
      </ul>
      <h3 className="text-lg font-semibold mt-4">Change Theme </h3>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2 transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer" onClick={handleChangeTheme}>
        Change Theme
      </button>
      <h3 className="text-lg font-semibold mt-4">Actions</h3>
      <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-2 transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer" onClick={handleAddUser}>
        Add User
      </button>
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mt-2 transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer" onClick={handleRemoveUser}>
        Remove User
      </button>
    </div>
  );
}

function ComplexProps() {
  const [user, setUser] = useState(Users.user);

  return (
    <div
      className=" bg-white flex flex-col items-center justify-center p-4 m-4 rounded-lg shadow-md m-4 text-black"
      id="complex-props"
    >
      <h1 className="text-3xl font-bold mb-4 mt-4">Complex Props</h1>
      <p className="text-gray-600 mb-4 text-center text-lg">
        Demonstrates the use of complex props in a React component. The Users
        component accepts an object containing arrays and nested objects as
        props, allowing for more advanced data structures to be passed down to
        child components.
      </p>

      <section
        id="complex-props"
        className="w-full flex items-center justify-between p-4 rounded-lg shadow-md m-4 text-black bg-gray-100"
      >
        <UsersComponent
          user={user}
          setUser={setUser}
          themeData={Users.themeData}
          actions={Users.actions}
        />
      </section>
    </div>
  );
}

export default ComplexProps;
