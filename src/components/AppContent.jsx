import BasicProps from "./BasicProps"
import ChildrenProps from "./ChildrenProps"
import Homepage from "./Homepage"
import ComplexProps from "./ComplexProps"
import RefProps from "./RefProps"
function AppContent() {
  return (
    <div className="w-full bg-gray-900 text-white">
        <Homepage />
        <BasicProps />
        <ChildrenProps />
        <ComplexProps />
        <RefProps/>
        <footer className="bg-gray-800 text-white p-4 text-center">
          <p>&copy; 2026 Hardik Kakkar. All rights reserved. made with ❤️</p>
        </footer>
    </div>
  )
}

export default AppContent