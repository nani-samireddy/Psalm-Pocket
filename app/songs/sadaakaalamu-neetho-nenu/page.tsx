import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sadaakaalamu Neetho Nenu."
}

export default function SongPage() {
  const teluguTitle = "సదాకాలము నీతో నేను"
  const englishTitle = "Sadaakaalamu Neetho Nenu."
  const teluguLyrics = `సదాకాలము నీతో నేను జీవించెదను యేసయ్య
యేసయ్యా యేసయ్యా యేసయ్యా యేసయ్యా (2)
||సదాకాలము||

పాపాల ఊభిలో పడియున్న నన్ను
నీ ప్రేమతో నన్ను లేపావయ్యా (2)
ఏ తోడులేని నాకు నా తోడుగా
నా అండగా నీవు నిలిచావయ్యా (2)
||యేసయ్యా||

నీ వాత్సల్యమును నాపై చూపించి
నీ సాక్షిగా నన్ను నిలిపావయ్యా (2)
ఆశ్చర్యకార్యములు ఎన్నో చేసి
నీ పాత్రగా నన్ను మలిచావయ్యా (2)
||యేసయ్యా||


`
  const englishLyrics = `Sadaakaalamu Neetho Nenu
Jeevinchedanu Yessayya
Yesayyaa Yesayyaa Yesayyaa Yesayyaa (2)
||Sadaakaalamu||

Paapaala Oobhilo Padiyunna Nannu
Nee Prematho Nannu Lepaavayyaa (2)
Ae Thoduleni Naaku Naa Thodugaa
Naa Andagaa Neevu Nilichaavayyaa (2)
||Yesayyaa||

Nee Vaathsalyamunu Naapai Choopinchi
Nee Saakshigaa Nannu Nilipaavayyaa (2)
Aascharyakaaryamulu Enno Chesi
Nee Paathragaa Nannu Malichaavayyaa (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sadaakaalamu Neetho Nenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sadaakaalamu Neetho Nenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
