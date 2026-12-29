export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Find your room in Cluj without the stress
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Match with verified shared apartments and rooms. Built for students and young professionals facing the real housing shortage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#list" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
            List a room
          </a>
          <a href="#browse" className="border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-100">
            Find a room
          </a>
        </div>
      </section>

      <section id="browse" className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Available spots (example)</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <h3 className="font-medium">Room in 3-bed apartment - Mănăștur</h3>
            <p className="text-slate-600">€280/month • Near UTCN • Quiet flatmates</p>
          </div>
          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <h3 className="font-medium">Spot in shared flat - Gheorgheni</h3>
            <p className="text-slate-600">€320/month • Close to UBB • Modern</p>
          </div>
        </div>
      </section>

      <section id="list" className="max-w-4xl mx-auto px-6 py-12 bg-white rounded-xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">List your room</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Neighborhood" className="w-full border p-3 rounded" />
          <input type="number" placeholder="Price €/month" className="w-full border p-3 rounded" />
          <textarea placeholder="Short description" className="w-full border p-3 rounded" rows={3}></textarea>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg">Submit (demo)</button>
        </form>
        <p className="text-sm text-slate-500 mt-4">This is an MVP starter. Connect forms to email or database next.</p>
      </section>
    </main>
  );
}