import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Paathaalamlo Aathmala Aartha Naadam."
}

export default function SongPage() {
  const teluguTitle = "పాతాళంలో ఆత్మల ఆర్తనాదం"
  const englishTitle = "Paathaalamlo Aathmala Aartha Naadam."
  const teluguLyrics = `
పాతాళంలో ఆత్మల ఆర్తనాదం
భూలోకంలో సువార్తల సునాదము (2)
మించుతుంది సమయం – పొంచి ఉంది ప్రమాదం
ఎంచుకో స్వర్గం – నరకం (2)
గమనించుకో ఎటు నీ పయనం
||పాతాళంలో||

ఆరని అగ్ని తీరని బాధ పాతాళమందున్నది
విందు వినోదం బంధువు బలగం ఈ లోకమందున్నది (2)
రక్షణను పొందమంటే పొందుకోరు ఇక్కడ
రక్షించే వారులేక రోధిస్తారక్కడ (2)
||పాతాళంలో||

ఇది రంగుల లోకం హంగులు చూపి రమ్మని పిలుస్తున్నది
వాక్యము ద్వారా దేవుడు పిలచినా ఈ లోకం వినకున్నది (2)
ప్రజల కొరకు పాతాళం నోరు తెరుచుకున్నది
ఎంత చెప్పినా లోకం కళ్ళు తెరవకున్నది (2)
||పాతాళంలో||



`
  const englishLyrics = `
Paathaalamlo Aathmala Aartha Naadam
Bhoo Lokamlo Suvaarthala Sunaadamu (2)
Minchuthundi Samayam – Ponchi Undi Pramaadam
Enchuko Swargam – Narakam (2)
Gamaninchuko Etu Nee Payanam
||Paathaalamlo||

Aarani Agni Theerani Baadha Paathaalamandunnadi
Vindu Vinodam Bandhuv Balagam Ee Lokamandunnadi (2)
Rakshananu Pondmante Pondukoru Ikkada
Rakshinche Vaaru Leka Rodhisthaarakkada (2)
||Paathaalamlo||

Idi Rangula Lokam Hangulu Choopi Rammani Pilusthunnadi
Vaakyamu Dwaaraa Devudu Pilachinaa Ee Lokam Vinakunnadi (2)
Prajala Koraku Paathaalam Noru Theruchukunnadi
Entha Cheppinaa Lokam Kallu Theravakunnadi (2)
||Paathaalamlo||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Paathaalamlo Aathmala Aartha Naadam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Paathaalamlo Aathmala Aartha Naadam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
