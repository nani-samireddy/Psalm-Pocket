import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kanneerelammaa."
}

export default function SongPage() {
  const teluguTitle = "కన్నీరేలమ్మా"
  const englishTitle = "Kanneerelammaa."
  const teluguLyrics = `కన్నీరేలమ్మా… కరుణించు యేసు నిన్ను విడువబోడమ్మా
కలవరపడకమ్మా… కరుణించు యేసు నిన్ను విడువబోడమ్మా
కరుణ చూపి కలత మాన్పె (2)
యేసే తోడమ్మా
||కన్నీరేలమ్మా||

నీకేమీ లేదని ఏమీ తేలేదని
అన్నారా నిన్ను అవమాన పరిచారా
తల రాత ఇంతేనని తర్వాత ఏమౌనోనని
రేపటిని గూర్చి చింతించుచున్నావా
చింతించకన్న యేసు మాటలు మరిచావా
మారాను మధురంగా మార్చెను చూసావా (2)
||కన్నీరేలమ్మా||

నీకెవరూ లేరని ఏం చేయలేవని
అన్నారా నిన్ను నిరాశపరచారా
పొరుగంటివాడనని ఎప్పటికీ ఇంతేనని
నా బ్రతుకు మారదని అనుకుంటూ ఉన్నావా
నేనున్నానన్న యేసు మాటలు మరిచావా
కన్నీరు నాట్యంగా మార్చును చూస్తావా (2)
||కన్నీరేలమ్మా||


`
  const englishLyrics = `Kanneerelammaa… Karuninchu Yesu Ninnu Viduvabodammaa
Kalavarapadakammaa… Karuninchu Yesu Ninnu Viduvabodammaa
Karuna Choopi Kalatha Maanpe (2)
Yese Thodammaa
||Kanneerelammaa||

Neekemi Ledani Emi Theledani
Annaaraa Ninnu Avamaana Parichaaraa
Thala Raatha Inthenani Tharvaatha Emanuonani
Repatini Goorchi Chinthinchuchunnaavaa
Chinthinchakanna Yesu Maatalu Marichaavaa
Maaraanu Madhuramgaa Maarchenu Choosaavaa (2)
||Kanneerelammaa||

Neekevaru Lerani Em Cheyalevani
Annaaraa Ninnu Niraashaparachaaraa
Porugantivaadanani Eppatiki Inthenani
Naa Brathuku Maaradani Anukuntoo Unnaavaa
Nenunnaananna Yesu Maatalu Marichaavaa
Kanneeru Naatyamga Maarchunu Choosthaavaa (2)
||Kanneerelammaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kanneerelammaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kanneerelammaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
