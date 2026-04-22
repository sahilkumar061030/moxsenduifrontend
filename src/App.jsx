import { ToastProvider } from "./components/ToastProvider";
import Home from "./pages/Home";

export default function App() {
  return (
    <ToastProvider>
      <Home />
    </ToastProvider>
  );
}
