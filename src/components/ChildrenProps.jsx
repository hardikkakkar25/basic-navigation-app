function Card({ title, children }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 m-4 text-black">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <div>{children}</div>
    </div>
  );
}

function ChildrenProps() {
  return (
    <div className="container mx-auto px-4 py-8 bg-white rounded-lg shadow-md m-4 text-black">
        <h1 className="text-3xl font-bold mb-4 mt-4 text-center">Children Props</h1>
        <p className="text-gray-600 mb-4 text-center text-lg">
          The ChildrenProps component demonstrates how to use the children prop in a React component. The Card component accepts a title prop and uses the children prop to render any content passed between its opening and closing tags. This allows for greater flexibility and reusability of the Card component, as it can be used to display different types of content while maintaining a consistent layout and styling.
        </p>
        <section
          id="children-props"
          className="w-full flex items-center justify-between p-4 rounded-lg shadow-md m-4 text-black bg-gray-100"
        >
          <h2 className="text-xl font-bold m-2">
            Example of using the children prop in a Card component
          </h2>
          <Card title="Card Title">
            <p>This is an example of using the children prop in a Card component.</p>
            <p>You can pass any content you want between the opening and closing tags of the Card component.</p>
          </Card>
        </section>
    </div>
  )
}

export default ChildrenProps