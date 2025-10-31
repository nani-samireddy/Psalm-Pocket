import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Prabhu Yesuni Poojinchedam."
}

export default function SongPage() {
  const teluguTitle = "ప్రభు యేసుని పూజించెదం"
  const englishTitle = "Prabhu Yesuni Poojinchedam."
  const teluguLyrics = `ప్రభు యేసుని పూజించెదం
అనుదినము ఘనపరచెదం (2)
కీర్తనలు పాడి చప్పట్లు కొట్టి (2)
సంతోషముగా ఉండెదం (4)
హల్లెలూయా హల్లెలూయా హల్లెలూయా హల్లెలూయా (2)
||ప్రభు||

జీవమైన యేసు మనకు ఉన్నాడు
జీవజల రుచులు మనకు చూపాడు (2)
మన పాపం తీసాడు – మనశాంతి నిచ్చాడు (2)
||హల్లెలూయా||

ఆరిపోయిన దివిటీలు వెలగాలి
అందరూ ఆత్మతో నిండాలి (2)
ఏ జామో ఘడియో – రారాజు రానుండె (2)
||హల్లెలూయా||


`
  const englishLyrics = `Prabhu Yesuni Poojinchedam
Anudinamu Ghanaparachedam (2)
Keerthanalu Paadi Chappatlu Kotti (2)
Santhoshamugaa Undedam (4)
Hallelooyaa Hallelooyaa Hallelooyaa Hallelooyaa (2)
||Prabhu||

Jeevamaina Yesu Manaku Unnaadu
Jeevajala Ruchulu Manaku Choopaadu (2)
Mana Paapam Theesaadu – Manashaanthi Nichchaadu (2)
||Hallelooyaa||

Aaripoyina Diviteelu Velagaali
Andaru Aathmatho Nindaali (2)
Ae Jaamo Ae Ghadiyo – Raaraaju Raanunde (2)
||Hallelooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Prabhu Yesuni Poojinchedam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Prabhu Yesuni Poojinchedam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
