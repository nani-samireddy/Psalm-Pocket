import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Idigo Devaa Ee Hrudayam."
}

export default function SongPage() {
  const teluguTitle = "ఇదిగో దేవా ఈ హృదయం"
  const englishTitle = "Idigo Devaa Ee Hrudayam."
  const teluguLyrics = `ఇదిగో దేవా ఈ హృదయం
ఇదిగో దేవా ఈ మనసు
ఇదిగో దేవా ఈ దేహం
ఈ నీ అగ్నితో కాల్చుమా
పరిశుద్ధ అగ్నితో కాల్చుమా (2)
పనికిరాని తీగలున్నవి
ఫలమివ్వ అడ్డుచున్నవి (2)
ఫలియించే ఆశ నాకుంది
||ఈ నీ||

ఓ నా తోటమాలి
ఇంకో ఏడాది గడువు కావాలి (2)
ఫలియించే ఆశ నాకుంది
||ఈ నీ||


`
  const englishLyrics = `Idigo Devaa Ee Hrudayam
Idigo Devaa Ee Manasu
Idigo Devaa Ee Dheham
Ee Nee Agnitho Kaalchumaa
Parishuddha Agnitho Kaalchumaa (2)
Panikiraani Theegalunnavi
Phalamivva Adduchunnavi (2)
Phaliyinche Aasha Naakundi
||Ee Nee||

O Naa Thotamaali
Inko Aedaadhi Gaduvu Kaavaali (2)
Phaliyinche Aasha Naakundi
||Ee Nee||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Idigo Devaa Ee Hrudayam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Idigo Devaa Ee Hrudayam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
