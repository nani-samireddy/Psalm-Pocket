import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthi Gaaname Paadanaa."
}

export default function SongPage() {
  const teluguTitle = "స్తుతి గానమే పాడనా"
  const englishTitle = "Sthuthi Gaaname Paadanaa."
  const teluguLyrics = `స్తుతి గానమే పాడనా
జయగీతమే పాడనా (2)
నా ఆధారమైయున్న
యేసయ్యా నీకు – కృతజ్ఞుడనై
జీవితమంతయు సాక్షినై యుందును (2)
||స్తుతి||

నమ్మదగినవి నీ న్యాయ విధులు
మేలిమి బంగారు కంటే – ఎంతో కోరతగినవి (2)
నీ ధర్మాసనము – నా హృదయములో
స్థాపించబడియున్నది – పరిశుద్ధాత్మునిచే (2)
||స్తుతి||

శ్రేష్టమైనవి నీవిచ్చు వరములు
లౌకిక జ్ఞానము కంటే – ఎంతో ఉపయుక్తమైనవి (2)
నీ శ్రేష్టమైన – పరిచర్యలకై
కృపావరములతో నను – అలంకరించితివే (2)
||స్తుతి||

నూతనమైనది నీ జీవ మార్గము
విశాల మార్గము కంటే – ఎంతో ఆశించదగినది (2)
నీ సింహాసనము – నను చేర్చుటకై
నాతో నీవుంటివే – నా గురి నీవైతివే (2)
||స్తుతి||


`
  const englishLyrics = `Sthuthi Gaaname Paadanaa
Jayageethame Paadanaa (2)
Naa Aadhaaramaiyunna
Yesayyaa Neeku – Kruthagnudanai
Jeevithamanthayu Saakshinai Yundhunu (2)
||Sthuthi||

Nammadhaginavi Nee Nyaaya Vidhulu
Melimi Bangaaru Kante – Entho Korathaginavi (2)
Nee Dharmaasanamu – Naa Hrudayamulo
Sthaapinchabadiyunnadhi – Parishuddhaathmuniche (2)
||Sthuthi||

Shreshtamainavi Neevichchu Varamulu
Loukika Gnaanamu Kante – Entho Upayukthamainavi (2)
Nee Shreshtamaina – Paricharyalakai
Krupaavaramulatho Nanu – Alankarinchithive (2)
||Sthuthi||

Noothanamainadhi Nee Jeeva Maargamu
Vishaala Maargamu Kante – Entho Aashinchadhaginadhi (2)
Nee Simhaasanamu – Nanu Cherchutakai
Naatho Neevuntive – Naa Guri Neevaithive (2)
||Sthuthi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthi Gaaname Paadanaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthi Gaaname Paadanaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
