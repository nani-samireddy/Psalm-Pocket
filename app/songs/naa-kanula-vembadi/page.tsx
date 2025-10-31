import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Kanula Vembadi."
}

export default function SongPage() {
  const teluguTitle = "నా కనుల వెంబడి"
  const englishTitle = "Naa Kanula Vembadi."
  const teluguLyrics = `నా కనుల వెంబడి కన్నీరు రానీయక
నా ముఖములో దుఖమే ఉండనీయక
చిరునవ్వుతో నింపినా యేసయ్యా (2)
ఆరాధనా ఆరాధనా నీకే (4)
||నా కనుల||

అవమానాలను ఆశీర్వాదముగా
నిందలన్నిటిని దీవెనలుగా మార్చి (2)
నేను వేసే ప్రతి అడుగులో నీవే నా దీపమై (2)
||చిరునవ్వుతో||

సంతృప్తి లేని నా జీవితములో
సమృద్ధినిచ్చి ఘనపరచినావు (2)
నా మురికి జీవితాన్ని ముత్యముగా మార్చి (2)
||చిరునవ్వుతో||


`
  const englishLyrics = `Naa Kanula Vembadi Kanneeru Raaneeyaka
Naa Mukhamulo Dukhame Undaneeyaka
Chirunavvutho Nimpinaa Yesayyaa (2)
Aaraadhanaa Aaraadhanaa Neeke (4)
||Naa Kanula||

Avamaanaalanu Aasheervaadamugaa
Nindalannitini Deevenalugaa Maarchi (2)
Nenu Vese Prathi Adugulo Neeve Naa Deepamai (2)
||Chirunavvutho||

Samthrupthi Leni Naa Jeevithamulo
Samrudhdhinichchi Ghanaparachinaavu (2)
Naa Muriki Jeevithaanni Muthyamugaa Maarchi (2)
||Chirunavvutho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Kanula Vembadi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Kanula Vembadi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
