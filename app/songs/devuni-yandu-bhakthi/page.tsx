import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devuni Yandu Bhakthi."
}

export default function SongPage() {
  const teluguTitle = "దేవుని యందు భక్తి"
  const englishTitle = "Devuni Yandu Bhakthi."
  const teluguLyrics = `
దేవుని యందు భక్తి గల స్త్రీ కొనియాడబడును
ఆమె చేసిన పనులే ఆమెకు – ఘనత నొసంగును
||దేవుని||

ప్రార్ధన చేసి వీర వనితగా
ఫలమును పొంది ఘనత పొందెను
హన్నా వలె నీవు
ప్రార్ధన చేసెదవా ఉపవసించెదవా
||దేవుని||

ప్రభు పాదములు ఆశ్రయించి
ఉత్తమమైనది కోరుకున్నది
మరియ వలె నీవు
ప్రభు సన్నిధిని కోరెదవా
||దేవుని||

వినయ విధేయతలే సుగుణములై
తన జనమును రక్షించిన వనిత
ఎస్తేరును బోలి
దీక్షను పూణెదవా ఉపవసించెదవా
||దేవుని||



`
  const englishLyrics = `
Devuni Yandu Bhakthi Gala Sthree Koniyaadabadunu
Aame Chesina Panule Aameku – Ghanatha Nosangunu
||Devuni||

Praardhana Chesi Veera Vanithagaa
Phalamunu Pondi Ghanatha Pondenu
Hannaa Vale Neevu
Praardhana Chesedavaa Upavasinchedavaa
||Devuni||

Prabhu Paadamulu Aashrayinchi
Utthamamainadi Korukunnadi
Mariya Vale Neevu
Prabhu Sannidhini Koredavaa
||Devuni||

Vinaya Vidheyathale Sugunamulai
Thana Janamunu Rakshinchina Vanitha
Estherunu Boli
Deekshanu Poonedavaa Upavasinchedavaa
||Devuni||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devuni Yandu Bhakthi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devuni Yandu Bhakthi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
