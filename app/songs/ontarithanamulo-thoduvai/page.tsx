import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ontarithanamulo Thoduvai."
}

export default function SongPage() {
  const teluguTitle = "ఒంటరితనములో తోడువై"
  const englishTitle = "Ontarithanamulo Thoduvai."
  const teluguLyrics = `ఒంటరితనములో తోడువై
నాతో నడచిన నా స్నేహమై
ఎడారిలో మార్గమై
చీకటి బ్రతుకులో వెలుగువై
మరువగలనా నీ ప్రేమ నేను
విడువగలనా నీ తోడు నేను
లోకముతోనే ఆనందించిననూ
నీ ప్రేమతో నను మార్చినావు
నా యేసయ్యా.. నా రక్షకా
నను కాచిన వాడా నీవేనయ్యా (2)
ఓటమిలో నా విజయమై
కృంగిన వేళలో ఓదార్పువై
కొదువలో సమృద్ధివై
నా అడుగులో అడుగువై
||మరువగలనా||


`
  const englishLyrics = `Ontarithanamulo Thoduvai
Naatho Nadachina Naa Snehamai
Edaarilo Maargamai
Cheekati Brathukulo Veluguvai
Maruvagalanaa Nee Prema Nenu
Viduvagalanaa Nee Thodu Nenu
Lokamuthone Aanandinchinanu
Nee Prematho Nanu Maarchinaavu
Naa Yesayyaa.. Naa Rakshakaa
Nanu Kaachina Vaadaa Neevenayyaa (2)
Otamilo Naa Vijayamai
Krungina Velalo Odaarpuvai
Koduvalo Samruddhivai
Naa Adugulo Aduguvai
||Maruvagalanaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ontarithanamulo Thoduvai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ontarithanamulo Thoduvai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
