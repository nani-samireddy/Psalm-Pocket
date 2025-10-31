import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Naa Praana Naathaa."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నా ప్రాణ నాథా"
  const englishTitle = "Yesayyaa Naa Praana Naathaa."
  const teluguLyrics = `యేసయ్యా నా ప్రాణ నాథా
రుజువాయే – నీ ప్రేమ – నా యెడల – కల్వరిలో – (2)
హల్లెలూయా హల్లెలూయా (2)
హల్లెలూయా నా యేసయ్యా (2)
||యేసయ్యా||

నన్ను తలంచి ఏతెంచినవే – ఈ ధరకు
నా ఘోర స్థితి చూచి వెనుదీయలేదే – నీ ప్రేమ
నీ ఔన్నత్యం మహిమా ప్రభావం వీడితివి
కడు దీనుడవై నా పాప భారం మోసితివి
రిక్తుడవై వేలాడితివే
రక్తమే నాకై కార్చితివి
||హల్లెలూయా||

పునరుత్తానుండా మృతి చెందలేదే – నీ ప్రేమ
యుగముల అంతము వరకు నాకై వేచినది – నీ ప్రేమ
ప్రత్యక్షపరచితివి ఈ పాపికి నీ ప్రేమ కల్వరిలో
శాశ్వత ప్రేమతో ప్రేమించుచున్నావని తెలిపితివి
అందదు నా మందికి అద్భుత ప్రేమ – (2)
||హల్లెలూయా||

నీ అనాది ప్రేమ పునాదులపై నన్ను – నిర్మించితివే
నీ స్వకీయ సంపాద్యముగా నన్ను – చేసితివే
నను చెక్కుకున్నావు ప్రేమతో నీ అరచేతులందు
ఎంతని వర్ణింతు నీ ప్రేమ నా యేసు దేవా
చాలదు నా జీవిత కాలమంతా – (2)
||హల్లెలూయా||


`
  const englishLyrics = `Yesayyaa Naa Praana Naathaa
Rujuvaaye – Nee Prema – Naa Yedala – Kalvarilo – (2)
Hallelooyaa Hallelooyaa (2)
Hallelooyaa Naa Yesayyaa (2)
||Yesayyaa||

Nannu Thalanchi Ethenchinaave – Ee Dharaku
Naa Ghora Sthithi Choochi Venudeeyalede – Nee Prema
Nee Ounnathyam Mahimaa Prabhaavam Veedithivi
Kadu Deenudavai Naa Paapa Bhaaram Mosithivi
Rikthudavai Velaadithive
Rakthame Naakai Kaarchithive
||Hallelooyaa||

Punaruthaanundaa Mruthi Chendalede – Nee Prema
Yugamula Anthamu Varaku Naakai Vechinadi – Nee Prema
Prathyakshaparachithivi Ee Paapiki Nee Prema Kalvarilo
Shaashwatha Prematho Preminchuchunnaavani Thelipithivi
Andadu Naa Madiki Adbhutha Prema – (2)
||Hallelooyaa||

Nee Anaadi Prema Punaadulapai Nannu – Nirminchithive
Nee Swakeeya Sampaadyamuga Nannu – Chesithive
Nanu Chekkukunnaavu Prematho Nee Arachethulandu
Enthani Varninthu Nee Prema Naa Yesu Devaa
Chaaladu Naa Jeevitha Kaalamanthaa – (2)
||Hallelooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Naa Praana Naathaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Naa Praana Naathaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
