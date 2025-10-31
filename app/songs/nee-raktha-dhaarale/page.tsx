import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Raktha Dhaarale."
}

export default function SongPage() {
  const teluguTitle = "నీ రక్త ధారలే"
  const englishTitle = "Nee Raktha Dhaarale."
  const teluguLyrics = `నీ రక్త ధారలే – మా జీవనాధారాము
నీ సిల్వ మార్గమే – మా మోక్ష భాగ్యము
ఓ సిల్వ రాజ – క్రీస్తు రాజ
నీతి రాజ – యేసు రాజ (2)
మాలోన పలికించు జీవన రాగము – నీ ఆర్తనాదములే
మాలోన వెలిగించు జీవన జ్యోతులు – నీ సిల్వ రూపమే
||ఓ సిల్వ||

మమ్మును నడిపించు పరలోకమునకు – నీ సత్య వాక్యమే
పాపపు చీకట్లు పారద్రోలెను – నీ నీతి ప్రభావమే
||ఓ సిల్వ||

నీ సిలువ మరణము మనుజాళికంత – కలిగించె రక్షణ
నీ మరణ విజయము జగమందు వెలుగొందు – క్రైస్తవ విజయమై
||ఓ సిల్వ||


`
  const englishLyrics = `Nee Raktha Dhaarale – Maa Jeevanaadhaaraamu
Nee Silva Maargame – Maa Moksha Bhaagyamu
O Silva Raaja – Kreesthu Raaja
Neethi Raaja – Yesu Raaja (2)
Maalona Palikinchu Jeevana Raagamu Nee Aarthanaadamule
Maalona Veliginchu Jeevana Jyothulu Nee Silva Roopame   (2)
||O Silva||

Mammunu Nadipinchu Paralokamunaku Nee Sathya Vaakyame
Paapapu Cheekatlu Paaradrolenu Nee Neethi Prabhaavame (2)
||O Silva||

Nee Siluva Maranamu Manujaalikantha Kaliginche Rakshana
Nee Marana Vijayamu Jagamandu Velugondu Kraisthava Vijayamai (2)
||O Silva||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Raktha Dhaarale."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Raktha Dhaarale."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
