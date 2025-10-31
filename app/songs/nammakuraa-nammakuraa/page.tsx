import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nammakuraa Nammakuraa."
}

export default function SongPage() {
  const teluguTitle = "నమ్మకురా నమ్మకురా"
  const englishTitle = "Nammakuraa Nammakuraa."
  const teluguLyrics = `నమ్మకురా నమ్మకురా ఈ లోకం నమ్మకురా
నమ్ముకోరా నమ్ముకోరా ప్రభుయేసుని నమ్ముకోరా (2)
మత్తును నమ్మకురా గమ్మత్తులు సేయకురా
ఆత్మను హత్తుకోరా ఆరోగ్యం పొందుకోరా
||నమ్మకురా||

ధనము చదువు నేర్పునురా – సంస్కారం నేర్పదురా
ధనము మందులు కొనునురా – ఆరోగ్యం ఇవ్వదురా (2)
వస్తువాహనాల కాధారం
సుఖ సంతోషాలకు బహుదూరం (2)
||నమ్మకురా||

ధనము పెళ్ళి చేయునురా – కాపురము కట్టదురా
ధనము సమాధి కట్టునురా – పరలోకం చేర్చదురా (2)
డబ్బును నమ్మకురా
గబ్బు పనులు చేయకురా (2)
||నమ్మకురా||

ధనము ఆస్తిని పెంచునురా – అనురాగం తుంచునురా
ధనము పొగరు పెంచునురా – పరువు కాస్త తీయునురా (2)
ధనము కోరిక తీర్చునురా
నరకానికి చేర్చునురా (2)
||నమ్మకురా||


`
  const englishLyrics = `Nammakuraa Nammakuraa Ee Lokam Nammakuraa
Nammukoraa Nammukoraa Prabhu Yesuni Nammukoraa (2)
Matthunu Nammakuraa Gammatthulu Seyakuraa
Aathmanu Hatthukoraa Aarogyam Pondukoraa
||Nammakuraa||

Dhanamu Chaduvu Nerpunuraa – Samskaaram Nerpaduraa
Dhanamu Mandulu Konunuraa – Aarogyam Ivvaduraa (2)
Vasthu Vaahanaala Kaadhaaram
Sukha Santhoshaalaku Bahu Dooram (2)
||Nammakuraa||

Dhanamu Pelli Cheyunuraa – Kaapuramu Kattaduraa
Dhanamu Samaadhi Kattunuraa – Paralokam Cherchduraa (2)
Dabbunu Nammakuraa
Gabbu Panulu Cheyakuraa (2)
||Nammakuraa||

Dhanamu Aasthini Penchunuraa – Anuraagam Thunchunraa
Dhanamu Pogaru Penchunuraa – Paruvu Kaastha Theeyunuraa (2)
Dhanamu Korika Theerchunuraa
Narakaaniki Cherchunuraa (2)
||Nammakuraa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nammakuraa Nammakuraa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nammakuraa Nammakuraa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
