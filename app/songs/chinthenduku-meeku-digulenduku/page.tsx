import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chinthenduku Meeku Digulenduku."
}

export default function SongPage() {
  const teluguTitle = "చింతెందుకు నీకు దిగులెందుకు"
  const englishTitle = "Chinthenduku Meeku Digulenduku."
  const teluguLyrics = `చింతెందుకు మీకు దిగులెందుకు
మన ప్రియులు లేరని బాధెందుకు (2)
కష్టాలు లేని కన్నీళ్లు లేని
పరదైసులోన తానుండగా (2)
||చింతెందుకు||

శాశ్వతము కాదు ఈ లోకము
మన గమ్యస్థానము పరలోకము (2)
ఎన్నాళ్ళు బ్రతికినా మన ప్రభువు పిలుపుకు
తప్పక ఈ భువిని వీడాలిగా (2)
||చింతెందుకు||

ఒకరోజు మన ప్రియుని చూస్తామనే
నిరీక్షణ ప్రభువు మనకొసగెగా (2)
ఆ రోజు వరకు పరదైసులోన
అబ్రహాము చెంతన తానుండగా (2)
||చింతెందుకు||


`
  const englishLyrics = `Chinthenduku Meeku Digulenduku
Mana Priyulu Lerani Baadhenduku (2)
Kashtaalu Leni Kanneellu Leni
ParadaisulonaThaanundagaa (2)
||Chinthenduku||

Shaashwathamu Kaadu Ee Lokamu
Mana Gamyasthaanamu Paralokamu (2)
Ennaallu Brathikinaa Mana Prabhuvu Pilupuku
Thappaka Ee Bhuvini Veedaaligaa (2)
||Chinthenduku||

Okaroju Mana Priyuni Choosthaamane
Nireekshana Prabhuvu Manakosagegaa (2)
Aa Roju Varaku Paradaisulona
Abrahaamu Chenthana Thaanundagaa (2)
||Chinthenduku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chinthenduku Meeku Digulenduku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chinthenduku Meeku Digulenduku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
