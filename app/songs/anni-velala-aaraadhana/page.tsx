import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Anni Velala Aaraadhana."
}

export default function SongPage() {
  const teluguTitle = "అన్ని వేళల ఆరాధన"
  const englishTitle = "Anni Velala Aaraadhana."
  const teluguLyrics = `
అన్ని వేళల ఆరాధన
కన్న తండ్రి నీకే మహిమ (2)
అన్ని వేళల ఆరాధన
కన్న తండ్రి నీకే మహిమ (2)
||అన్ని వేళల||

పరమందు సెరాపులు ఎగురుచున్నారు
పరిశుద్ధులు పరిశుద్ధుడని పొగడుచున్నారు (2)
||అన్ని వేళల||

నింగి నేల నిన్ను గూర్చి పాడుచున్నది
సమస్తము మనసారా మ్రొక్కుచున్నది (2)
||అన్ని వేళల||

ఘనమైన సంఘ వధువు కొనియాడుచున్నది
ఘనత ప్రభావము యేసునకే చెల్లించుచున్నది (2)
||అన్ని వేళల||



`
  const englishLyrics = `
Anni Velala Aaraadhana
Kanna Thandri Neeke Mahima (2)
Anni Velala Aaraadhana
Kanna Thandri Neeke Mahima (2)
||Anni Velala||

Paramandu Seraapulu Eguruchunnaaru
Parishuddhulu Parishuddhudani Pogaduchunnaaru (2)
||Anni Velala||

Ningi Nela Ninnu Goorchi Paaduchunnadi
Samasthamu Manasaaraa Mrokkuchunnadi (2)
||Anni Velala||

Ghanamaina Sangha Vadhuvu Koniyaaduchunnadi
Ghanatha Prabhaavamu Yesunake Chellinchuchunnadi (2)
||Anni Velala||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Anni Velala Aaraadhana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Anni Velala Aaraadhana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
