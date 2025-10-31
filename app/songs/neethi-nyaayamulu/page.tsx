import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neethi Nyaayamulu."
}

export default function SongPage() {
  const teluguTitle = "నీతి న్యాయములు"
  const englishTitle = "Neethi Nyaayamulu."
  const teluguLyrics = `నీతి న్యాయములు జరిగించు నా యేసయ్యా
నిత్య జీవార్థమైనవి నీ శాసనములు (2)
వృద్ధి చేసితివి పరిశుద్ధ జనముగా
నీ ప్రియమైన స్వాస్థ్యమును
రద్దు చేసితివి ప్రతివాది తంత్రములను
నీ రాజ్య దండముతో
||నీతి||

ప్రతి వాగ్ధానము నా కొరకేనని
ప్రతి స్థలమందు – నా తోడై కాపాడుచున్నావు నీవు (2)
నిత్యమైన కృపతో నను బలపరచి
ఘనతను దీర్గాయువును దయచేయువాడవు (2)
||నీతి||

పరిమళ వాసనగ నేనుండుటకు
పరిశుద్ధ తైలముతో – నన్నభిషేకించి యున్నావు నీవు (2)
ప్రగతి పథములో నను నడిపించి
ప్రఖ్యాతిని మంచి పేరును కలిగించువాడవు (2)
||నీతి||

నిత్య సీయోనులో నీతో నిలుచుటకు
నిత్య నిబంధనను – నాతో స్థిరపరచుచున్నావు నీవు (2)
మహిమ కలిగిన పాత్రగ ఉండుటకు
ప్రజ్ఞ వివేకములతో నను నింపువాడవు (2)
||నీతి||


`
  const englishLyrics = `Neethi Nyaayamulu Jariginchu Naa Yesayyaa
Nithya Jeevardhamainavi Nee Shaasanamulu (2)
Vruddhi Chesithivi Parishuddha Janamugaa
Nee Priyamaina Swaasthyamunu
Raddu Chesithivi Prathivaadi Thanthramulanu
Nee Raajya Dandamutho
||Neethi||

Prathi vaagdhaanamu Naa Korakenani
Prathi Sthalamandu – Naa Thodai Kaapaaduchunnaavu Neevu (2)
Nithyamaina Krupatho Nanu Balaparachi
Ghanathanu Deerghaayuvunu Dayacheyuvaadavu (2)
||Neethi||

Parimala Vaasanaga Nenundutaku
Parishuddha Thailamutho – Nannabhishekinchi Yunnaavu Neevu (2)
Pragathi Pathamulo Nanu Nadipinchi
Prakhyaathini Manchi Perunu Kaliginchuvaadavu (2)
||Neethi||

Nithya Seeyonulo Neetho Niluchutaku
Nithya Nibandhananu – Naatho Sthiraparchuchunnaavu Neevu (2)
Mahima Kaligina Paathraga Undutaku
Pragna Vivekamulatho Nanu Nimpuvaadavu (2)
||Neethi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neethi Nyaayamulu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neethi Nyaayamulu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
