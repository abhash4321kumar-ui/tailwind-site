import './index.css'
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import 'remixicon/fonts/remixicon.css'

let root = createRoot(document.querySelector('#root'))

root.render(<App />)