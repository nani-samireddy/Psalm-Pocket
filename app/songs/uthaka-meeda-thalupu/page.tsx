import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Uthaka Meeda Thalupu."
}

export default function SongPage() {
  const teluguTitle = "ఉతక మీద తలుపు"
  const englishTitle = "Uthaka Meeda Thalupu."
  const teluguLyrics = `
ఉతక మీద తలుపు తిరుగు రీతిగా
తన పడక మీద సోమరి తిరిగాడును
గానుగ చుట్టెద్దు తిరుగు రీతిగా
సోమరి చుట్టూ లేమి తిరుగును
సోమరీ మేలుకో వేకువనే లేచి ప్రార్ధించుకో
వేకువనే లేచి పనులు చూచుకో
జ్ఞానముతో నీ బ్రతుకును మార్చుకో (2)
చిన్న జీవులు చీమలు చూడు
వాటికి న్యాయాధిపతి లేడుగా (2)
అయినను అవి క్రమము గానే నడచును
జ్ఞానము గల వానిగ పేరొందును (2)
||సోమరీ||

చిన్న కుందేళ్ళను చూడు
ఏ మాత్రం బలము లేని జీవులు (2)
పేరు సందులలో నివసించును
జ్ఞానము గల వానిగ పేరొందును (2)
||సోమరీ||

చిన్న జీవులు మిడతలు చూడు
వాటికి న్యాయాధిపతి లేడుగా (2)
పంక్తులుగా తీరి సాగి పోవును
జ్ఞానము గల వానిగ పేరొందును (2)
||సోమరీ||



`
  const englishLyrics = `
Uthaka Meeda Thalupu Thirugu Reethigaa
Thana Padaka Meeda Somari Thirigaadunu
Gaanuga Chutteddu Thirugu Reethigaa
Somari Chuttu Lemi Thirugunu
Somaree Meluko Vekuvane Lechi Praardhinchuko
Vekuvane Lechi Panulu Choochuko
Gnaanamutho Nee Brathukunu Maarchuko (2)
Chinna Jeevulu Cheemalu Choodu
Vaatiki Nyaayaadhipathi Ledugaa (2)
Ainanu Avi Kramamu Gaane Nadachunu
Gnaanamu Gala Vaaniga Perondunu (2)
||Somaree||

Chinna Kundellanu Choodu
Ae Maathram Balamu Leni Jeevulu (2)
Petu Sandulalo Nivasinchunu
Gnaanamu Gala Vaaniga Perondunu (2)
||Somaree||

Chinna Jeevulu Midathalu Choodu
Vaatiki Nyaaydhipathi Ledugaa (2)
Pankthulugaa Theeri Saagi Povunu
Gnaanamu Gala Vaaniga Perondunu (2)
||Somaree||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Uthaka Meeda Thalupu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Uthaka Meeda Thalupu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
