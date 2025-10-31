import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Vedhanalo Naa Baadhalo."
}

export default function SongPage() {
  const teluguTitle = "నా వేదనలో నా బాధలో"
  const englishTitle = "Naa Vedhanalo Naa Baadhalo."
  const teluguLyrics = `నా వేదనలో నా బాధలో
నే కృంగిన వేళలో – నా తోడైయున్నావు (2)
నన్ను నడిపించు నా యేసయ్యా
నాకు తోడైయుండు నా ప్రభువా (2)
నీ కృప లేనిదే బ్రతుకలేనయ్యా
||నా వేదనలో||

నా అన్న వారే నను మరిచారయ్యా
అయినవారే నన్ను అపహసించినారయ్య
నా కన్న వారిని నే కోల్పోయినా
నా స్వంత జనులే నన్ను నిందించినా
కన్నీటిని తుడిచి కౌగిలించినావు
కృప చూపి నన్ను రక్షించినావు (2)
నన్ను నడిపించు నా యేసయ్యా
నాకు తోడైయుండు నా ప్రభువా (2)
నీ కృప లేనిదే బ్రతుకలేనయ్యా
||నా వేదనలో||

ఇహలోక శ్రమలన్ని ఎన్నదగినవి కావని
ప్రభునందు నా ప్రయాస వ్యర్ధమే కాదని (2)
నా మట్టుకైతే బ్రతుకుట క్రీస్తేనని
చావైతే నాకది ఎంతో మేలని (2)
నా కన్నులెత్తి నీ వైపుకే
నిరీక్షణతో చూచుచున్నాను (2)
నీయందే నే బ్రతుకుచున్నాను
||నా వేదనలో||


`
  const englishLyrics = `Naa Vedhanalo Naa Baadhalo
Ne Krungina Velalo – Naa Thodaiyunnaavu (2)
Nannu Nadipinchu Naa Yesayyaa
Naaku Thodaiyundu Naa Prabhuvaa (2)
Nee Krupa Lenide Brathukalenayyaa
||Naa Vedhanalo||

Naa Anna Vaare Nanu Marichaarayyaa
Ayina Vaare Nannu Apahasinchinaarayya
Naa Kanna Vaarini Ne Kolpoyinaa
Naa Swantha Janule Nannu Nindinchinaa
Kanneetini Thudici Kougilinchinaavu
Krupa Choopi Nannu Rakshinchinaavu (2)
Nannu Nadipinchu Naa Yesayyaa
Naaku Thodaiyundu Naa Prabhuvaa (2)
Nee Krupa Lenide Brathukalenayyaa
||Naa Vedhanalo||

Ihaloka Shramalanni Ennadaginavi Kaavani
Prabhunandu Naa Prayaasa Vyardhame Kaadani (2)
Naa Mattukaithe Brathukuta Kreesthenani
Chaavaithe Naakadi Entho Melani (2)
Naa Kannuletthi Nee Vaipuke
Nireekshanatho Choochuchunnaanu (2)
Neeyande Ne Brathukuchunnaanu
||Naa Vedhanalo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Vedhanalo Naa Baadhalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Vedhanalo Naa Baadhalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
