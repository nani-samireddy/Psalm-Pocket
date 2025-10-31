import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naapai Neeku Unna Premanu Batte"
}

export default function SongPage() {
  const teluguTitle = "నాపై నీకుఉన్న ప్రేమను బట్టే"
  const englishTitle = "Naapai Neeku Unna Premanu Batte"
  const teluguLyrics = `నాపై నీకుఉన్న ప్రేమను బట్టే... 'అడుగుచున్నాయ్య'

నాపై నీకుఉన్న ప్రేమను బట్టే... 'ప్రార్థింస్తూన్నాయ్య'

నాపై నీకుఉన్న ప్రేమను బట్టే... 'ఈ ధైర్యమాయ్యా'

అది నా క్రియల వలన కానే కాదయ్య....'. అది నీ ప్రేమేన్నయ్య నీ ప్రేమేన్నయ్య

1. కోల్పోయానయ్యా, నీ రక్షణ ఆనందం నా క్రియల వల్లనే అది... నా క్రియల వల్లనే'

మరలా ఇవ్వయ్యా ఆ... ఆనందము, అది నీ ప్రేమను బట్టే, నీ ప్రేమను బట్టేనాయ్య

2. నా సహాయాముకే పంపిన పరిశుద్ధాత్ముడు నా క్రియలు చూచి ఎంతగానో నలిగాడయ్యా'

మరలా ఇవ్వయ్యా ఆ... సహాయము, అది నీ ప్రేమను బట్టే, నీ ప్రేమను బట్టేనాయ్య

3. ఘణపరచవలసిన నేనేమో నీ అవమానమునకు కారణమయ్యాను'

మరలా ఇవ్వయ్యా ఓ చిన్న అవకాశం... అది నీ ప్రేమను బట్టే, నీ ప్రేమను బట్టేనాయ్య`
  const englishLyrics = `Naapai Neeku Unna Premanu Batte... 'Aduguchunnayya'

Naapai Neeku Unna Premanu Batte... 'Prarthisthunnayya'

Naapai Neeku Unna Premanu Batte... 'Ee Dhairyamaayya'

Adi Naa Kriyala Valana Kane Kaadaya....'. Adi Nee Premaennaya Nee Premaennaya

1. Kolpoyaanayya, Nee Rakshana Aanandam Naa Kriyala Vallane Adi... Naa Kriyala Vallane'

Marala Ivvayya Aa... Aanandamu, Adi Nee Premanu Batte, Nee Premanu Battenayya

2. Naa Sahaayamuke Pampina Parishuddhaathmu Nee Kriyalu Choochi Enthagano Naligadayya'

Marala Ivvayya Aa... Sahaayamu, Adi Nee Premanu Batte, Nee Premanu Battenayya

3. Ghanaparachavalasina Neno Nee Avamaanamunaku Kaaranamayyaanu'

Marala Ivvayya O Chinna Avakaasham... Adi Nee Premanu Batte, Nee Premanu Battenayya`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naapai Neeku Unna Premanu Batte"} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naapai Neeku Unna Premanu Batte"}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
