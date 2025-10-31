import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aanandamu Prabhu Naakosagenu."
}

export default function SongPage() {
  const teluguTitle = "ఆనందము ప్రభు నాకొసగెను"
  const englishTitle = "Aanandamu Prabhu Naakosagenu."
  const teluguLyrics = `ఆనందము ప్రభు నాకొసగెను
నా జీవితమే మారెను (2)
నా యుల్లమందు యేసు వచ్చెన్
నా జీవిత రాజాయెను (2)
||ఆనందము||

ప్రభుని రుచించి ఎరిగితిని
ఎంతో ఎంతో ప్రేమాముర్తి (2)
విశ్వమంతట నే గాంచలేదు
విలువైన ప్రభు ప్రేమను (2)
||ఆనందము||

అలల వలె నా సంతోషము
పైకి ఉప్పొంగి ఎగయుచుండె (2)
నన్ను పిలిచి మేలులెన్నో చేసే
నూతన జీవమొసగెన్ (2)
||ఆనందము||

శత్రువున్ ఎదిరించి పోరాడెదన్
విజయము పొంద బలమొందెదన్ (2)
ప్రభువుతో లోకమున్ జయించెదన్
ఆయనతో జీవించెదన్ (2)
||ఆనందము||


`
  const englishLyrics = `Aanandamu Prabhu Naakosagenu
Naa Jeevithame Maarenu (2)
Naa Yullamandu Yesu Vachchen
Naa Jeevitha Raajaayenu (2)
||Aanandamu||

Prabhuni Ruchinchi Erigithini
Entho Entho Premaamurthy (2)
Vishwamanthata Ne Gaanchaledu
Viluvaina Prabhu Premanu (2)
||Aanandamu||

Alala Vale Naa Santhoshamu
Paiki Uppongi Egayuchunde (2)
Nannu Pilichi Melulenno Chese
Noothana Jeevamosagen (2)
||Aanandamu||

Shathruvun Edirinchi Poraadedan
Vijayamu Ponda Balamondedan (2)
Prabhuvutho Lokamun Jayinchedan
Aayanatho Jeevinchedan (2)
||Aanandamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aanandamu Prabhu Naakosagenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aanandamu Prabhu Naakosagenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
