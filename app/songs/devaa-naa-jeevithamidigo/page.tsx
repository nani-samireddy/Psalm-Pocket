import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Naa Jeevithamidigo."
}

export default function SongPage() {
  const teluguTitle = "దేవా నా జీవితమిదిగో"
  const englishTitle = "Devaa Naa Jeevithamidigo."
  const teluguLyrics = `పాత నిబంధనలో ఇశ్రాయేలును దేవుడు కోరెను దశమ భాగం
క్రొత్త నిబంధనలో క్రైస్తవులందరు చేయవలసినది సజీవ యాగం – ఇది శరీర యాగం
దేవా నా జీవితమిదిగో నీ సొంతం
ప్రతి క్షణం నీ పనికై అర్పితం (2)
నా వరకైతే బ్రతుకుట నీ కోసం
చావైతే ఎంత గొప్ప లాభం (2)
నా శరీరము నీ కొరకై ప్రతిష్ఠితం
సజీవయాగముగా నీకు సమర్పితం (2)
||దేవా||

నా కరములు నా పదములు నీ పనిలో
అరిగి నలిగి పోవాలి ఇలలో
సర్వేంద్రియములు అలుపెరుగక నీ సేవలో
అలసి సొలసి పోవాలి నాలో (2)
||నా శరీరము||

నా కాలము అనుకూలము నీ చిత్తముకై
ధనము ఘనము సమస్తము నీ పనికి
నా మరణము నీ చరణముల చెంతకై
నిన్ను మహిమపరిచి నేలకొరుగుటకై (2)
||నా శరీరము||


`
  const englishLyrics = `Paatha Nibandhanalo Ishraayelunu Devudu Korenu Dashama Bhaagam
Krottha Nibandhanalo Kraisthavulandaru Cheyavalasinadi Sajeeva Yaagam Idi Shareera Yaagam
Devaa Naa Jeevithamidigo Nee Sontham
Prathi Kshanam Nee Panikai Arpitham (2)
Naa Varakaithe Brathukuta Nee Kosam
Chaavaithe Entha Goppa Laabham (2)
Naa Shareeramu Nee Korakai Prathishtitham
Sajeevayaagamugaa Neeku Samarpitham (2)
||Devaa||

Naa Karamulu Naa Padamulu Nee Panilo
Arigi Naligi Povaali Ilalo
Sarvendriyamulu Aluperugaka Nee Sevalo
Alasi Solasi Povaali Naalo (2)
||Naa Shareeramu||

Naa Kaalamu Anukoolamu Nee Chitthamukai
Dhanamu Ghanamu Samasthamu Nee Panikai
Naa Maranamu Nee Charanamula Chenthakai
Ninnu Mahimaparichi Nelakorugutakai (2)
||Naa Shareeramu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Naa Jeevithamidigo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Naa Jeevithamidigo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
