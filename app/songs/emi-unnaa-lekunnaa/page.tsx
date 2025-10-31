import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Emi Unnaa Lekunnaa."
}

export default function SongPage() {
  const teluguTitle = "ఏమి ఉన్నా లేకున్నా"
  const englishTitle = "Emi Unnaa Lekunnaa."
  const teluguLyrics = `ఏమి ఉన్నా లేకున్నా
ఎవరు నాకు లేకున్నా (2)
యేసు నందే ఆనందింతును
యేసయ్యనే ఆరాధింతును (2)
ఆనందింతును ఆరాధింతును (2)
యేసునందే ఆనందింతును
యేసయ్యనే ఆరాధింతును (2)
మందలో గొర్రెలు లేకున్ననూ
శాలలో పశువులు లేకున్ననూ (2)
ఏమి నాకు లేకున్నా
కష్ట కాలమందైనా (2)
||యేసునందే||

ద్రాక్షా చెట్లు ఫలించుకున్ననూ
అంజూరపు చెట్లు పూయకున్ననూ (2)
ఏమి నాకు లేకున్నా
నష్ట సమయమందైనా (2)
||యేసునందే||


`
  const englishLyrics = `Emi Unnaa Lekunnaa
Evaru Naaku Lekunnaa (2)
Yesunande Aanandinthunu
Yesayyane Aaraadhinthunu (2)
Aanandinthunu Aaraadhinthunu (2)
Yesu Nande Aanandinthunu
Yesayyane Aaraadhinthunu (2)
Mandalo Gorrelu Lekunnanu
Shaalalo Pashuvulu Lekunnanu (2)
Emi Naaku Lekunnaa
Kashta Kaalamandainaa (2)
||Yesunande||

Draakshaa Chetlu Phalinchakunnanu
Anjoorapu Chetlu Pooyakunnanu (2)
Emi Naaku Lekunnaa
Nashta Samayamandainaa (2)
||Yesunande||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Emi Unnaa Lekunnaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Emi Unnaa Lekunnaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
