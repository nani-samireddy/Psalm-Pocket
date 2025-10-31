import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aakashaana Thaara Okati."
}

export default function SongPage() {
  const teluguTitle = "ఆకశాన తార ఒకటి"
  const englishTitle = "Aakashaana Thaara Okati."
  const teluguLyrics = `ఆకశాన తార ఒకటి వెలసింది
ఉదయించెను రక్షకుడని తెలిపింది (2)
ఇదే క్రిస్మస్ – హ్యాపీ హ్యాపీ క్రిస్మస్
మెర్రి మెర్రి క్రిస్మస్ – హ్యాపీ క్రిస్మస్
||ఆకాశాన||

యూద దేశపు బెత్లెహేములో
కన్య మరియ గర్బమున జన్మించె
తూర్పు దేశపు గొప్ప జ్ఞానులు
యూదుల రాజు ఎక్కడని వెతికారు
తూరుపు దిక్కున చుక్కను కనుగొని
ఆనందభరితులై యేసుని చేరిరి
కానుకలిచ్చిరి పూజించిరి
||ఇదే||

రాత్రివేళలో మంద కాసెడి
కాపరులకు ప్రభువు దూత ప్రకటించే
లోక ప్రజలకు మిగుల సంతసం
కలిగించెడి వర్తమానమందించే
క్రీస్తే శిశువుగా యేసుని పేరట
ముక్తిని గూర్చెడి రక్షకుడాయెగా
సంతోషగానముతో స్తుతియింతుము
||ఇదే||


`
  const englishLyrics = `Aakashaana Thaara Okati Velasindi
Udayinchenu Rakshakudani Thelipindi (2)
Ide Christmas – Happy Happy Christmas
Merry Merry Christmas – Happy Christmas
||Aakashaana||

Yooda Deshapu Bethlehemulo
Kanya Mariya Garbhamuna Janminche
Thoorpu Deshapu Goppa Gnaanulu
Yoodula Raaju Ekkadani Vethikaaru
Thoorupu Dikkuna Chukkanu Kanugoni
Aanandbharithulai Yesuni Cheriri
Kaanukalichchiri Poojinchiri
||Ide||

Raathri Velalo Manda Kaasedi
Kaaparulaku Prabhuvu Dootha Prakatinche
Loka Prajalaku Migula Santhasam
Kaliginchedi Varthamaanamandinche
Kreesthe Shishuvugaa Yesuni Perata
Mukthini Goorchedi Rakshakudaayegaa
Santhosha Gaanamutho Sthuthiyinthumu
||Ide||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aakashaana Thaara Okati."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aakashaana Thaara Okati."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
