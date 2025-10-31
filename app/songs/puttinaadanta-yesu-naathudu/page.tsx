import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Puttinaadanta Yesu Naathudu."
}

export default function SongPage() {
  const teluguTitle = "పుట్టినాడంట యేసునాథుడు"
  const englishTitle = "Puttinaadanta Yesu Naathudu."
  const teluguLyrics = `తూరుపు దిక్కున చుక్క బుట్టెదూతలు పాటలు పాడ వచ్చె (2)చలి మంట లేకుండా ఎలుగే పుట్టె (2)చల్లని రాతిరి కబురే తెచ్చె (2)పుట్టినాడంట యేసునాథుడుపాపములు తీసే పరమాత్ముడు (2)
||తూరుపు||

గొల్లలు జ్ఞానులు వేగిర వచ్చికొలిచినారు తనకు కానుకలిచ్చిపశుల పాక మనము చేరుదాముకాపరిని కలిసి వేడుదాము (2)
||పుట్టినాడంట||

చిన్నా పెద్దా తనకు తేడా లేదుపేదా ధనికా ఎప్పుడూ చూడబోడుతానొక్కడే అందరికీ రక్షకుడుమొదలు నుండి ఎప్పుడూ ఉన్నవాడు (2)
||పుట్టినాడంట||

మంచి చెడ్డా ఎన్నడు ఎంచబోడుచెడ్డ వాళ్లకు కూడా బహు మంచోడునమ్మి నీవు యేసును అడిగి చూడుతన ప్రేమను నీకు అందిస్తాడు (2)
||పుట్టినాడంట||


`
  const englishLyrics = `Thoorupu Dikkuna Chukka ButteDoothalu Paatalu Paada Vachche (2)Chali Manta Lekunda Eluge Putte (2)Challani Raathiri Kabure Thechche (2)Puttinaadanta YesunaathuduPaapamulu Theese Paramaathmudu (2)
||Thoorupu||

Gollalu Gnaanulu Vegira VachchiKolichinaaru Thanaku KaanukalichchiPashula Paaka CherudaamuKaaparini Kalisi Vedudaamu (2)
||Puttinaadanta||

Chinnaa Peddaa Thanaku Thedaa LeduPedaa Dhanikaa Eppudu ChoodaboduThaanokkade Andarikee RakshakuduModalu Nundi Eppudu Unnavaadu (2)
||Puttinaadanta||

Manchi Chedda Ennadu EnchaboduChedda Vaallaku Koodaa Bahu ManchoduNammi Neevu Yesunu Adigi ChooduThana Premanu Neeku Andisthaadu (2)
||Puttinaadanta||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Puttinaadanta Yesu Naathudu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Puttinaadanta Yesu Naathudu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
