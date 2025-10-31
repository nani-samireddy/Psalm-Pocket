import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Kannuleththi Vechiyundunu."
}

export default function SongPage() {
  const teluguTitle = "నా కన్నులెత్తి వేచియుందును"
  const englishTitle = "Naa Kannuleththi Vechiyundunu."
  const teluguLyrics = `నా కన్నులెత్తి వేచియుందును
నా చేతులెత్తి ఆరాధింతును క్రీస్తుని
నా ప్రాణముతో సన్నుతింతును
కృతజ్ఞతతో ఆరాధింతును క్రీస్తుని
||నా కన్నులెత్తి||

మహిమా ఘనతా – యేసు నీ నామముకే
ఉత్సాహ ధ్వనులతో
స్తుతి నిత్యము చేసెదన్ (3)
||నా కన్నులెత్తి||


`
  const englishLyrics = `Naa Kannuleththi Vechiyundunu
Naa Chethileththi Aaraadhinthunu Kreesthuni
Naa Praanamutho Sannuthinthunu
Kruthagnathatho Aaraadhinthunu Kreesthuni
||Naa Kannuleththi||

Mahimaa Ghanathaa – Yesu Nee Naamamuke
Uthsaaha Dhvanulatho
Sthuthi Nithyamu Chesedan (3)
||Naa Kannuleththi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Kannuleththi Vechiyundunu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Kannuleththi Vechiyundunu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
