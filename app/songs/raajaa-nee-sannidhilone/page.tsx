import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raajaa Nee Sannidhilone."
}

export default function SongPage() {
  const teluguTitle = "రాజా నీ సన్నిధిలోనే"
  const englishTitle = "Raajaa Nee Sannidhilone."
  const teluguLyrics = `రాజా నీ సన్నిధి-లోనే
దొరికెనే ఆనందమానందమే
జీవా జలముతో పొంగే హృదయమే
పాడే స్తుతియు స్తోత్రమే
శ్రమల వేళా నీ ధ్యానమే
నా గానం ఆధారం ఆనందమే
నిలువని సిరుల కన్ననూ
క్షయమౌ ప్రేమ కన్ననూ
విలువౌ కృపను పొందగన్ – భాగ్యమే
నిలువని సిరుల కన్ననూ
క్షయమౌ ప్రేమ కన్ననూ
విలువౌ కృపను పొందితిన్ – స్తోత్రమే
||రాజా||

మరల రాని కాలమల్లె – తరలిపోయే నాదు దోషం
నిలువదాయె పాప శాపాల భారం (2)
నీలో నిలిచి ఫలియించు తీగనై
ఆత్మ ఫలము పొందితినే
||నిలువని||

తెలియరాని నీదు ప్రేమ – నాలో నింపే ఆత్మ ధైర్యం
జీవ జలమై తీర్చెనే ఆత్మ దాహం (2)
నీకై నిలిచి ఇలలోన జీవింప
ఆత్మ ఫలము పొందితినే
||నిలువని||


`
  const englishLyrics = `Raajaa Nee Sannidhi-lone
Dorikene Aanandamaanandame
Jeevaa Jalamutho Ponge Hrudayame
Paade Sthuthiyu Sthothrame
Shramala Velaa Nee Dhyaaname
Naa Gaanam Aadhaaram Aanandame
Niluvani Sirula Kannanu
Kshayamou Prema Kannanu
Viluvau Krupanu Pondagan – Bhaagyame
Niluvani Sirula Kannanu
Kshayamou Prema Kannanu
Viluvau Krupanu Pondithin – Sthothrame
||Raajaa||

MaralaRaani Kaalamalle – Tharalipoye Naadu Dosham
Niluvadaaye Paapa Shaapaala Bhaaram (2)
Neelo Nilachi Phaliyinchu Theeganai
Aathma Phalamu Pondithine
||Niluvani||

Theliyaraani Needu Prema – Naalo Nimpe Aathma Dhairyam
Jeeva Jalamai Theerchene Aathma Daaham (2)
Neekai Nilachi Ilalona Jeevimpa
Aathma Phalamu Pondithine
||Niluvani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raajaa Nee Sannidhilone."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raajaa Nee Sannidhilone."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
