import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Samayamu Poneeyaka."
}

export default function SongPage() {
  const teluguTitle = "సమయము పోనీయక"
  const englishTitle = "Samayamu Poneeyaka."
  const teluguLyrics = `సమయము పోనీయక సిద్ధపడుమా సంఘమా (2)
సిద్దెలలో నూనెను సిద్ధముగ చేసుకో (2)
రారాజు రానైయున్నాడు
వేగమే తీసుకెళ్తాడు (2)
||సమయము||

కాలం బహు కొంచమేగా
నీకై ప్రభు వేచెనుగా
జాగు చేసెనేమో నీ కోసమే (2)
సిద్ధమేనా ఇకనైనా
సంధింప యేసు రాజుని త్వరపడవా
||సమయము||

యేసు వచ్చు వేళకై
వేచి నీవు ప్రార్ధించి
పరిశుద్ధముగా నిలిచెదవా (2)
సిద్ధమేనా ఇకనైనా
సంధింప యేసు రాజుని త్వరపడవా
||సమయము||


`
  const englishLyrics = `Samayamu Poneeyaka Siddhapadumaa Sanghamaa (2)
Siddelalo Noonenu Siddhamuga Chesuko (2)
Raaraaju Raanaiyunnaadu
Vegame Theesukelthaadu (2)
||Samayamu||

Kaalam Bahu Konchamegaa
Neekai Prabhu Vechenugaa
Jaagu Chesenemo Nee Kosame (2)
Siddhamenaa Ikanainaa
Sandhimpa Yesu Raajuni Thvarapadavaa
||Samayamu||

Yesu Vachchu Velakai
Vechi Neevu Praardhinchi
Parishuddhamugaa Nilichedavaa (2)
Siddhamenaa Ikanainaa
Sandhimpa Yesu Raajuni Thvarapadavaa
||Samayamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Samayamu Poneeyaka."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Samayamu Poneeyaka."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
