import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Nannu Preminchinaavu."
}

export default function SongPage() {
  const teluguTitle = "యేసూ నన్ను ప్రేమించినావు"
  const englishTitle = "Yesu Nannu Preminchinaavu."
  const teluguLyrics = `యేసూ నన్ను ప్రేమించినావు
పాపినైన – నన్ను ప్రేమించినావు (2)
నన్ను ప్రేమింప మా-నవ రూపమెత్తి
దా-నముగా జీవము సిలువపై (2)
ఇచ్చి – కన్న తల్లిదండ్రుల – అన్నదమ్ముల ప్రేమ
కన్న మించిన ప్రేమతో (2)
||యేసూ||

తల్లి గర్భమున నే – ధరియింపబడి నపుడే
దురుతుండనై యుంటిని (2)
నా – వల్ల జేయబడెడు – నెల్ల కార్యము లెప్పు
డేహ్యంబులై యుండగ (2)
||యేసూ||

మంచి నాలో పుట్ట – దంచు నీ విరిగి నన్
మించ ప్రేమించి-నావు (2)
ఆహా – యెంచ శక్యముగాని – మంచి నాలో బెంచ
నెంచి ప్రేమించినావు (2)
||యేసూ||

నన్ను ప్రేమింప నీ-కున్న కష్టములన్ని
మున్నై తెలిసియుంటివి (2)
తెలిసి – నన్ను ప్రేమింప నీ-కున్న కారణమేమో
యన్నా తెలియదు చిత్రము (2)
||యేసూ||

నా వంటి నరుడొకడు – నన్ను ప్రేమించిన
నా వలన ఫలము కోరు (2)
ఆహా – నీవంటి పుణ్యునికి – నా వంటి పాపితో
కేవలంబేమీ లేక (2)
||యేసూ||


`
  const englishLyrics = `Yesu Nannu Preminchinaavu
Paapinaina Nannu Preminchinaavu (2)
Nannu Premimpa Maa-nava Roopametthi
Daa-namugaa Jeevamu Silvapai (2)
Ichchi – Kanna Thalli Dhandrula – Annadhammula Prema
Kannaa Minchina Prematho (2)
||Yesu||

Thalli Garbhamuna Ne – Dhariyimpabadi Napude
Dhurithundanai Yuntini (2)
Naa – Valla Jeyabadedu – Nella kaaryamu Leppu
Dehyambulai Yundaga (2)
||Yesu||

Manchi Naalo Putta – Dhanchu Nee Verigi Nan
Mincha Preminchi-naavu (2)
Aahaa – Yencha Shakyamugaani – Manchi Naalo Bencha
Nenchi Preminchinaavu (2)
||Yesu||

Nannu Premimpa Nee-kunna Kashtamulanni
Munnai Thelisiyuntivi (2)
Thelisi – Nannu Premimpa Nee-kunna Kaaranamemo
Yannaa Theliyadhu Chithramu (2)
||Yesu||

Naa Vanti Narudokadu – Nannu Preminchina
Naa Valana Phalamu Koru (2)
Aahaa – Neevanti Punyuniki – Naa Vanti Paapitho
Kevalambemee Leka (2)
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Nannu Preminchinaavu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Nannu Preminchinaavu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
