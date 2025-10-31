import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Cheekati Loyalo."
}

export default function SongPage() {
  const teluguTitle = "చీకటి లోయలో"
  const englishTitle = "Cheekati Loyalo."
  const teluguLyrics = `చీకటి లోయలో నేను పడియుండగా
నీవే దిగి వచ్చి నను కనుగొంటివి
మరణపు గడియలో నేను చేరియుండగా
నీ రక్తమిచ్చి నను బ్రతికించితివి
నీవే.. దేవా నేవే.. నీవే నీవే
నా ప్రాణ దాతవు నీవే ప్రభు
చేర్చు.. దేవా చేర్చు.. నన్ను చేర్చు
ఎత్తైన కొండ పైకి నను చేర్చు ప్రభు
అరణ్యములలో నేను పయనించినను
ఏ అపాయమునకిక భయపడను
నీవే నా మార్గమని నిను వెంబడించెదను
నా చేయి పట్టి నను నడిపించుము
నీకే.. దేవా నీకే.. నీకే నీకే
నా సమస్తము నీకే అర్పింతును
చేర్చు.. దేవా చేర్చు.. నన్ను చేర్చు
నా తండ్రి ఇంటికి నను చేర్చు ప్రభు
ఆకలి దప్పులు లేని.. శ్రమలు అలసటలు లేని
శోధన ఆవేదన లేని.. భయము దుఃఖము లేని
మరణం కన్నీరు లేని.. చీకటి ప్రవేశం లేని
నా తండ్రి ఇంటికి నను చేర్చు ప్రభు
సకల సమృద్ధి ఉండు.. దూతల స్తుతిగానాలుండు
భక్తుల సమూహముండు.. మహిమ ప్రవాహముండు
నిత్యం ఆరాధన ఉండు.. నిరతం ఆనందముండు
నా తండ్రి ఇంటికి నను చేర్చు ప్రభు

`
  const englishLyrics = `Cheekati Loyalo Nenu Padiyundagaa
Neeve Digi Vachchi Nanu Kanugontivi
Maranapu Gadiyalo Nenu Cheriyundagaa
Nee Rakthamichchi Nanu Brathikinchithivi
Neeve.. Devaa Neve.. Neeve Neeve
Naa Praana Daathavu Neeve Prabhu
Cherchu.. Devaa Cherchu.. Nannu Cherchu
Eththaina Konda Paiki Nanu Cherchu Prabhu
Aranyamulalo Nenu Payaninchinanu
Ae Apaayamunakika Bhayapadanu
Neeve Naa Maargamani Ninu Vembadinchedanu
Naa Cheyi Patti Nanu Nadipinchumu
Neeke.. Deva Neeke.. Neeke Neeke
Naa Samasthamu Neeke Arpinthunu
Cherchu.. Devaa Cherchu.. Nannu Cherchu
Naa Thandri Intiki Nanu Cherchu Prabhu
Aakali Dappulu Leni.. Shramalu Alasatalu Leni
Shodhana Aavedana Leni.. Bhayamu Dukhamu Leni
Maranam Kanneeru Leni.. Cheekati Pravesham Leni
Naa Thandri Intiki Nanu Cherchu Prabhu
Sakala Samrudhdhi Undu.. Doothala Sthuthigaanaalundu
Bhakthula Samoohamundu.. Mahima Pravaahamundu
Nithyam Aaraadhana Undu.. Niratham Aanandamundu
Naa Thandri Intiki Nanu Cherchu Prabhu

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Cheekati Loyalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Cheekati Loyalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
