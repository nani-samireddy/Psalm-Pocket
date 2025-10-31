import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shruthi Chesi Ne Paadanaa."
}

export default function SongPage() {
  const teluguTitle = "శృతిచేసి నే పాడనా"
  const englishTitle = "Shruthi Chesi Ne Paadanaa."
  const teluguLyrics = `శృతిచేసి నే పాడనా స్తోత్ర గీతం
భజియించి నే పొగడనా స్వామీ (2)
శృతిచేసి నే పాడనా స్తోత్ర గీతం
హల్లేలూయా హల్లేలూయా
హల్లెలూయ హల్లెలూయ హల్లేలుయా (2)
||శృతిచేసి||

దానియేలును సింహపు బోనులో
కాపాడినది నీవెకదా (2)
జలప్రళయములో నోవాహును గాచిన
బలవంతుడవు నీవెకదా (2)
నీవెకదా (3)
||హల్లేలూయా||

సమరయ స్త్రీని కరుణతో బ్రోచిన
సత్య హితుడవు నీవెకదా (2)
పాపులకొరకై ప్రాణమునిచ్చిన
కరుణామయుడవు నీవెకదా (2)
నీవెకదా (3)
||హల్లేలూయా||


`
  const englishLyrics = `Shruthi Chesi Nee Paadanaa Sthothra Geetham
Bhajiyinchi Ne Pogadanaa Swaamee (2)
Shruthi Chesi Nee Paadanaa Sthothra Geetham
Hallelooyaa Hallelooyaa
Hallelooya Hallelooya Hallelooyaa (2)
||Shruthi||

Daaniyelunu Simhapu Bonulo
Kaapaadinadi Neeve Kadaa (2)
Jala Pralayamulo Novaahunu Gaachina
Balavanthudavu Neeve Kadaa (2)
Neeve Kadaa (3)
||Hallelooyaa||

Samaraya Sthreeni Karunatho Brochina
Sathya Hithudavu Neeve Kadaa (2)
Paapula Korakai Praanamunichchina
Karunaamayudavu Neeve Kadaa (2)
Neeve Kadaa (3)
||Hallelooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shruthi Chesi Ne Paadanaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shruthi Chesi Ne Paadanaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
