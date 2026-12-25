import { ChatFab } from "./Chat";
import { ToastHost } from "./parts";

// Wrapper for every student page: scopes the design (.dz), adds the page entrance and the help button.
export default function Page({ children, help = true }) {
  return (
    <div className="dz">
      <div className="content view">{children}</div>
      {help && <ChatFab />}
      <ToastHost />
    </div>
  );
}
