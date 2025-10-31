import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaaye Naa Balamu."
}

export default function SongPage() {
  const teluguTitle = "యెహెూవాయే నా బలము"
  const englishTitle = "Yehovaaye Naa Balamu."
  const teluguLyrics = `యెహెూవాయే నా బలము
యెహెూవాయే నా శైలము (2)
యెహెూవాయే నా కోటయు
యెహెూవాయే నా కేడెము
యెహెూవాయే నా శృంగము
యెహెూవాయే నా దుర్గము (2)
||యెహెూవాయే||

నా దీపము ఆరనీయక నన్ను వెలిగించెను
నా అడుగులు తడబడకుండా నన్ను నడిపించెను (2)
నా చేతులు యుద్ధము చేయ నాకు నేర్పించెను
నా పక్షమున తానేయుండి నన్ను గెలిపించెను (2)
||యెహెూవాయే||

నాకు బలము అనుగ్రహించి నన్ను దృఢపరిచెను
నా శత్రువులకంటె నన్ను బహుగా తానే హెచ్చించెను (2)
నా జనులకు నాకు లోపరచి నన్ను ఘనపరచెను
నా ముందుగా తానే నడచి నన్ను బలపరచెను (2)
||యెహెూవాయే||


`
  const englishLyrics = `Yehovaaye Naa Balamu
Yehovaaye Naa Shailamu (2)
Yehovaaye Naa Kotayu
Yehovaaye Naa Kedemu
Yehovaaye Naa Shrungamu
Yehovaaye Naa Durgamu (2)
||Yehovaaye||

Naa Deepamu Aaraneeyaka Nannu Veliginchenu
Naa Adugulu Thadabakundaa Nannu Nadipinchenu (2)
Naa Chethulu Yuddhamu Cheya Naaku Nerpinchenu
Naa Pakshamuna Thaaneyundi Nannu Gelipinchenu (2)
||Yehovaaye||

Naaku Balamu Anugrahinchi Nannu Dhrudaparichenu
Naa Shathruvula Kante Nanu Bahugaa Thaane Hechchinchenu (2)
Naa Janulaku Naaku Loparachi Nannu Ghanaparachenu
Naa Mundugaa Thaane Nadachi Nannu Balaparachenu (2)
||Yehovaaye||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaaye Naa Balamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaaye Naa Balamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
