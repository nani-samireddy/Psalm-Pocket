import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neetho Naa Jeevitham."
}

export default function SongPage() {
  const teluguTitle = "నీతో నా జీవితం"
  const englishTitle = "Neetho Naa Jeevitham."
  const teluguLyrics = `నీతో నా జీవితం సంతోషమే
నీతో నా అనుబంధం మాధుర్యమే (2)
నా యేసయ్యా కృప చూపుచున్నావు – వాత్సల్యపూర్ణుడవై
నా యేసయ్యా నడిపించుచున్నావు – స్ఫూర్తిప్రదాతవై
ఆరాధ్యుడా యేసయ్యా…
నీతో నా అనుబంధం మాధుర్యమే
భీకర ధ్వనిగలా మార్గమునందు
నను స్నేహించిన నా ప్రియుడవు నీవు (2)
కలనైన మరువను నీవు నడిపిన మార్గం
క్షణమైన విడువను నీతో సహవాసం (2)
||ఆరాధ్యుడా||

సంతోషమందైనా శ్రమలయందైనను
నా స్తుతి కీర్తనకు ఆధారము నీవే (2)
నిత్యమైన మహిమలో నను నిలుపుటకు
శుద్ధ సువర్ణముగా నను మార్చుచున్నావు (2)
||ఆరాధ్యుడా||

ఆకాశమందుండి ఆశీర్వదించితివి
అభాగ్యుడనైన నేను కనికరింపబడితిని (2)
నీలో నిలుచుటకు బహుగా ఫలించుటకు
నూతన కృపలతో నను నింపుచున్నావు (2)
||నీతో నా||


`
  const englishLyrics = `Neetho Naa Jeevitham Santhoshame
Neetho Naa Anubandham Maadhuryame (2)
Naa Yesayyaa Krupa Choopuchunnaavu – Vaathsalyapoornudavai
Naa Yesayyaa Nadipinchuchunnaavu – Spoorthipradhaathavai
Aaraadhyudaa Yesayyaa…
Neetho Naa Anubandham Maadhuryame
Bheekara Dhwanigala Maargamunandu
Nanu Snehinchina Naa Priyudavu Neevu (2)
Kalanaina Maruvanu Neevu Nadipina Maargam
Kshanamaina Viduvanu Neetho Sahavaasam (2)
||Aaraadhyudaa||

Santhoshamandainaa Shramalayandainanu
Naa Sthuthi Keerthanaku Aadhaaramu Neeve (2)
Nithyamaina Mahimalo Nanu Niluputaku
Shuddha Suvarnamugaa Nanu Maarchuchunnaavu (2)
||Aaraadhyudaa||

Aakaashamandundi Aasheervadinchithivi
Abhaagyudanaina Nenu Kanikarimpabadithini (2)
Neelo Niluchutaku Bahugaa Phalinchutaku
Noothana Krupalatho Nanu Nimpuchunnaavu (2)
||Neetho Naa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neetho Naa Jeevitham."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neetho Naa Jeevitham."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
