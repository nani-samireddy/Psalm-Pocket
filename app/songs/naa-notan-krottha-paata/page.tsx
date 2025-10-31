import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Notan Krottha Paata."
}

export default function SongPage() {
  const teluguTitle = "నా నోటన్ క్రొత్త పాట"
  const englishTitle = "Naa Notan Krottha Paata."
  const teluguLyrics = `
నా నోటన్ క్రొత్త పాట
నా యేసు ఇచ్చెను (2)
ఆనందించెదను ఆయననే పాడెదన్
జీవిత కాలమంతా (2) హల్లెలూయా
||నా నోటన్||

అంధకార పాపమంత నన్ను చుట్టగా
దేవుడే నా వెలుగై ఆదరించెను (2)
||ఆనందించెదను||

దొంగ ఊభి నుండి నన్ను లేవనెత్తెను
రక్తముతో నన్ను కడిగి శుద్ధి చేసెను (2)
||ఆనందించెదను||

నాకు తల్లిదండ్రి మరియు మిత్రుడాయెనే
నిందలోర్చి ఆయనను ప్రకటింతును (2)
||ఆనందించెదను||

వ్యాధి బాధలందు నేను మొర్ర పెట్టగా
ఆలకించి బాధ నుండి నన్ను రక్షించెను (2)
||ఆనందించెదను||

భువిలోని బాధలు నన్నేమి చేయును
పరలోక దీవెనకై వేచియున్నాను (2)
||ఆనందించెదను||



`
  const englishLyrics = `
Naa Notan Krottha Paata
Naa Yesu Ichchenu (2)
Aanandinchedanu Aayanane Paadedan
Jeevitha Kaalamanthaa (2) Hallelooyaa
||Naa Notan||

Andhakaara Paapamantha Nannu Chuttagaa
Devude Naa Velugai Aadarinchenu (2)
||Aanandinchedanu||

Donga Oobhi Nundi Nannu Levanetthenu
Rakthamutho Nannu Kadigi Shuddhi Chesenu (2)
||Aanandinchedanu||

Naaku Thallidandri Mariyu Mithrudaayene
Nindalorchi Aayananu Prakatinthunu (2)
||Aanandinchedanu||

Vyaadhi Baadhalandu Nenu Morra Pettagaa
Aalakinchi Baadha Nundi nannu Rakshinchenu (2)
||Aanandinchedanu||

Bhuvilona Baadhalu Nannemi Cheyunu
Paraloka Deevenakai Vechiyunnaanu (2)
||Aanandinchedanu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Notan Krottha Paata."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Notan Krottha Paata."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
