import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaa Needu Melulanu."
}

export default function SongPage() {
  const teluguTitle = "యెహోవా నీదు మేలులను"
  const englishTitle = "Yehovaa Needu Melulanu."
  const teluguLyrics = `
యెహోవా నీదు మేలులను – ఎలా వర్ణింపగలను
కీర్తింతును నీదు ప్రేమను – దేవా అది ఎంతో మధురం
దైవం నీవయ్యా పాపిని నేనయ్యా
నీదు రక్తముతో నన్ను కడుగు
జీవం నీవయ్యా జీవితం నీదయ్యా
నీదు సాక్షిగా నన్ను నిలుపు
కారణ భూతుడా పరిశుద్ధుడా
నీదు ఆత్మతో నన్ను నింపు
మరనాత యేసు నాథా
నీదు రాజ్యములో నన్ను చేర్చు
ఘనుడా సిల్వ ధరుడా
అమూల్యం నీదు రుధిరం (2) ఓ…
నిన్ను ఆరాధించే బ్రతుకు ధాన్యం
నీతో మాట్లాడుటయే నాకు భాగ్యం
ఓ మహోన్నతుడా నీకే స్తోత్రం
సర్వోన్నతుడా నీకే సర్వం
||యెహోవా||

ప్రియుడా ప్రాణ ప్రియుడా
వరమే నీదు స్నేహం (2)
నా రక్షణకై పరమును వీడే
నా విమోచనకై క్రయ ధనమాయె
ఓ మృత్యుంజయుడా నీకే స్తోత్రం
పరమాత్ముడా నీకే సర్వం
||యెహోవా||



`
  const englishLyrics = `
Yehovaa Needu Melulanu
Elaa Varnimpagalanu
Keerthinthunu Needu Premanu
Devaa Adi Entho Madhuram
Daivam Neevayyaa Paapini Nenayyaa
Needu Rakthamutho Nannu Kadugu
Jeevam Neevayyaa Jeevitham Needayyaa
Needu Saakshigaa Nannu Nilupu
Kaarana Bhoothudaa Parishuddhudaa
Needu Aathmatho Nannu Nimpu
Maranaatha Yesu Naatha
Needu Raajyamulo Nannu Cherchu
Ghanudaa Silva Dharudaa
Amoolyam Needu Rudhiram (2) O…
Ninnu Aaraadhinche Brathuku Dhanyam
Neetho Maatlaadutayae Naaku Bhaagyam
O Mahonnathudaa Neeke Sthothram
Sarvonnathudaa Neeke Sarvam
||Yehovaa||

Priyudaa Praana Priyudaa
Varame Needu Sneham (2)
Naa Rakshanakai Paramunu Veede
Naa Vimochanakai Kraya Dhanamaaye
O Mruthyunjayudaa Neeke Sthothram
Paramaathmudaa Neeke Sarvam
||Yehovaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaa Needu Melulanu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaa Needu Melulanu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
