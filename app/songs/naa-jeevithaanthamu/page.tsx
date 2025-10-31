import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Jeevithaanthamu."
}

export default function SongPage() {
  const teluguTitle = "నా జీవితాంతము"
  const englishTitle = "Naa Jeevithaanthamu."
  const teluguLyrics = `నా జీవితాంతము
నీ సేవ చేతునంటిని
నే బ్రతుకు కాలము
నీతోనే నడుతునంటిని
నా మనవి వింటివి
నన్నాదుకొంటివి (2)
||నా జీవితాంతము||

నీ ప్రేమ చూపించి
నన్ను నీవు పిలిచితివి
నీ శక్తి పంపించి
బలపరచి నిలిపితివి (2)
నా ప్రాణప్రియుడా నా యేసయ్యా (2)
||నా జీవితాంతము||

రోగముతో పలుమార్లు
పడియుండ లేపితివి
ఘోరమై పోకుండా
స్థిరపరచి కాచితివి (2)
నా ప్రాణప్రియుడా నా యేసయ్యా (2)
||నా జీవితాంతము||

దూషించు దుష్టులకు
సిగ్గును కలిగించితివి
వేలాది ఆత్మలకు
మేలుగ నన్నుంచితివి (2)
నా ప్రాణప్రియుడా నా యేసయ్యా (2)
||నా జీవితాంతము||

సంఘములు కట్టుటకు
సామర్ధ్యమిచ్చితివి
ఉపదేశమిచ్చుటకు
దేశములు తిప్పితివి (2)
నా ప్రాణప్రియుడా నా యేసయ్యా (2)
||నా జీవితాంతము||


`
  const englishLyrics = `Naa Jeevithaanthamu
Nee Seva Chethunantini
Ne Brathuku Kaalamu
Neethone Naduthunantini
Naa Manavi Vintivi
Nannaadhukontivi (2)
||Naa Jeevithaanthamu||

Nee Prema Choopinchi
Nannu Neevu Pilichithivi
Nee Shakthi Pampinchi
Balaparachi Nilipithivi (2)
Naa Praanapriyudaa Naa Yesayyaa (2)
||Naa Jeevithaanthamu||

Rogamutho Palumaarlu
Padiyunda Lepithivi
Ghoramai Pokundaa
Sthiraparachi Kaachithivi (2)
Naa Praanapriyudaa Naa Yesayyaa (2)
||Naa Jeevithaanthamu||

Dooshinchu Dushtulaku
Siggunu Kaliginchithivi
Velaadi Aathmalaku
Meluga Nannunchithivi (2)
Naa Praanapriyudaa Naa Yesayyaa (2)
||Naa Jeevithaanthamu||

Sanghamulu Kattutaku
Saamardhyamichchithivi
Upadeshamichchutaku
Deshamulu Thippithivi (2)
Naa Praanapriyudaa Naa Yesayyaa (2)
||Naa Jeevithaanthamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Jeevithaanthamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Jeevithaanthamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
