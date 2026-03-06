import Sidebar from './Sidebar'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <h1>Welcome to Data Analysis Dashboard</h1>
        <p>Click on "Data Analysis" in the sidebar to see the wheel menu</p>
      </main>
    </div>
  )
}

export default App
