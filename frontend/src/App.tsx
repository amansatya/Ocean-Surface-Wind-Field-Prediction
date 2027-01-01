import './App.css'

function App() {
  return (
      <div className="min-h-screen bg-slate-950 text-white">
        {/* Header */}
        <header className="border-b border-slate-800 bg-slate-950">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                India Wind Field
              </h1>
              <p className="text-xs text-slate-400">
                Ocean Surface Wind Prediction System
              </p>
            </div>

            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
            Development
          </span>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 py-12">
          {/* Hero */}
          <section className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Geospatial Wind Intelligence
            </p>

            <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
              Understanding and predicting ocean-surface wind fields across
              India.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              Explore satellite-derived wind observations and develop
              machine-learning-based predictions across the Arabian Sea,
              Bay of Bengal and surrounding Indian Ocean.
            </p>
          </section>

          {/* Project overview cards */}
          <section className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm text-slate-400">Study Area</p>
              <h3 className="mt-3 text-2xl font-semibold">India Region</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Arabian Sea, Bay of Bengal and Indian Ocean.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm text-slate-400">Primary Variables</p>
              <h3 className="mt-3 text-2xl font-semibold">U / V</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Eastward and northward wind-vector components.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm text-slate-400">Data Source</p>
              <h3 className="mt-3 text-2xl font-semibold">SCAT-3</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Oceansat-3 satellite product, subject to data-access
                verification.
              </p>
            </div>
          </section>

          {/* Map placeholder */}
          <section className="mt-10 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            <div className="border-b border-slate-800 px-6 py-4">
              <h3 className="font-semibold">Regional Wind Field Explorer</h3>
              <p className="mt-1 text-sm text-slate-400">
                Interactive map workspace
              </p>
            </div>

            <div className="flex min-h-80 flex-col items-center justify-center bg-linear-to-br from-slate-900 via-slate-900 to-cyan-950/30 px-6 text-center">
              <div className="mb-4 rounded-full border border-cyan-500/30 bg-cyan-500/10 p-5">
                <span className="text-3xl">🌊</span>
              </div>

              <h4 className="text-xl font-semibold">
                Wind Map Coming Soon
              </h4>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-400">
                MapLibre integration, satellite observation layers,
                wind-speed gradients and directional flow visualization
                will be introduced in later development phases.
              </p>
            </div>
          </section>

          {/* Development status */}
          <section className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="font-semibold">Development Progress</h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              The application is currently being developed. Real satellite
              observations and trained forecasting models have not yet
              been integrated.
            </p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-1/6 rounded-full bg-cyan-500" />
            </div>

            <p className="mt-2 text-xs text-slate-500">
              Initial application foundation
            </p>
          </section>
        </main>

        <footer className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-500">
          India Regional Wind Field Prediction System · Development Build
        </footer>
      </div>
  );
}

export default App;
