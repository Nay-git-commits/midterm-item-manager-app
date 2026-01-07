import { HashRouter, Routes, Route } from "react-router-dom";
import ItemManager from "./components/item-manager-app"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route index element={<ItemManager />} />
        <Route path="/midterm-quotation-app" element={<ItemManager/>}></Route>
      </Routes>
    </HashRouter>
  )
}

export default App
