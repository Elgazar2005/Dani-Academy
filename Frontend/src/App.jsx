
import { Toaster, toast } from "sonner";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center gap-4">
      <Toaster position="top-right" richColors />

      <button
        onClick={() => toast.success("Welcome to Codeza!")}
        className="bg-blue-600 text-white px-5 py-3 rounded-lg"
      >
        Success Toast
      </button>

      <button
        onClick={() => toast.error("Something went wrong!")}
        className="bg-red-600 text-white px-5 py-3 rounded-lg"
      >
        Error Toast
      </button>
    </div>
  );
}

export default App;
