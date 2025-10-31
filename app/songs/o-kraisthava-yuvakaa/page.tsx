import SongActions from '@/components/SongActions'

export const metadata = {
  title: "O Kraisthava Yuvakaa."
}

export default function SongPage() {
  const teluguTitle = "ఓ క్రైస్తవ యువకా"
  const englishTitle = "O Kraisthava Yuvakaa."
  const teluguLyrics = `ఓ క్రైస్తవ యువకా – నిజమంతయు గనుమా (2)
నీ బ్రతుకంతా మారుటే మేలు
కోరుము జీవమునే
||ఓ క్రైస్తవ||

పాపపు చీకటి బ్రతుకేలా
శాపము భారము నీకేలా (2)
పావన యేసుని పాదము చేరిన
జీవము నీదగురా
||ఓ క్రైస్తవ||

మారిన జీవిత తీరులలో
మానక నీప్రభు సేవకురా (2)
మహిమ కిరీటము మనకొసగును
ఘనమే నీదగురా
||ఓ క్రైస్తవ||

భయపడి వెనుకకు పరుగిడక
బలమగు వైరిని గెలిచెదవా (2)
బలుడగు ప్రభుని వాక్యము నమ్మిన
గెలుపే నీదగురా
||ఓ క్రైస్తవ||


`
  const englishLyrics = `O Kraisthava Yuvakaa – Nijamanthayu Ganumaa (2)
Nee Brathukanthaa Maarute Melu
Korumu Jeevamune
||O Kraisthava||

Paapapu Cheekati Brathukela
Shaapamu Bhaaramu Neekela (2)
Paavana Prabhuni Paadamu Cherina
Jeevamu Needaguraa
||O Kraisthava||

Maarina Jeevitha Theerulalo
Maanaka Nee Prabhu Sevaku Raa (2)
Mahima Kireetamu Manakosagunu
Ghaname Needaguraa
||O Kraisthava||

Bhayapadi Venukaku Parugidaka
Balamagu Vairini Gelichedavaa (2)
Baludagu Prabhuni Vaakyamu Nammina
Gelupe Needaguraa
||O Kraisthavaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"O Kraisthava Yuvakaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"O Kraisthava Yuvakaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
