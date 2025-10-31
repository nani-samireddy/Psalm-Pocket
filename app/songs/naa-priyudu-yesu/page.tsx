import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Priyudu Yesu."
}

export default function SongPage() {
  const teluguTitle = "నా ప్రియుడు యేసు"
  const englishTitle = "Naa Priyudu Yesu."
  const teluguLyrics = `
నా ప్రియుడు యేసు – నా ప్రియుడు యేసు
వ్రేలాడే సిలువలో ప్రాణమే బలి చేసెనిల (2)
||నా ప్రియుడు||

మెల్లని చల్లని స్వరమే వినబడెను (2)
తండ్రీ వీరేమి చేయుచున్నారో (2)
ఎరుగరు గనుక క్షమించుమనెన్
ఆ ప్రియ స్వరమే నా ప్రభు స్వరమే
||నా ప్రియుడు||

అతని ప్రేమ మధురం మధురం
ఎన్నటికీ నే మరువలేను (2)
ధారబోసెను జీవం – నాకిచ్చె నిత్య జీవం
శాపమంతా బాపి నను దీవించెనుగా
||నా ప్రియుడు||

వీపంతా దున్నబడె నాగలితో
కారె రక్త వరదల్ కనుమా (2)
యేసు రక్తంలో రక్షణ – యేసు రక్తంలో స్వస్థత
నాకై మరణించి తిరిగి లేచె సజీవునిగా
||నా ప్రియుడు||

తండ్రి కుడి పార్శ్వమున కూర్చుండి
నాకై విన్నతి చేయుచున్నాడు (2)
రానైయున్నాడు వేగ – మేఘముపై విభుడే
నన్ను పరమ గృహమునకు తోడ్కొని వెళ్ళును
||నా ప్రియుడు||



`
  const englishLyrics = `
Naa Priyudu Yesu – Naa Priyudu Yesu
Vrelaade Siluvalo Praaname Bali Chesenila (2)
||Naa Priyudu||

Mellani Challani Swarame Vinabadenu (2)
Thandree Veeremi Cheyuchunnaaro (2)
Erugaru Ganuka Kshaminchumanen
Aa Priya Swarame Naa Prabhu Swarame
||Naa Priyudu||

Athani Prema Madhuram Madhuram
Ennatiki Ne Maruvalenu (2)
Dhaarabosenu Jeevam – Naakichche Nithya Jeevam
Shaapamanthaa Baapi Nanu Deevinchenugaa
||Naa Priyudu||

Veepanthaa Dunnabade Naagalitho
Kaare Raktha Varadal Kanumaa (2)
Yesu Rakthamlo Rakshana – Yesu Rakthamlo Swasthatha
Naakai Maraninchi Thirigi Leche Sajeevunigaa
||Naa Priyudu||

Premaye Leka Ne Kumuluchunda
Cherenu Vibhde Naa Cheruvan (2)
Penta Kuppapai Nundi – Levanetthenu Nannu
Kadigi Thanadu Odilo Cherchi Preminchen
||Naa Priyudu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Priyudu Yesu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Priyudu Yesu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
