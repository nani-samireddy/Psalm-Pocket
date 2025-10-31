import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naavanni Yangeekarinchumee Devaa."
}

export default function SongPage() {
  const teluguTitle = "నావన్ని యంగీకరించుమీ దేవా"
  const englishTitle = "Naavanni Yangeekarinchumee Devaa."
  const teluguLyrics = `నావన్ని యంగీకరించుమీ దేవా – నన్నెప్పుడు నీవు కరుణించుమీ
నావన్ని కృపచేత నీవలన నొందిన (2)
భావంబునను నేను బహుదైర్యమొందెద
||నావన్ని||

నీకు నా ప్రాణము నిజముగా నర్పించి (2)
నీకు మీదుగట్టి నీ కొరకు నిల్పెద
||నావన్ని||

సత్యంబు నీ ప్రేమ చక్కగా మది బూని (2)
నిత్యంబు గరముల నీ సేవ జేసెద
||నావన్ని||

నీ సేవ జరిగెడు నీ ఆలయమునకు (2)
ఆశచే నడిపించు మరల నా పదములు
||నావన్ని||

పెదవులతో నేను బెంపుగ నీ వార్త (2)
గదలక ప్రకటింప గలిగించు దృఢ భక్తి
||నావన్ని||

నా వెండి కనకంబు నా తండ్రి గైకొనిమీ (2)
యావంత యైనను నాశింప మదిలోన
||నావన్ని||

నీవు నా కొసగిన నిర్మల బుద్దిచే (2)
సేవ జేయగ నిమ్ము స్థిర భక్తితో నీకు
||నావన్ని||

చిత్తము నీ కృపా యత్తంబు గావించి (2)
మత్తిల్ల కుండగ మార్గంబు దెలుపుము
||నావన్ని||

హృదయంబు నీకిత్తు సదనంబు గావించి (2)
పదిలంబుగా దాని బట్టి కాపాడుము
||నావన్ని||


`
  const englishLyrics = `Naavanni Yangeekarnchumee Devaa – Nanneppudu Neevu Karuninchumee
Naavanni Krupa Chetha Nee Valana Nondina (2)
Bhaavambunanu Nenu Bahu Dhairyamondeda
||Naavanni||

Neeku Naa Praanamu Nijamugaa Narpinchi (2)
Neeku Meedugatti Nee Koraku Nilpeda
||Naavanni||

Sathyambu Nee Prema Chakkagaa Madi Booni (2)
Nithyambu Garamula Nee Seva Jeseda
||Naavanni||

Nee Seva Jarigedu Nee Aalayamunaku (2)
Aashache Nadipinchu Marala Naa Padamulu
||Naavanni||

Pedavulatho Nenu Bempuga Nee Vaartha (2)
Gadalaka Prakatimpa Galiginchu Dhruda Bhakthi
||Naavanni||

Naa Vendi Kanakambu Naa Thandri Gaikonumee (2)
Yaavantha Yainanu Naashimpa Madilona
||Naavanni||

Neevu Naa Kosagina Nirmala Buddhiche (2)
Seva Jeyaga Nimmu Sthira Bhakthitho Neeku
||Naavanni||

Chitthamu Nee Krupaa Yatthambu Gaavinchi (2)
Matthilla Kundaga Maargambu Delupumu
||Naavanni||

Hrudayambu Neekitthu Sadanambu Gaavinchi (2)
Padilambugaa Daani Batti Kaapaadumu
||Naavanni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naavanni Yangeekarinchumee Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naavanni Yangeekarinchumee Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
