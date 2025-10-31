import SongActions from '@/components/SongActions'

export const metadata = {
  title: "duramayyaanu yesu"
}

export default function SongPage() {
  const teluguTitle = "దూరమయ్యాను యేసు"
  const englishTitle = "duramayyaanu yesu"
  const teluguLyrics = `దూరమయ్యాను యేసు దూరమయ్యాను
దూరమై నాకు నేను భారమయ్యాను "2"

కష్టాలలో నన్ను కనికరించావు.
నష్టాలలో నన్ను ఆదుకున్నా వు "2".
అయినను నీకు (నేను) దూరమయ్యాను "2"

ఎన్నోసార్లు పాపాన్ని క్షమియించావు.
పరిశుద్ధునిగా నన్ను మార్చుకున్నావు "2"
అయినను నీకు (నేను) దూరమయ్యాను "2"

దిక్కులేని నన్ను దీవించావు
అనాధనైన నన్ను నీవు ఆదుకున్నావు "2"
అయినను నీకు (నేను) దూరమయ్యాను"2"

పనికిరాని నన్ను నీవు చేరదీసావు
పనికొచ్చే పాత్రగా నన్ను మార్చుకున్నావు "2"
అయినను నీకు (నేను) దూరమయ్యాను
"2"
`
  const englishLyrics = `Duramayyaanu yesu duramayyaanu duramai naaku naenu bhaaramayyaanu "2"

Kashtaalalo nannu kanikarimchaavu. Nashtaalalo nannu aadukunnaavu "2". Ayinanu neeku (naenu) duramayyaanu "2"
Ennosaarlu paapaanni kshamiyimchaavu. Parisuddhunigaa nannu maarchukunnaavu "2" ayinanu neeku (naenu) duramayyaanu "2"

Dikkulaeni nannu deevimchaavu anaadhanaina nannu neevu aadukunnaavu "2" ayinanu neeku (naenu) duramayyaanu"2"

Panikiraani nannu neevu chaeradeesaavu panikochchae paatragaa nannu maarchukunnaavu "2" ayinanu neeku (naenu) duramayyaanu
"2"
`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"duramayyaanu yesu"} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"duramayyaanu yesu"}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
