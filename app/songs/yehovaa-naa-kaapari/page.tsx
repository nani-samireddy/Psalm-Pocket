import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaa Naa Kaapari."
}

export default function SongPage() {
  const teluguTitle = "యెహోవా నా కాపరి"
  const englishTitle = "Yehovaa Naa Kaapari."
  const teluguLyrics = `యెహోవా నా కాపరి నాకు లేమిలేదు
పచ్చికగలచోట్ల మచ్చికతో నడుపున్
|| యెహోవా ||


మరణపు చీకటిలో తిరుగుచుండినను
ప్రభు యేసు నన్ను కరుణతో ఆదరించున్
|| యెహోవా ||


పగవారి ఎదుట ప్రేమతో ఒక విందు
ప్రభు సిద్ధము చేయున్ పరవశమెందెదను
|| యెహోవా ||


నూనెతో నా తలను అభిషేకము చేయున్
నా హృదయము నిండి పొర్లుచున్నది
|| యెహోవా ||


చిరకాలము నేను ప్రభు మందిరములో
వసియించెద నిరతం సంతసమొందెదను
|| యెహోవా ||


`
  const englishLyrics = `Yehovaa Naa Kaapari Naaku Lemi Ledu
Pachchika Gala Chotla Machchikatho Nadupun
||Yehovaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaa Naa Kaapari."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaa Naa Kaapari."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
