import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kaluvarigirilo Siluvadhaariyai."
}

export default function SongPage() {
  const teluguTitle = "కలువరిగిరిలో సిలువధారియై"
  const englishTitle = "Kaluvarigirilo Siluvadhaariyai."
  const teluguLyrics = `కలువరిగిరిలో సిలువధారియై
వ్రేలాడితివా నా యేసయ్యా (2)
అన్యాయపు తీర్పునొంది ఘోరమైన శిక్షను
ద్వేషాగ్ని జ్వాలలో దోషివై నిలిచావా (2)
నా దోషక్రియలకై సిలువలో బలి అయితివా
నీ ప్రాణ క్రయ ధనముతో రక్షించితివా (2)
||కలువరిగిరిలో||

దారి తప్పిపోయిన గోర్రెనై తిరిగాను
ఏ దారి కానరాక సిలువ దరికి చేరాను (2)
ఆకరి రక్తపు బొట్టును నా కొరకై ధారపోసి
నీ ప్రాణ త్యాగముతో విడిపించితివా (2)
||కలువరిగిరిలో||


`
  const englishLyrics = `Kaluvarigirilo Siluvadhaariyai
Vrelaadithivaa Naa Yesayyaa (2)
Anyaayapu Theerpunondi Ghoramaina Shikshanu
Dveshaagni Jwaalalo Doshivai Nilichaavaa (2)
Naa Doshakriyalakai Siluvalo Bali Aithivaa
Nee Praana Kraya Dhanamutho Rakshinchithivaa (2)
||Kaluvarigirilo||

Daari Thappipoyina Gorrenai Thirigaanu
Ae Daari Kaanaraaka Siluva Dariki Cheraanu (2)
Aakari Rakthapu Bottunu Naakorakai Dhaaraposi
Nee Praana Thyaagamutho Vidipinchithivaa (2)
||Kaluvarigirilo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kaluvarigirilo Siluvadhaariyai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kaluvarigirilo Siluvadhaariyai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
