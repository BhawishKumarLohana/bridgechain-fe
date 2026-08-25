import Navbar from "../Navbar";

export default function DemoShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="demo-shell">
      <Navbar solid />
      {children}
    </div>
  );
}
