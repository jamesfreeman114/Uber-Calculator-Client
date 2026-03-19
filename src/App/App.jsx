import { Route, Routes } from "react-router-dom"
import { Homepage } from "../ApplicationViews/Homepage"
import { Totals } from "../ApplicationViews/Totals"

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/totals" element={<Totals />} />
    </Routes>
  )
}



