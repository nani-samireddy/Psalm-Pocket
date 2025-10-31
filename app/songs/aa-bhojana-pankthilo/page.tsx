import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aa Bhojana Pankthilo."
}

export default function SongPage() {
  const teluguTitle = "ఆ భోజన పంక్తిలో"
  const englishTitle = "Aa Bhojana Pankthilo."
  const teluguLyrics = `ఆ భోజన పంక్తిలో సీమోను ఇంటిలో
అభిషేకం చేసింది అత్తరుతో యేసయ్యను (2)
కన్నీళ్లతో పాదాలు కడిగింది
తన కురులతో పాదాలు తుడిచింది (2)
సువాసన సువాసన ఇల్లంత సువాసనా
ఆరాధన దైవ ఆరాధన ఆత్మీయ ఆలాపన (2)
జుంటి తేనె ధారల కన్నా మధురమైనది వాక్యం
ఆ వాక్యమే నన్ను బ్రతికించెను (2)
హల్లెలూయా హల్లెలూయా హల్లెలూయా ఆరాధన
ఆరాధన దైవ ఆరాధన ఆత్మీయ ఆలాపన (2)
||ఆ భోజన||

సింహాల నోళ్లను మూసినది ఈ వాక్యం
దానియేలుకు ఆపై విడుదలిచ్చె ఈ వాక్యం (2)
హల్లెలూయా హల్లెలూయా హల్లెలూయా ఆరాధన
ఆరాధన దైవ ఆరాధన ఆత్మీయ ఆలాపన (2)
||ఆ భోజన||


`
  const englishLyrics = `Aa Bhojana Pankthilo Seemonu Intilo
Abhishekam Chesindi Attharutho Yesayyanu (2)
Kanneellatho Paadaalu Kadigindi
Thana Kurulatho Paadaalu Thudichindi (2)
Suvaasana Suvaasana Illantha Suvaasanaa
Aaraadhana Daiva Aaraadhana Aathmeeya Aalaapaana (2)
Junti Thene Dhaarala Kannaa Madhuramainadi Vaakyam
Aa Vaakyame Nannu Brathikinchenu (2)
Hallelooyaa Hallelooyaa Hallelooyaa Aaraadhana
Aaraadhana Daiva Aaraadhana Aathmeeya Aalaapaana (2)
||Aa Bhojana||

Simhaala Nollanu Moosinadi Ee Vaakyam
Daaniyeluku Aapai Vidudalichche Ee Vaakyam (2)
Hallelooyaa Hallelooyaa Hallelooyaa Aaraadhana
Aaraadhana Daiva Aaraadhana Aathmeeya Aalaapaana (2)
||Aa Bhojana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aa Bhojana Pankthilo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aa Bhojana Pankthilo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
