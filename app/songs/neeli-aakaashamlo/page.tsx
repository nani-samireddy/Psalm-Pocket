import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeli Aakaashamlo."
}

export default function SongPage() {
  const teluguTitle = "నీలి ఆకాశంలో"
  const englishTitle = "Neeli Aakaashamlo."
  const teluguLyrics = `
నీలి ఆకాశంలో (2)
నీ నీతి రాజ్యంలో
నేనుండ గోరితి ప్రభువా ఆ…
నేనుండ గొరెద ప్రభువా (2)
||నీలి ఆకాశంలో||

నా ప్రియుడు నా చెంతనున్నాడు
గోప రసమంత సువాసన కలవాడు
నా ప్రియుడు ఏదేను వనమాలి
కర్పూరాల పుష్పాల సమానుడు
అతని ఎడమచేయి నా తల క్రింద నుండగా
అతని కుడిచేయి నన్ను ఆదరించుచుండగా
ప్రేమతిశయముతో నేను మూర్చిల్లెద – (2)
||నీలి ఆకాశంలో||

నా ప్రియునికి తలుపు తీయ నే లేవగా
నా ప్రాణప్రియుడు నాకే ఎదురాయెను
నా ప్రియుడు ధవళవర్ణుడేతెంచగా
ఆ రత్నాల వర్ణుడు నను తాకగా
నేను నిదురించిన మనసు మేలుకొన్నది
నా మనసంతా యేసుతో నిండగా
రక్షించి నను చేర్చె ఆ ప్రేమ పురమున – (2)
||నీలి ఆకాశంలో||



`
  const englishLyrics = `
Neeli Aakaashamlo (2)
Nee Neethi Raajyamlo
Nenunda Gorithi Prabhuvaa Aa…
Nenunda Goreda Prabhuvaa (2)
||Neelo Aakaashamlo||

Naa Priyudu Naa Chenthanunnaadu
Gopa Rasamantha Suvaasana Kalavaadu
Naa Priyudu Aedenu Vanamaali
Karpooraalaa Pushpaala Samaanudu
Athani Edama Cheyi Naa Thala Krinda Nundagaa
Athani Kudi Cheyi Nannu Aadarinchuchundagaa
Premaathishayamutho Nenu Moorchilleda – (2)
||Neelo Aakaashamlo||

Naa Priyuniki Thalupu Theeya Ne Levagaa
Naa Praanapriyudu Naake Eduraayenu
Naa Priyudu Davalavarnudethenchagaa
Aa Rathnaala Varnudu Nanu Thaakagaa
Nenu Nidurinchina Manasu Melukonnadi
Naa Manasanthaa Yesutho Nindagaa
Rakshinchi Nanu Cherche Aa Prema Puramuna – (2)
||Neelo Aakaashamlo||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeli Aakaashamlo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeli Aakaashamlo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
