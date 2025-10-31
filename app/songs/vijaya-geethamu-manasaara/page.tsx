import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vijaya Geethamu Manasaara."
}

export default function SongPage() {
  const teluguTitle = "విజయ గీతము మనసార"
  const englishTitle = "Vijaya Geethamu Manasaara."
  const teluguLyrics = `విజయ గీతము మనసార నేను పాడెద
నా విజయముకై ప్రాణ త్యాగము చేసావు నీవు (2)
పునరుత్తానుడ నీవే
నా ఆలాపన నీకే నా ఆరాధన (2)
ఉన్నతమైన నీ ఉపదేశము నా నిత్య జీవముకే
పుటము వేసితివే నీ రూపము చూడ నాలో (2)
యేసయ్యా నీ తీర్మానమే నను నిలిపినది
నీ ఉత్తమమైన సంఘములో (2)
||విజయ||

ఒకని ఆయుషు ఆశీర్వాదము నీ వశమైయున్నవి
నీ సరిహద్దులలో నెమ్మది కలిగెను నాలో (2)
యేసయ్యా నీ సంకల్పమే మహిమైశ్వర్యము
నీ పరిశుద్ధులలో చూపినది (2)
||విజయ||

నూతన యెరుషలేం సీయోను నాకై నిర్మించుచున్నావు నీవు
ఈ నిరక్షణయే రగులుచున్నది నాలో (2)
యేసయ్యా నీ ఆధిపత్యమే అర్హత కలిగించె
నీ ప్రసన్న వదనమును ఆరాధించ (2)
||విజయ||


`
  const englishLyrics = `Vijaya Geethamu Manasaara Nenu Paadeda
Naa Vijayamukai Praana Thyaagamu Chesaavu Neevu (2)
Punarutthaanuda Neeve
Naa Aalaapana Neeke Naa Aaraadhana (2)
Unnathamaina Nee Upadeshamu Naa Nithya Jeevamuke
Putamu Vesithive Nee Roopamu Chooda Naalo (2)
Yesayyaa Nee Theermaaname Nanu Nilipinadi
Nee Utthamamaina Sanghamulo (2)
||Vijaya||

Okani Aayushu Aasheervaadamu Nee Vashamaiyunnavi
Nee Sarihaddulalo Nemmadi Kaligenu Naalo (2)
Yesayyaa Nee Sankalpame Mahimaishvaryamu
Nee Parishuddhulalo Choopinadi (2)
||Vijaya||

Noothana Yerushalem Seeyonu Naakai Nirminchuchunnaavu Neevu
Ee Nirakshanaye Raguluchunnadi Naalo (2)
Yesayyaa Nee Aadhipathyame Arhatha Kaliginche
Nee Prasanna Vadanamunu Aaraadhincha (2)
||Vijaya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vijaya Geethamu Manasaara."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vijaya Geethamu Manasaara."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
