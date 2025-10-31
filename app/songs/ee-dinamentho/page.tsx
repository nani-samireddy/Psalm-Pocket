import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ee Dinamentho."
}

export default function SongPage() {
  const teluguTitle = "ఈ దినమెంతో"
  const englishTitle = "Ee Dinamentho."
  const teluguLyrics = `ఈ దినమెంతో శుభ దినము
నూతన జీవితం అతి మధురం
ఆగదు కాలం మన కోసం
గతించిపోయెను చెడు కాలం
వచ్చినది వసంత కాలం
||ఈ దినమెంతో||

నీ హృదయం ఆశలమయము
కావాలి అది ప్రేమ నిండిన మందిరము (2)
యేసుని కొరకై తెరచిన హృదయం
ఆలయం అది దేవుని నిలయం
||ఈ దినమెంతో||

జీవితమే దేవుని వరము
తెలియాలి అది ముగియక ముందే రక్షణ మార్గం (2)
నూతన జీవము నింపుకొని
నిలవాలి అది క్రీస్తుకు సాక్ష్యం
||ఈ దినమెంతో||


`
  const englishLyrics = `Ee Dinamentho Shubha Dinamu
Noothana Jeevitham Athi Madhuram
Aagadu Kaalam Mana Kosam
Gathinchipoyenu Chedu Kaalam
Vachchinadi Vasantha Kaalam
||Ee Dinamentho||

Nee Hrudayam Aashalamayamu
Kaavaali Adi Prema Nindina Mandiramu (2)
Yesuni Korakai Therachina Hrudayam
Aalayam Adi Devuni Nilayam
||Ee Dinamentho||

Jeevithame Devuni Varamu
Theliyaali Adi Mugiyaka Munde Rakshana Maargam (2)
Noothana Jeevamu Nimpukoni
Nilavaali Adi Kreesthuku Saakshyam
||Ee Dinamentho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ee Dinamentho."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ee Dinamentho."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
