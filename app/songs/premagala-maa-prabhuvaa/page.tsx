import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Premagala Maa Prabhuvaa."
}

export default function SongPage() {
  const teluguTitle = "ప్రేమగల మా ప్రభువా"
  const englishTitle = "Premagala Maa Prabhuvaa."
  const teluguLyrics = `ప్రేమగల మా ప్రభువా
ప్రేమయై యున్నావయా (2)
||ప్రేమగల||

నీదు ప్రేమ నిత్యమైనది – కరుణతో నాకర్షించె (2)
నిక్కముగ రుజువాయెను – ప్రాణమిచ్చుట ద్వారనే (2)
||ప్రేమగల||

అందరిని రక్షించగోరి లోకమును ప్రేమించెను (2)
అద్భుత ప్రేమ యిదే పాపములను కప్పెను (2)
||ప్రేమగల||

బలమగు యీ ప్రేమ మనల క్రీస్తులో బంధించెను (2)
వల్లపడదు ఎవరికి క్రీస్తు ప్రేమను బాపును (2)
||ప్రేమగల||

తల్లియైన మరచుగాని నీవు యెన్నడు మరువవు (2)
తండ్రి ప్రేమ మారదు – మార్పుచెందని ప్రేమయే (2)
||ప్రేమగల||

మరణమంత బలముగలది నీదు ప్రేమ ప్రభువా (2)
వరదలార్పజాలవు విజయుడా నీ ప్రేమను (2)
||ప్రేమగల||


`
  const englishLyrics = `Premagala Maa Prabhuvaa
Premayai Yunnaavayaa (2)
||Premagala||

Needu Prema Nithyamainadi – Karunatho Naakarshinche (2)
Nikkamuga Rujuvaayenu – Praanamichchuta Dwaarane (2)
||Premagala||

Andarini Rakshinchagori Lokamunu Preminchenu (2)
Adbhutha Prema Yide Paapamulanu Kappenu (2)
||Premagala||

Balamagu Yee Prema Manala Kreesthulo Bandhinchenu (2)
Vallapadadu Evariki Kreesthu Premanu Baapunu (2)
||Premagala||

Thalliyaina Marachugaani Neevu Yennadu Maruvavu (2)
Thandri Prema Maaradu – Maarpuchendani Premaye (2)
||Premagala||

Maranamantha Balamugaladi Needu Prema Prabhuvaa (2)
Varadalaarpajaalavu Vijayudaa Nee Premanu (2)
||Premagala||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Premagala Maa Prabhuvaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Premagala Maa Prabhuvaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
