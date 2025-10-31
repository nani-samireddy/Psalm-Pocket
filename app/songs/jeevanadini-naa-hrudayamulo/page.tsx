import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Jeevanadini Naa Hrudayamulo."
}

export default function SongPage() {
  const teluguTitle = "జీవనదిని నా హృదయములో"
  const englishTitle = "Jeevanadini Naa Hrudayamulo."
  const teluguLyrics = `జీవనదిని నా హృదయములో
ప్రవహింప చేయుమయ్యా (2)
శరీర క్రియలన్నియు
నాలో నశియింప చేయుమయ్యా (2)
||జీవ నదిని||

బలహీన సమయములో
నీ బలము ప్రసాదించుము (2)
||జీవ నదిని||

ఆత్మీయ వరములతో
నన్ను అభిషేకం చేయుమయ్యా (2)
||జీవ నదిని||


`
  const englishLyrics = `Jeevanadini Naa Hrudayamulo
Pravahimpa Cheyumayyaa (2)
Shareera Kriyalanniyu
Naalo Nashiyimpa Cheyumayyaa (2)
||Jeeva Nadini||

Balaheena Samayamulo
Nee Balamu Prasaadinchumu (2)
||Jeeva Nadini||

Aathmeeya Varamulatho
Nannu Abhishekam Cheyumayyaa (2)
||Jeeva Nadini||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Jeevanadini Naa Hrudayamulo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Jeevanadini Naa Hrudayamulo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
