import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ide Naa Korika."
}

export default function SongPage() {
  const teluguTitle = "ఇదే నా కోరిక"
  const englishTitle = "Ide Naa Korika."
  const teluguLyrics = `ఇదే నా కోరిక
నవ జీవన రాగమాలిక (2)
||ఇదే నా కోరిక||

యేసు లాగ ఉండాలని
యేసుతోనే నడవాలని (2)
నిలవాలని గెలవాలని
యేసునందే ఆనందించాలని (2)
||ఇదే నా కోరిక||

ఈ లోకంలో పరలోకము
నాలోనే నివసించాలని (2)
ఇంటా బయట యేసునాథునికే
కంటిపాపనై వెలిగిపోవాలని (2)
||ఇదే నా కోరిక||

యాత్రను ముగించిన వేళ
ఆరోహనమై పోవాలని (2)
క్రీస్తు యేసుతో సింహాసనము
పైకెగసి కూర్చోవాలని (2)
||ఇదే నా కోరిక||


`
  const englishLyrics = `Ide Naa Korika
Nava Jeevana Raagamaalika (2)
||Ide Naa Korika||

Yesu Laaga Undaalani
Yesuthone Nadavaalani (2)
Nilavaalani Gelavaalani
Yesunande Aanandinchaalani (2)
||Ide Naa Korika||

Ee Lokamlo Paralokamu
Naalone Nivasinchaalani (2)
Intaa Bayata Yesunaathunike
Kantipaapanai Veligipovaalani (2)
||Ide Naa Korika||

Yaathranu Muginchina Vela
Aarohanamai Povaalani (2)
Kreesthu Yesutho Simhaasanamu
Paikegasi Koorchovaalani (2)
||Ide Naa Korika||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ide Naa Korika."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ide Naa Korika."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
