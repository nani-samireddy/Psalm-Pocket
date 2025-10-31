import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Appagimpabadina Raathri."
}

export default function SongPage() {
  const teluguTitle = "అప్పగింపబడిన రాత్రి"
  const englishTitle = "Appagimpabadina Raathri."
  const teluguLyrics = `అప్పగింపబడిన రాత్రి
చెప్ప సాగే శిష్యులతో (2)
చెప్పరాని దుఃఖముతో
తప్పదు నాకీ మరణమనెను (2)
||అప్పగింప||

రొట్టె విరచి ప్రార్ధించి
నిట్టూర్పు విడచి దీన దేహం (2)
పట్టుదలతో నేనొచ్చుఁ వరకు
ఇట్టులనే భుజించుడనెను (2)
||అప్పగింప||

ద్రాక్షా రసగి నేను చాపి
వీక్షించుడిదియే నా రక్తం (2)
రక్షణార్థం దీని త్రాగి
మోక్ష రాజ్యం చేరుడనెను (2)
||అప్పగింప||

రాతివేత దూరాన
చేతులెత్తి ప్రభు మోకరించి (2)
నా తండ్రి నీ చిత్తమైతే
ఈ పాత్రన్ తీసి వేయుమనెను (2)
||అప్పగింప||

ఇదిగో వచ్ఛే తుది ఘడియలు
హృదయ బాధ హెచ్చెను (2)
పదిలపరచు-నట్లు తండ్రి
మదిలో వదలక ప్రార్ధించుడనెను (2)
||అప్పగింప||


`
  const englishLyrics = `Appagimpabadina Raathri
Cheppa Saage Shishyulatho (2)
Chepparaani Dukhamutho
Thappadu Naakee Maranamanenu (2)
||Appagimpa||

Rotte Virachi Praardhinchi
Nittoorpu Vidachi Deena Deham (2)
Pattudalatho Nenochchu Varaku
Ittulane Bhujinchudanenu (2)
||Appagimpa||

Draakshaa Rasagi Nenu Chaapi
Veekshinchudidiye Naa Raktham (2)
Rakshanaardham Deeni Thraagi
Moksha Raajyam Cherudanenu (2)
||Appagimpa||

Raathi Vetha Dooraana
Chethuletthi Prabhu Mokarinchi (2)
Naa Thandri Nee Chitthamaithe
Ee Paathran Theesi Veyumanenu (2)
||Appagimpa||

Idigo Vachche Thudi Ghadiyalu
Hrudaya Baadha Hechchenu (2)
Padilaparachu-natlu Thandri
Madilo Vadalaka Praardhinchudanenu (2)
||Appagimpa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Appagimpabadina Raathri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Appagimpabadina Raathri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
