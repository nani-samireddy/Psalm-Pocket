import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chinni Manasutho Ninnu."
}

export default function SongPage() {
  const teluguTitle = "చిన్ని మనసుతో నిన్ను"
  const englishTitle = "Chinni Manasutho Ninnu."
  const teluguLyrics = `చిన్ని మనసుతో నిన్ను ఆరాధింతును
చిన్ని బిడ్డనేసయ్య స్వీకరించుము (2)
నీవే నా ప్రాణము – నీవే నా ధ్యానము (2)
నీవే నా ధ్యానము (2)
||చిన్ని||

తండ్రి మాటను ధిక్కరించక
తలవంచిన ఇస్సాకు వలే (2)
విధేయతను నేర్పించుము – వినయముగల మనసివ్వుము (2)
వినయముగల మనసివ్వుము (2)
||చిన్ని||


`
  const englishLyrics = `Chinni Manasutho Ninnu Aaraadhinthunu
Chinni Biddanesayya Sweekarinchumu (2)
Neeve Naa Praanamu – Neeve Naa Dhyaanamu (2)
Neeve Naa Dhyaanamu (2)
||Chinni||

Thandri Maatanu Dhikkarinchaka
Thalavanchina Issaaku Vale (2)
Vidheyathanu Nerpinchumu – Vinayamugala Manasivvumu (2)
Vinayamugala Manasivvumu (2)
||Chinni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chinni Manasutho Ninnu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chinni Manasutho Ninnu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
