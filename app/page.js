import 'bootstrap/dist/css/bootstrap.min.css';

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="bg-primary text-white text-center py-4">
        <h1>Header</h1>
      </header>

      {/* Main Content Area */}
      <main className="container-fluid ">
        <div className="row" style={{ height: "588px" }}>
          {/* Sidebar / Aside */}
          <aside className="col-md-3 bg-light border-black border-end h-100">
            <h2>Sidebar</h2>
          </aside>

          {/* Main Section */}
          <section className="col-md-9 h-100 bg-white">
            <h2>Section</h2>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4">
        <h1>Footer</h1>
      </footer>
    </>
  );
}
