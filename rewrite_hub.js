const fs = require('fs');

let content = fs.readFileSync('src/pages/ChairRoom.tsx', 'utf8');

const startStr = 'function ChairHub({ setActive }: { setActive: (id: string) => void }) {';
const endStr = 'function ChairRoomContent({ active, setActive }: { active: string; setActive: (id: string) => void }) {';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex === -1 || endIndex === -1) {
  console.log('Could not find boundaries');
  process.exit(1);
}

const newHub = `function ChairHub({ setActive }: { setActive: (id: string) => void }) {
  const categories = ['Core', 'Tracking', 'Setup', 'Tools']
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Functional Header / Quick Actions */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Chair Dashboard
          </h1>
          <p className="text-slate-600 font-medium" style={{ fontFamily: 'Inter Tight, sans-serif' }}>
            Select a module to manage your committee session.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setActive('session')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-sm"
            style={{ fontFamily: 'Inter Tight, sans-serif' }}
          >
            <Play className="w-4 h-4 fill-current" />
            Resume Session
          </button>
          <button 
            onClick={() => setActive('rollcall')}
            className="px-5 py-2.5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
            style={{ fontFamily: 'Inter Tight, sans-serif' }}
          >
            <ListOrdered className="w-4 h-4" />
            Roll Call
          </button>
          <button 
            onClick={() => setActive('speakers')}
            className="px-5 py-2.5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
            style={{ fontFamily: 'Inter Tight, sans-serif' }}
          >
            <Mic className="w-4 h-4" />
            Speakers List
          </button>
        </div>
      </motion.div>

      {/* Grid of Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {categories.map((cat, catIdx) => {
          const catSections = sections.filter(s => s.category === cat)
          if (catSections.length === 0) return null
          
          return (
            <motion.div 
              key={cat} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + catIdx * 0.05 }}
              className="flex flex-col gap-4"
            >
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {cat}
                <div className="h-px bg-slate-200/80 flex-1"></div>
              </h2>
              <div className="flex flex-col gap-3">
                {catSections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActive(s.id)}
                    className="group text-left p-4 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-0.5" style={{ fontFamily: 'Outfit, sans-serif' }}>{s.label}</h3>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed" style={{ fontFamily: 'Inter Tight, sans-serif' }}>{s.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

`;

const newContent = content.substring(0, startIndex) + newHub + content.substring(endIndex);
fs.writeFileSync('src/pages/ChairRoom.tsx', newContent);
