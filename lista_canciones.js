// Catálogo de cantos del ministerio. Hecho por Muse.
// Cada ministerio carga aquí SU repertorio: el modelo se entrega sin cantos
// de terceros. Formato: acordes entre [corchetes] antes de la palabra,
// indicaciones entre {llaves} en su propia línea, {bold}...{/bold} para coros.
// último id:2
const canciones = [
  {
    id: 1,
    titulo: "CANTO DE EJEMPLO (BORRAR)",
    autor: "Ejemplo",
    categoria: "entrada",
    tonoOriginal: "G",
    letra: `
{Intro: G - C - D}
{coro}
{bold}
[G]Este es un canto de e[C]jemplo,
[D]para probar el canto[G]ral.
{/bold}
[Em]Cambia esta letra [C]por la tuya
[D]y el acorde se transpon[G]drá.
`
  },
  {
    id: 2,
    titulo: "SEGUNDO EJEMPLO (BORRAR)",
    autor: "Ejemplo",
    categoria: "salida, alabanza",
    tonoOriginal: "D (capo 2)",
    letra: `
[D]Otro ejemplo [A]breve,
[Bm]con capo y [G]categorías.
`
  }
//realocar a partir de aquí
];
