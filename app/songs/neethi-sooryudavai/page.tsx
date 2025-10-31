import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neethi Sooryudavai."
}

export default function SongPage() {
  const teluguTitle = "నీతి సూర్యుడవై"
  const englishTitle = "Neethi Sooryudavai."
  const teluguLyrics = `నీతి సూర్యుడవై వెలుగుతున్న యేసయ్య
నీ ఏర్పాటులోన నీ దేహము మేమయ్య (2)
నీదు రక్షణతో మమ్ము కాచినందుకు
నీదు సంఘముగా మమ్ము నిలిపినందుకు (2)
నీకే వందనం – నీకే వందనం
నీకే వందనం – యేసు రాజ వందనం (2)
||నీతి||

త్వరలో రానై ఉన్నావయ్యా మా ప్రభువా
నీదు విందులోన చేరాలని మా దేవా (2)
సిద్ధపాటుకై కృపలను చూపుమని
నిన్నే వేడితిమి నీవే మా బలమని (2)
||నీకే||

నీ నామము రుచిని ఎరిగిన వారము మేము
నిరతము నీ మంచి మన్నాతో బ్రతికెదము (2)
నీ ఆశ్రయములో కురిసెను దీవెనలు
నీలో నిలిచెదము చాటగా నీ తేజము (2)
||నీకే||


`
  const englishLyrics = `Neetho Sooryudavai Veluguthunna Yesayya
Nee Erpaatulona Nee Dehamu Memayya (2)
Needu Rakshanatho Mammu Kaachinanduku
Needu Sanghamugaa Mammu Nilipinanduku (2)
Neeke Vandanam – Neeke Vandanam
Neeke Vandanam – Yesu Raaja Vandanam (2)
||Neethi||

Thvaralo Raani Unnaavayyaa Maa Prabhuvaa
Needu Vindulona Cheraalani Maa Devaa (2)
Siddapaatukai Krupalanu Choopumani
Ninne Vedithimi Neeve Maa Balamani (2)
||Neeke||

Nee Naamamu Ruchini Erigina Vaaranamu Memu
Nirathamu Nee Manchi Mannaatho Brathikedamu (2)
Nee Aashrayamulo Kurisenu Deevenalu
Neelo Nilichedamu Chaatagaa Nee Thejamu (2)
||Neeke||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neethi Sooryudavai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neethi Sooryudavai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
