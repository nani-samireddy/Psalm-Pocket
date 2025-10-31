import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nedu Yesu Lechinaadu."
}

export default function SongPage() {
  const teluguTitle = "నేడు యేసు లేచినాడు"
  const englishTitle = "Nedu Yesu Lechinaadu."
  const teluguLyrics = `
నేడు యేసు లేచినాడు
నేడు యేసు లేచినాడు
మనమానందము నొందుదాము (2)
||నేడు||

పరలోకము నుండి దూతలు
దిగి వచ్చిరి సమాధికి (2)
భద్రముగా చేసిరిగా
బహు భద్రముగా చేసిరిగా
||నేడు||

మగ్దలేనే మరియ వేరొక మరియ
సుగంధ తైలము తెచ్చుకొని (2)
పూయుటకు వెళ్లిరిగా
బహు పూయుటకు వెళ్లిరిగా
||నేడు||

వేకువ జామున యేసు ప్రభుండు
తోటలో సంచరింపంగ (2)
తోటమాలి అనుకొనెను
బహు తోటమాలి అనుకొనెను
||నేడు||

నేను ఇంకను తండ్రి యొద్దకు
త్వరగా వెళ్లిపోలేదు (2)
కనుక నన్ను ముట్టవద్దు
మరియమ్మ నన్ను ముట్టవద్దు
||నేడు||



`
  const englishLyrics = `
Nedu Yesu Lechinaadu
Nedu Yesu Lechinaadu
Manamaanandamu Nondudaamu (2)
||Nedu||

Paralokamu Nundi Doothalu
Digi Vachchiri Samaadhiki (2)
Bhadramugaa Chesirigaa
Bahu Bhadramugaa Chesirigaa
||Nedu||

Magdhalene Mariya Veroka Mariya
Sugandha Thailamu Thechchukoni (2)
Pooyutaku Vellirigaa
Bahu Pooyutaku Vellirigaa
||Nedu||

Vekuva Jaamuna Yesu Prabhundu
Thotalo Sancharimpanga (2)
Thotamaali Anukonenu
Bahu Thotamaali Anukonenu
||Nedu||

Nenu Inkanu Thandri Yoddaku
Thvaragaa Vellipoledu (2)
Kanuka Nannu Muttavaddu
Mariyamma Nannu Muttavaddu
||Nedu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nedu Yesu Lechinaadu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nedu Yesu Lechinaadu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
