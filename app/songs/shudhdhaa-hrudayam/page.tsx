import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shudhdhaa Hrudayam."
}

export default function SongPage() {
  const teluguTitle = "శుద్ధ హృదయం"
  const englishTitle = "Shudhdhaa Hrudayam."
  const teluguLyrics = `శుద్ధ హృదయం కలుగజేయుము (3)
నీ వాత్సల్యం నీ బాహుళ్యం
నీ కృపా కనికరం చూపించుము (2)
పాపము చేసాను దోషినై ఉన్నాను (2)
తెలిసియున్నది నా అతిక్రమమే
తెలిసియున్నది నా పాపములే (2)
నీ సన్నిధిలో నా పాపములే
ఒప్పుకొందునయ్యా (2)
శుద్ధ హృదయం కలుగజేయుము (2)
నాలోనా నాలోనా (2)
శుద్ధ హృదయం కలుగజేయుము (3)
నీ జ్ఞానమును నీ సత్యమును
నా ఆంతర్యములో పుట్టించుము (2)
ఉత్సాహ సంతోషం నీ రక్షనానందం
కలుగజేయుము నా హృదయములో (4)
నీ సన్నిధిలో పరిశుద్దాత్మతో
నన్ను నింపుమయ్యా (2)
||శుద్ధ||


`
  const englishLyrics = `Shudhdhaa Hrudayam Kalugajeyumu (3)
Nee Vaathsalyam Nee Baahulyam
Nee Krupaa Kanikaram Choopinchumu (2)
Paapamu Chesaanu Doshinai Unnaanu (2)
Thelisiyunnadi Naa Athikramame
Thelisiyunnadi Naa Paapamule (2)
Nee Sannidhilo Naa Paapamule
Oppukondunayyaa (2)
Shudhdhaa Hrudayam Kalugajeyumu (2)
Naalonaa Naalonaa (2)
Shudhdhaa Hrudayam Kalugajeyumu (3)
Nee Gnaanamunu Nee Sathyamunu
Naa Aantharyamulo Puttinchumu (2)
Utsaaha Santhosham Nee Rakshanaanandam
Kalugajeyumu Naa Hrudayamulo (4)
Nee Sannidhilo Parishudhdhaathmatho
Nannu Nimpumayyaa (2)
||Shudhdhaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shudhdhaa Hrudayam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shudhdhaa Hrudayam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
