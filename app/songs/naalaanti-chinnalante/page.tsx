import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naalaanti Chinnalante."
}

export default function SongPage() {
  const teluguTitle = "నాలాంటి చిన్నలంటే"
  const englishTitle = "Naalaanti Chinnalante."
  const teluguLyrics = `నాలాంటి చిన్నలంటే యేసయ్యకిష్టం
మాలాంటి వారిదే పరలోక రాజ్యం (2)
మనసు మారి చిన్న పిల్లల వంటి వారలైతేనే
పరలోక రాజ్యమని యేసు చెప్పెను (2)
||నాలాంటి||

నాలాంటి చిన్నవారిని యేసయ్య ఎత్తుకొని
ముద్దాడి ముచ్చటించి దీవించెను (2)
||నాలాంటి||


`
  const englishLyrics = `Naalaanti Chinnalante Yesayyakishtam
Maalaanti Vaaride Paraloka Raajyam (2)
Manasu Maari Chinna Pillala Vanti Vaaralaithene
Paraloka Raajyamani Yesu Cheppenu (2)
||Naalaanti||

Naalaanti Chinnavaarini Yesayya Etthukoni
Muddhaadi Muchchatinchi Deevinchenu (2)
||Naalaanti||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naalaanti Chinnalante."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naalaanti Chinnalante."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
