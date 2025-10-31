import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ee Dinam."
}

export default function SongPage() {
  const teluguTitle = "ఈ దినం"
  const englishTitle = "Ee Dinam."
  const teluguLyrics = `ఈ దినం క్రీస్తు జన్మ దినం
శుభకరం లోక కళ్యాణం
పరమును విడచి ఇలకు చేరిన
మహిమ అవతారం (2)
ఆడుము పాడుము ప్రభుని నామము
నూతన గీతముతో
రక్షణ పొందుము ఈ సమయము
నూతన హృదయముతో (2)
||ఈ దినం||

దేవ దూతలు పలికిన ప్రవచనం
జ్ఞానులకొసగిన దివ్య మార్గం (2)
ధన్యత కలిగిన దావీదు పురము
కన్య మరియకు ప్రసవ తరుణం
||ఆడుము||

పాప దుఃఖములన్నియు పారద్రోలును
కృపయు క్షేమము కలుగజేయును (2)
రక్షణ నొసగెడి పరమ సుతునికి
ఇమ్మానుయేలని నామకరణము
||ఈ దినం||


`
  const englishLyrics = `Ee Dinam Kreesthu Janma Dinam
Shubhakaram Loka Kalyaanam
Paramunu Vidachi Ilaku Cherina
Mahima Avathaaram (2)
Aadumu Paadumu Prabhuni Naamamu
Noothana Geethamutho
Rakshana Pondumu Ee Samayamu
Noothana Hrudayamutho (2)
||Ee Dinam||

Deva Doothalu Palikina Pravachanam
Gnaanulakosagina Divya Maargam (2)
Dhanyatha Kaligina Daaveedu Puramu
Kanya Mariyaku Prasava Tharunam
||Aadumu||

Paapa Dukhamulanniyu Paaradrolunu
Krupayu Kshemamu Kalugajeyunu (2)
Rakshana Nosagedi Parama Suthuniki
Immaanuyelani Naama Karanamu
||Ee Dinam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ee Dinam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ee Dinam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
