import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Santhoshamutho Nichchedu Vaarini."
}

export default function SongPage() {
  const teluguTitle = "సంతోషముతో నిచ్చెడు వారిని"
  const englishTitle = "Santhoshamutho Nichchedu Vaarini."
  const teluguLyrics = `సంతోషముతో నిచ్చెడు వారిని
నెంతో దేవుడు ప్రేమించెన్
వింతగ వలసిన-దంతయు నొసంగును
వినయ మనసుగల విశ్వాసులకును
||సంతోషముతో||

అత్యాసక్తితో నధిక ప్రేమతో
నంధకార జను-లందరకు
సత్య సువార్తను జాటించుటకై
సతతము దిరిగెడు సద్భక్తులకు
||సంతోషముతో||

వేద వాక్యమును వేరు వేరు గ్రా
మాదుల నుండెడు బాలురకు
సాధులు ప్రభుని సు-బోధలు నేర్పెడి
సజ్జన క్రైస్తవోపాధ్యాయులకు
||సంతోషముతో||

దిక్కెవ్వరు లేకుండెడి దీనుల
తక్కువ లన్నిటి దీర్చుటకై
నిక్కపు రక్షణ – నిద్ధరలో నలు
ప్రక్కలలో బ్రక-టించుట కొరకై
||సంతోషముతో||

ఇయ్యండీ మీ కీయం బడు నని
యియ్యంగల ప్రభు యే-సనెను
ఇయ్యది మరువక మదిని నుంచుకొని
యియ్యవలెను మన యీవుల నికను
||సంతోషముతో||

భక్తి గలిగి ప్రభు పని కిచ్చుఁట బహు
యుక్త మటంచు ను-దారతతో
శక్తి కొలది మన భుక్తి నుండి యా
శక్తితో నిరతము నియ్య వలెను
||సంతోషముతో||


`
  const englishLyrics = `Santhoshamutho Nichchedu Vaarini
Nentho Devudu Preminchen
Vinthaga Valasina-danthayu Nosangunu
Vinaya Manasugala Vishwaasulakunu
||Santhoshamutho||

Athyaasakthitho Nadhika Prematho
Nandhakaara Janu-landaraku
Sathya Suvaarthanu Jaatinchutakai
Sathathamu Dirigedu Sadbhakthulaku
||Santhoshamutho||

Veda Vaakyamunu Veru Veru Graa
Maadula Nundedu Baaluraku
Saadhulu Prabhuni Su-bodhalu Nerpedi
Sajjana Kraisthavopaadhyaayulaku
||Santhoshamutho||

Dikkevvaru Lekundedi Deenula
Thakkuva Lanniti Deerchutakai
Nikkapu Rakshana – Niddharalo Nalu
Prakkalalo Braka-tinchuta Korakai
||Santhoshamutho||

Iyyandee Mee Keeyam Badu Nani
Yiyyamgala Prabhu Ye-sanenu
Iyyadi Maruvaka Madini Nunchukoni
Yiyyavalenu Mana Yeevula Nikanu
||Santhoshamutho||

Bhakthi Galigi Prabhu Pani Kichchuta Bahu
Yuktha Matanchu Nu-daarathatho
Shakthi Koladi Mana Bhukthi Nundi Yaa
Sakthitho Nirathamu Niyya Valenu
||Santhoshamutho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Santhoshamutho Nichchedu Vaarini."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Santhoshamutho Nichchedu Vaarini."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
