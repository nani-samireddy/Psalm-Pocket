import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chaatinchudi Manushya Jaathi."
}

export default function SongPage() {
  const teluguTitle = "చాటించుడి మనుష్యజాతి"
  const englishTitle = "Chaatinchudi Manushya Jaathi."
  const teluguLyrics = `చాటించుడి మనుష్యజాతి కేసు నామము
చాటించుడి యవశ్యమేసు – ప్రేమసారము
జనాదులు విశేష రక్షణ సునాదము – విను పర్యంతము
చాటుదాము చాటుదాము – చాటుదాము చాటుదాము
చాటుదాము చాటుదాము శ్రీయేసు నామము
కన్నీళ్ళతో విత్తెడు వార లానందంబుతో
నెన్నడు గోయుడు రనెడి వాగ్ధత్తంబుతో
మన్నన గోరు భక్తులారా నిండు మైత్రితో మానవ ప్రేమతో
చాటుదాము చాటుదాము – చాటుదాము చాటుదాము
చాటుదాము చాటుదాము – చక్కని మార్గము
సమీపమందు నుండునేమో చావు కాలము
సదా నశించిపోవువారికీ సుభాగ్యము
విధంబు జూపగోరి యాశతోడ నిత్యము విన్పించు చుందము
చాటుదాము చాటుదాము – చాటుదాము చాటుదాము
చాటుదాము చాటుదాము – సత్య సువార్తను

`
  const englishLyrics = `Chaatinchudi Manushya Jaathi Kesu Naamamu
Chaatinchudi Yavashyamesu Premasaaramu
Janaadulu Vishesha Rakshana Sunaadamu – Vinu Paryanthamu
Chaatudaamu Chaatudaamu (3)
Shree Yesuni Naamamu
Kanneellatho Vitthedu Vaara-laanandambutho
Nennadu Goyudu Ranedi Vaagdatthambutho
Mannan Goru Bhakthulaaraa Nindu Maithritho Maanava Prematho
Chaatudaamu Chaatudaamu – Chaatudaamu Chaatudaamu
Chaatudaamu Chaatudaamu – Chakkani Maargamu
Sameepamandu Nundunemo Chaavu Kaalamu
Sadaa Nashinchipovu Vaarikee Subhaagyamu
Vidhambu Joopa Gori Yaasha Thoda Nithyamu Vinpinchuchundumu
Chaatudaamu Chaatudaamu – Chaatudaamu Chaatudaamu
Chaatudaamu Chaatudaamu – Sathya Suvaarthanu

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chaatinchudi Manushya Jaathi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chaatinchudi Manushya Jaathi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
