import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Gaadaandhakaarapu Loyalo."
}

export default function SongPage() {
  const teluguTitle = "గాడాంధకారపు లోయలో"
  const englishTitle = "Gaadaandhakaarapu Loyalo."
  const teluguLyrics = `గాడాంధకారపు లోయలో
నే సంచరించిన వేళలో
అపాయమేమియు రానీయక
ఉన్నావు తోడుగ నా త్రోవలో (2)
యేసయ్య నీవే మా కాపరివి
ఏమి లేమి లేక కాపాడితివి (2)
నా ఆశ్రయ దుర్గము నీవే
నా బలమైన శైలము నీవే
నా రక్షణ శృంగము నీవే
నా శిక్షను భరియించితివే
||గాడాంధకారపు||

పచ్చిక గల చోట్లలో నిలిపావు
శాంతి జలములందు నన్ను నడిపావు (2)
యేసయ్య నీవే నా కాపరివి
ఏమి లేమి లేక కాపాడితివి (2)
నా ఎత్తైన కోట నీవే
నే నడిచే ప్రతి చోట నీవే
నా రక్షణకర్తా నీవే
నా జీవన దాతా నీవే
||గాఢాంధకారపు||


నూనెతో నా తలను అంటావు
నా గిన్నెను పొర్లి పారజేసావు (2)
యేసయ్య నీవే నా కాపరివి
ఏమి లేమి లేక కాపాడితివి (2)
నా మొరను ఆలించావే
నీ వరములు నాకొసగావే
నా పరమ తండ్రివి నీవే
నీ కరమున నను దాచావే
||గాఢాంధకారపు||


చీకటి బ్రతుకును వెలిగించావు
మరణపు భయమును తొలగించావు (2)
యేసయ్య నీవే నా కాపరివి
ఏమి లేమి లేక కాపాడితివి (2)
నా త్రోవకు వెలుగు నీవే
నా నావకు చుక్కాని నీవే
నను కావగ ఏతెంచితివే
కొనిపోవగ రానున్నావే
||గాఢాంధకారపు||



`
  const englishLyrics = `Gaadaandhakaarapu Loyalo
Ne Sancharinchina Velalo
Apaayamemiyu Raaneeyaka
Unnaavu Thoduga Naa Throvalo (2)
Yesayya Neeve Maa Kaaparivi
Emi Lemi Leka Kaapaadithivi (2)
Naa Aashraya Durgamu Neeve
Naa Balamaina Shailamu Neeve
Naa Rakshana Shrungamu Neeve
Naa Shikshanu Bhariyinchithive
||Gaadaandhakaarapu||

Pachchika Gala Chotlalo Nilipaavu
Shaanthi Jalamulandu Nannu Nadipaavu (2)
Yesayya Neeve Naa Kaaparivi
Emi Lemi Leka Kaapaadithivi (2)
Naa Etthaina Kota Neeve
Ne Nadiche Prathi Chota Neeve
Naa Rakshanakarthaa Neeve
Naa Jeevana Daatha Neeve
||Gaadaandhakaarapu||

Noonetho Naa Thalanu Antaavu
Naa Ginnenu Porli Paarajesaavu (2)
Yesayya Neeve Naa Kaaparivi
Emi Lemi Leka Kaapaadithivi (2)
Naa Moranu Aalinchaave
Nee Varamulu Naakosagaave
Naa Parama Thandri Neeve
Nee Karamuna Nanu Daachaave
||Gaadaandhakaarapu||

Cheekati Brathukunu Veliginchaavu
Maranapu Bhayamunu Tholaginchaavu (2)
Yesayya Neeve Naa Kaaparivi
Emi Lemi Leka Kaapaadithivi (2)
Naa Throvaku Velugu Neeve
Naa Naavaku Chukkaani Neeve
Nanu Kaavaga Ethenchithive
Konipovaga Raanunnaave
||Gaadaandhakaarapu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Gaadaandhakaarapu Loyalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Gaadaandhakaarapu Loyalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
