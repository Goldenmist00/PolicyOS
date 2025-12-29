export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center font-bold">
                P
              </div>
              <span className="font-bold">PolicyOS</span>
            </div>
            <p className="text-sm text-gray-400">Universal insurance data standard platform</p>
          </div>

          {[
            { title: "Product", links: ["Features", "Pricing", "API"] },
            { title: "Company", links: ["Blog", "Careers", "About"] },
            { title: "Legal", links: ["Privacy", "Terms", "Contact"] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="text-sm text-gray-400 hover:text-white transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">© 2025 PolicyOS. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {["Twitter", "LinkedIn", "GitHub"].map((social, i) => (
              <a key={i} href="#" className="text-sm text-gray-400 hover:text-white transition">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
