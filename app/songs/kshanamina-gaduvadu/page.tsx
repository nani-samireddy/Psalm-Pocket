import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kshanamina Gaduvadu."
}

export default function SongPage() {
  const teluguTitle = "క్షణమైన గడవదు"
  const englishTitle = "Kshanamina Gaduvadu."
  const teluguLyrics = `
క్షణమైన గడవదు తండ్రి
నీ కృప లేకుండా – (2)
ఏ ప్రాణం నిలువదు ప్రభువా
నీ దయ లేకుండా – (2)
నీవే నా ప్రాణం – నీవే నా ధ్యానం
నీవే నా సర్వం – యేసు (2)
||క్షణమైన||

ఇంత కాలం లోకంలో బ్రతికా
జీవితం అంతా వ్యర్థం చేసా
తెలుసుకున్నాను నీవు లేని జీవితం వ్యర్థమని
అనుభవించాను నీ సన్నిధిలో ఆనందమని (2)
||నీవే||

పనిలో ఉన్నా ఎందరిలో ఉన్నా
ఎక్కడ ఉన్నా నేనేమై యున్నా
నీవు నా చెంత ఉంటేనే నాకు చాలయ్యా
నీ రెక్కలే నాకు ఆశ్రయం నా యేసయ్యా (2)
||నీవే||

జ్ఞానమున్నా పదవులెన్నున్నా
ధనము ఉన్నా సర్వం నాకున్నా
నీవు నాతో లేకుంటే అంతా శూన్యమేగా
పరలోక స్వాస్థ్యం ఎల్లప్పుడు శ్రేష్ఠమేగా (2)
||నీవే||



`
  const englishLyrics = `
Kshanamaina Gaduvadu Thandri
Nee Krupa Lekundaa – (2)
Ae Praanam Niluvadu Prabhuvaa
Nee Daya Lekundaa – (2)
Neeve Naa Praanam – Neeve Naa Dhyaanam
Neeve Naa Sarvam – Yesu (2)
||Kshanamaina||

Intha Kaalam lokamlo Brathikaa
Jeevitham Anthaa Vyardham Chesaa
Thelusukunnaanu Neevu Leni Jeevitham Vyardhamani
Anubhavinchaanu Nee Sannidhilo Aanandamani (2)
||Neeve||

Panilo Unnaa Endarilo Unnaa
Ekkada Unnaa Nenemai Yunnaa
Neevu Naa Chentha Untene Naaku Chaalayyaa
Nee Rekkale Naaku Aashrayam Naa Yesayyaa (2)
||Neeve||

Gnaanamunnaa Padavullennunnaa
Dhanamu Unnaa Sarvam Naakunnaa
Neevu Naatho Lekunte Anthaa Shoonyamegaa
Paraloka Swaasthyam Ellappudu Sreshtamegaa (2)
||Neeve||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kshanamina Gaduvadu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kshanamina Gaduvadu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
