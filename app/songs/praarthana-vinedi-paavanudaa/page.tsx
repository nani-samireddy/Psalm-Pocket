import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Praarthana Vinedi Paavanudaa."
}

export default function SongPage() {
  const teluguTitle = "ప్రార్థన వినెడి పావనుడా"
  const englishTitle = "Praarthana Vinedi Paavanudaa."
  const teluguLyrics = `ప్రార్థన వినెడి పావనుడా
ప్రార్థన మాకు నేర్పుమయా
||ప్రార్థన||

శ్రేష్టమైన భావము గూర్చి
శిష్య బృందముకు నేర్పితివి
పరముడ నిన్ను ప్రనుతించెదము
పరలోక ప్రార్థన నేర్పుమయా
||ప్రార్థన||

పరమ దేవుడవని తెలిసి
కరము లెత్తి జంటగా మోడ్చి
శిరమునువంచి సరిగను వేడిన
సుంకరి ప్రార్థన నేర్పుమయా
||ప్రార్థన||

దినదినంబు చేసిన సేవ
దైవ చిత్తముకు సరిపోవ
దీనుడవయ్యి దిటముగా కొండను
చేసిన ప్రార్థన నేర్పుమయా
||ప్రార్థన||

శత్రుమూక నిను చుట్టుకొని
సిలువపైన నిను జంపగను
శాంతముతో నీ శత్రుల బ్రోవగ
సలిపిన ప్రార్థన నేర్పుమయా
||ప్రార్థన||


`
  const englishLyrics = `Praarthana Vinedi Paavanudaa
Praartana Maaku Nerpumayaa
||Praarthana||

Sreshtamaina Bhaavamu Goorchi
Shishya Brundamuku Nerpithivi
Paramuda Ninnu Pranuthinchedamu
Paraloka Praarthana Nerpumayaa
||Praarthana||

Parama Devudavani Thelisi
Karamu Leththi Jantaga Modchi
Shiramunuvanchi Sariganu vedina
Sunkari Praarthana Nerpumayaa
||Praarthana||

Dinadinambu Chesina Seva
Daiva Chiththamuku Saripova
Deenudavayyi Ditamuga Kondanu
Chesina Praarthana Nerpumayaa
||Praarthana||

Shathrumooka Ninu Chuttukoni
Siluvapaina Ninu Jampaganu
Shaanthamutho Nee Shathrula Brovaga
Salipina Praarthana Nerpumayaa
||Praarthana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Praarthana Vinedi Paavanudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Praarthana Vinedi Paavanudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
