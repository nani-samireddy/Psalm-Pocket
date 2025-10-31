import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kanneeti Loyalalo."
}

export default function SongPage() {
  const teluguTitle = "కన్నీటి లోయలలో"
  const englishTitle = "Kanneeti Loyalalo."
  const teluguLyrics = `కన్నీటి లోయలలో – నేనెంతో కృంగిననూ
కన్నీరు చూచువాడు – కార్యము జరిగించును (2)
నీ మనసు కదలకుండా – నీ మనసు కృంగకుండా
నీతోనే ఎల్లప్పుడూ  – నేనుందున్ అంతం వరకు (2)
||కన్నీటి||

చీకటి బాటయైనా – భయంకర శోధన
కలువున్ ఆ వేళలో – సిలువ నీడ నీకై (2)
||నీ మనసు||

ఎర్ర సముద్ర తీరం – మొర్రలిడిన్ తన దాసులు
గుండెల్లో దాగి ఉన్న – గొప్ప బాధ తొలగెన్ (2)
||నీ మనసు||

ఎంత కాలం వేచి ఉండాలి – నాథా నీ రాకడకై
శ్రమలు తీరుటకు – ఎంతో కాలం లేదు (2)
||నీ మనసు||


`
  const englishLyrics = `Kanneeti Loyalalo – Nenentho Krunginanoo
Kanneeru Choochuvaadu – Kaaryamu Jariginchunu (2)
Nee Manasu Kadalakundaa – Nee Manasu Krungakundaa
Neethone Ellappuduu – Nenundun Antham Varaku (2)
||Kanneeti||

Cheekati Baatayainaa – Bhayankara Shodhana
Kaluvun Aa Velalo – Siluva Needa Neekai (2)
||Nee Manasu||

Erra Samudra Theeram – Morralidin Thana Daasulu
Gundello Daagi Unna – Goppa Baadha Tholagen (2)
||Nee Manasu||

Entha Kaalam Vechi Undaali – Naathaa Nee Raakadakai
Shramalu Theerutaku – Entho Kaalam Ledu (2)
||Nee Manasu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kanneeti Loyalalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kanneeti Loyalalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
