import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Praardhana Yesuni Sandarshana."
}

export default function SongPage() {
  const teluguTitle = "ప్రార్ధన యేసుని సందర్శన"
  const englishTitle = "Praardhana Yesuni Sandarshana."
  const teluguLyrics = `ప్రార్ధన యేసుని సందర్శన
పరమ తండ్రితో సంభాషణ
కరములెత్తి ప్రార్ధించగా
పరమ తండ్రి కౌగిలించును
స్వరమునెత్తి ప్రార్ధించగా
మధుర స్వరముతో మాటాడును
||ప్రార్ధన||

తండ్రి అని నే పిలువగా
తనయుడా అని తా బల్కును
ఆదుకొనును అన్ని వేళలా
కన్నీరంతయు తుడిచివేయున్
||ప్రార్ధన||

మోకరించి ప్రార్ధించగా
సమీపముగా వేంచేయును
మనవులెల్ల మన్నించును
మహిమతో నలంకారించును
||ప్రార్ధన||

కుటుంబముతో ప్రార్ధించగా
కొదువ ఏమియు లేకుండును
ఐక్యతలో నివసించును
శాశ్వత జీవము అచటుండును
||ప్రార్ధన||

సంఘముగను ప్రార్ధించగా
కూడిన చోటు కంపించును
పరిశుద్ధాత్ముడు దిగివచ్చును
ఆత్మ వరములతో నింపును
||ప్రార్ధన||

ఉపవాసముతో ప్రార్ధించగా
కీడులన్నియు తొలగిపోవును
కొట్లు ధాన్యముతో నింపును
క్రొత్త పానము త్రాగించును
||ప్రార్ధన||

ఏకాంతముగా ప్రార్ధించగా
నీతిని నాకు నేర్పించును
యేసు రూపము నాకిచ్చును
యేసు రాజ్యము నను చేర్చును
||ప్రార్ధన||


`
  const englishLyrics = `Praardhana Yesuni Sandharshana
Parama Thandritho Sambhaashana
Karamuletthi Praardhinchagaa
Parama Thandri Kougilinchunu
Swaramunetthi Praardhinchagaa
Madhura Swaramutho Maataadunu
||Praardhana||

Thandri Ani Ne Piluvagaa
Thanayudaa Ani Thaa Balkunu
Aadhukonunu Anni Velalaa
Kanneeranthayu Thudichiveyun
||Praardhana||

Mokarinchi Praardhinchagaa
Sameepamugaa Vencheyunu
Manavulella Manninchunu
Mahimatho Nalankaarinchunu
||Praardhana||

Kutumbamutho Praardhinchagaa
Koduva Emiyu Lekundunu
Aikyathatho Nivasinchunu
Shaashwatha Jeevamu Achatundunu
||Praardhana||

Sanghamuganu Praardhinchagaa
Koodina Chotu Kampinchunu
Parishuddhaathmudu Digi Vachchunu
Aathma Varamulatho Nimpunu
||Praardhana||

Upavaasamutho Praardhinchagaa
Keedulanniyu Tholagipovunu
Kotlu Dhaanyamutho Nimpunu
Krottha Paanamu Thraaginchunu
||Praardhana||

Aekaanthamugaa Praardhinchagaa
Neethini Naaku Nerpinchunu
Yesu Roopamu Naakichchunu
Yesu Raajyamu Nanu Cherchunu
||Praardhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Praardhana Yesuni Sandarshana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Praardhana Yesuni Sandarshana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
