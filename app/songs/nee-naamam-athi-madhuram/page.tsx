import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Naamam Athi Madhuram."
}

export default function SongPage() {
  const teluguTitle = "నీ నామం అతి మధురం"
  const englishTitle = "Nee Naamam Athi Madhuram."
  const teluguLyrics = `నీ నామం అతి మధురం
నీ గానం నే చేసెదను (2)
నిన్నా నేడు నిరతం ఏకరీతిగ ఉన్న నామము
ఎన్ని తరములైనా మార్పుచెందని ఘన నామము (2)
మహోన్నతమైనది యేసు నీ నామము
కీర్తింపతగినది సాటిలేని నీ నామం
||నీ నామం||

ఆదరించే నామం – ఆశ్రయంబగు నామం
ఆలకించే నామం – ఆత్మతో నడిపే నామం (2)
అన్ని నామములకు పైన నామం
ఉన్నతంబగు నీ నామం
||నీ నామం||

జాలి గలిగిన నామం – జాగు చేయని నామం
జవాబు నొసగే నామం – జయమునిచ్చే నామం (2)
జుంటె తేనె కన్న మధురం
జీవ జలమగు నీ నామం
||నీ నామం||


`
  const englishLyrics = `Nee Naamam Athi Madhuram
Nee Gaanam Ne Chesedanu (2)
Ninnaa Nedu Niratham Ekareethiga Unna Naamamu
Enni Tharamulainaa Maarpuchendani Ghana Naamamu (2)
Mahonnathamainadi Yesu Nee Naamamu
Keerthimpathaginadi Saatileni Nee Naamam
||Nee Naamam||

Aadarinche Naamam – Aashrayambagu Naamam
Aalakinche Naamam – Aathmatho Nadipe Naamam (2)
Anni Naamamulaku Paina Naamam
Unnathambagu Nee Naamam
||Nee Naamam||

Jaali Galigina Naamam – Jaagu Cheyani Naamam
Javaabu Nosage Naamam – Jayamunichche Naamam (2)
Junte Thene Kanna Madhuram
Jeeva Jalamagu Nee Naamam
||Nee Naamam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Naamam Athi Madhuram."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Naamam Athi Madhuram."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
