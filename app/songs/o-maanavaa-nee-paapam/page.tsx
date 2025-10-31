import SongActions from '@/components/SongActions'

export const metadata = {
  title: "O Maanavaa Nee Paapam."
}

export default function SongPage() {
  const teluguTitle = "ఓ మానవా నీ పాపం"
  const englishTitle = "O Maanavaa Nee Paapam."
  const teluguLyrics = `
ఓ మానవా.. నీ పాపం మానవా
యేసయ్య చెంత చేరి
నీ బ్రతుకు మార్చవా (2)
పాపములోనే బ్రతుకుచున్నచో చెడును నీ దేహము
పాపములోనే మరణించినచో తప్పదు నరకము (2)
||ఓ మానవా||

ఎంత కాలము పాపములోనే బ్రతుకుచుందువు
ఎంత కాలము శాపములోనే కొట్టబడుదువు
ఎంత కాలము వ్యసనపరుడవై తిరుగుచుందువు
ఎంత కాలము దుఃఖములోనే మునిగియుందువు
యేసుని నమ్మి పాపము నుండి విడుదల పొందుము
యేసయ్య తన రక్తంతో నీ పాపం కడుగును (2)
||ఓ మానవా||

ఎంత కాలము దేవుని విడిచి తిరుగుచుందువు
ఎంత కాలము దేవుడు లేక బ్రతుకుచుందువు
ఎంత కాలము దేవుని మాటను ఎదిరించెదవు
ఎంత కాలము దేవుని నీవు దుఃఖపరతువు
యెసయ్యే నీ పాపం కొరకు ప్రాణం పెట్టెను
యెసయ్యే నిను రక్షించి పరమున చేర్చును (2)
||ఓ మానవా||



`
  const englishLyrics = `
O Maanavaa.. Nee Paapam Maanavaa
Yesayya Chentha Cheri
Nee Brathuku Maarchavaa (2)
Paapamulone Brathukuchunnacho Chedunu Nee Dehamu
Paapamulone Maraninchinacho Thappadu Narakamu (2)
||O Maanavaa||

Entha Kaalamu Paapamulone Brathukuchunduvu
Entha Kaalamu Shaapamulone Kottabaduduvu
Entha Kaalamu Vyasanaparudavai Thiruguchunduvu
Entha Kaalamu Dukhamulone Munigiyunduvu
Yesuni Nammi Paapamu Nundi Vidudala Pondumu
Yesayya Thana Rakthamtho Nee Paapam Kadugunu (2)
||O Maanavaa||

Entha Kaalamu Devuni Vidichi Thiruguchunduvu
Entha Kaalamu Devudu Leka Brathukuchunduvu
Entha Kaalamu Devuni Maatanu Edirinchedavu
Entha Kaalamu Devuni Neevu Dukhaparathuvu
Yesayye Nee Paapam Koraku Praanam Pettenu
Yesayye Ninu Rakshinchi Paramuna Cherchunu (2)
||O Maanavaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"O Maanavaa Nee Paapam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"O Maanavaa Nee Paapam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
