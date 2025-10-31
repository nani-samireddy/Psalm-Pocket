import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yavvanudaa."
}

export default function SongPage() {
  const teluguTitle = "యవ్వనుడా"
  const englishTitle = "Yavvanudaa."
  const teluguLyrics = `యవ్వనుడా యవ్వనుడా
మాటిమాటికి ఏల పడిపోవుచున్నావు?
యవ్వనుడా యవ్వనుడా
నీ పాపజీవితంలో ఇంక ఎన్నాళ్ళు సాగెదవు?
||యవ్వనుడా||

దుష్టుడు శోధనలకు గురిచేయుచుండగా
వాక్యమనే ఖడ్గముతో తరిమికొట్టుము (2)
యేసయ్యను స్వీకరించి వెంబడించుము (2)
అపజయమే ఎరుగక సాగిపోవుము (2)
||యవ్వనుడా||

అనుదినము వాక్యముతో సరిచేసుకొనుము
ఇతరులకొక మాదిరిగా జీవించుము (2)
పాపమనే చీకటిలో ఉన్నవారిని (2)
నీ సాక్ష్యముతో వెలుగులోకి నడిపించుము (2)
||యవ్వనుడా||

యవ్వనుడా యవ్వనుడా
ఇప్పటికైనా… యేసు పాదాల చెంతకి రావా

`
  const englishLyrics = `Yavvanudaa Yavvanudaa
Maati Maatiki Aela Padipovuchunnaavu?
Yavvanudaa Yavvanudaa
Nee Paapa Jeevithamlo Inka Ennaallu Saagedavu?
||Yavvanudaa||

Dushtudu Shodhanalaku Guri Cheyuchundagaa
Vaakyamane Khadgamutho Tharimi Kottumu (2)
Yesayyanu Sweekarinchi Vembadinchumu (2)
Apajayame Erugaka Saagipovumu (2)
||Yavvanudaa||

Anudinamu Vaakyamutho Sari Chesukonumu
Itharulakoka Maadiriga Jeevinchumu (2)
Paapamane Cheekatilo Unnavaarini (2)
Nee Saakshyamutho Veluguloki Nadipinchumu (2)
||Yavvanudaa||

Yavvanudaa Yavvanudaa
Ippatikainaa… Yesu Paadaala Chenthaki Raavaa

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yavvanudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yavvanudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
