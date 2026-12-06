
function Navbar() {
  const sections = [
    { id: 'homepage', name: 'Homepage', icon: '🛖' },
    { id: 'basic-props', name: 'BasicProps', icon: '📝' },
    { id: 'children-props', name: 'ChildrenProps', icon: '👶' },
    { id: 'complex-props', name: 'ComplexProps', icon: '🧩' },
    { id: 'ref-props', name: 'RefProps', icon: '🔗' },
    { id: 'theme-toggler', name: 'ThemeToggler', icon: '🎨' },
  ]
    return (
    <div className="sticky top-0 left-0 w-full shadow-md z-50 bg-gray-750 text-gray-400 h-19 flex items-center justify-center">
        <ul className="navbar-list flex items-center justify-between px-4 py-2">
          {sections.map((section) => (
            <li key={section.id} className="navbar-item px-4 py-2 hover:bg-gray-700 rounded">
              <a href={`#${section.id}`} className="navbar-link">
                {section.icon} {section.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )
  }

export default Navbar