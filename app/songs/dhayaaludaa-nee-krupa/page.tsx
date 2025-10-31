import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Dhayaaludaa Nee Krupa."
}

export default function SongPage() {
  const teluguTitle = "దయాళుడా నీ కృప"
  const englishTitle = "Dhayaaludaa Nee Krupa."
  const teluguLyrics = `దయాళుడా నీ కృప నిత్యముండును
మహోన్నతుడా నీ కృప నిత్యముండును
నిత్యముండును నీ కృప నిత్యముండును (4)
||దయాళుడా||

ఆపదలో చిక్కినప్పుడు
ఆలోచన లేనప్పుడు (2)
అంతా శూన్యంగా మారినప్పుడు (2)
ఆవేదన మదిని నిండినప్పుడు (2)
||నిత్యముండును||

కన్నీళ్లే ఆగినప్పుడు
దరికెవ్వరు రానప్పుడు (2)
ఓదార్చే వారెవ్వరు లేనప్పుడు (2)
ఒంటరితనమే నాలో మిగిలినప్పుడు (2)
||నిత్యముండును||


`
  const englishLyrics = `Dhayaaludaa Nee Krupa Nithyamundunu
Mahonnathudaa Nee Krupa Nithyamundunu
Nithyamundunu Nee Krupa Nithyamundunu (4)
||Dhayaaludaa||

Aapadhalo Chikkinappudu
Aalochana Lenappudu (2)
Anthaa Shoonyamgaa Maarinappudu (2)
Aavedhana Madhini Nindinappudu (2)
||Nithyamundunu||

Kanneelle Aaganappudu
Dharikevvaru Raanappudu (2)
Odaarche Vaarevvaru Lenappudu (2)
Ontarithaname Naalo Migilinappudu (2)
||Nithyamundunu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Dhayaaludaa Nee Krupa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Dhayaaludaa Nee Krupa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
