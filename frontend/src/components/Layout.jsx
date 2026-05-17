import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 px-4 sm:px-6 bg-brand-bg">
        <div className="mx-auto max-w-7xl py-6 sm:py-8">
          {children}
        </div>
      </main>
    </>
  );
}
