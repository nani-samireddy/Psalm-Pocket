import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Uthsaaha Gaanamu Chesedamu."
}

export default function SongPage() {
  const teluguTitle = "ఉత్సాహ గానము చేసెదము"
  const englishTitle = "Uthsaaha Gaanamu Chesedamu."
  const teluguLyrics = `ఉత్సాహ గానము చేసెదము
ఘనపరచెదము మన యేసయ్య నామమును (2)
హల్లెలూయ యెహోవ రాఫా
హల్లెలూయ యెహోవ షమ్మా
హల్లెలూయ యెహోవ ఈరే
హల్లెలూయ యెహోవ షాలోమ్ (2)
అమూల్యములైన వాగ్ధానములు
అత్యధికముగా ఉన్నవి (2)
వాటిని మనము నమ్మినయెడల
దేవుని మహిమను ఆనుభవించెదము (2)
||హల్లెలూయ||

వాగ్ధాన దేశము పితరులకిచ్చిన
నమ్మదగిన దేవుడాయన (2)
జయించిన వారమై అర్హత పొంది
నూతన యెరుషలేం ఆనుభవించెదము (2)
||హల్లెలూయ||



`
  const englishLyrics = `Uthsaaha Gaanamu Chesedamu
Ghanaparachedamu Mana Yesayya Naamamunu (2)
Hallelooya Yehova Raaphaa
Hallelooya Yehova Shammaa
Hallelooya Yehova Eere
Hallelooya Yehova Shaalom (2)
Amoolyamulaina Vaagdhaanamulu
Athyadhikamugaa Unnavi (2)
Vaatini Manamu Namminayedala
Devuni Mahimanu Anubhavinchedamu (2)
||Hallelooya||

Vaagdhaana Deshamu Pitharulakichchina
Nammadagina Devudaayana (2)
Jayinchina Vaaramai Arhatha Pondi
Noothana Yerushalem Anubhavinchedamu (2)
||Hallelooya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Uthsaaha Gaanamu Chesedamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Uthsaaha Gaanamu Chesedamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
