export const story = {
  pageTitle: 'Para Kelly · Con cariño, Josué',
  invitationTitle: 'Tengo algo bonito para ti',
  invitationText: 'Un pequeño detalle para regalarte una sonrisa',
  music: '/music.wav',
  welcome: 'Para ti, cariño. 🤍',
  subtitle: 'Hoy simplemente quise hacer algo bonito para ti',
  intro: '¿Sabes algo?',
  thought: 'Hay personas que, sin darse cuenta, hacen más bonitos nuestros días. Tú eres una de ellas',
  heading: 'Unas palabras desde el corazón',
  open: 'Toca el sobre para abrirlo',
  greeting: 'Querida Kelly:',
  letter: [
    'Me alegra mucho haberte conocido, compartir risas, conversaciones y esos pequeños momentos que guardo con cariño.',
    'Me gusta tu manera de ser y espero que nunca olvides lo valiosa que eres. Deseo que tengas días tranquilos, que disfrutes las cosas simples y que la vida te regale muchas razones para sonreír.',
    'Hoy simplemente quise tener un detalle contigo, porque me nació hacerlo.',
  ],
  letterSignature: 'Con mucho cariño, Josué.',
  gallery: 'La belleza de las cosas simples',
  captions: [
    'Que cada amanecer traiga algo bonito para ti.',
    'Que encuentres paz en las cosas simples.',
    'Que nunca dejes de soñar.',
  ],
  photoAlts: [
    'Globos sobre un valle de flores',
    'Un velero al atardecer sobre el mar',
    'Una casita iluminada bajo las estrellas',
  ],
  galleryUI: {
    empty: 'No hay ilustraciones disponibles.', enlarge: 'Ampliar ilustración',
    close: 'Cerrar', previous: 'Anterior', next: 'Siguiente', title: 'Ilustración ampliada',
  },
  reasonsTitle: 'Eso que te hace especial',
  reasons: [
    'Tu sonrisa y esa manera tan tuya de ser.',
    'La naturalidad con la que podemos conversar y compartir momentos.',
    'Esa esencia que te hace única.',
  ],
  surprise: 'También tengo flores para ti',
  flowers: 'Porque no hace falta una ocasión especial para regalarte flores',
  bouquetAlt: 'Una mano sostiene un ramo de flores rosas, marfil y lavanda con un lazo de satén',
  ending: 'Que la vida te abrace bonito',
  dedication: 'Que nunca te falten sueños, tranquilidad y motivos para sonreír',
  farewell: 'Cuídate mucho, cariño. 🤍',
  signature: 'Con cariño, Josué',
  controls: {
    audioError: 'No se pudo reproducir la música.',
    start: 'Descubrir', silent: 'Entrar sin música', next: 'Continuar',
    read: 'Leer la carta', restart: 'Volver al inicio', previous: 'Escena anterior',
    pause: 'Pausar historia', resume: 'Reanudar historia',
    mute: 'Pausar música', sound: 'Reproducir música',
    navigation: 'Escenas de la historia', scene: 'Escena',
    manual: 'Manual', auto: 'Automático', mode: 'Avance automático',
    skip: 'Mostrar todo el texto',
  },
}

export const chapters = [
  story.welcome, story.intro, story.heading, story.gallery,
  story.reasonsTitle, story.surprise, story.ending,
]

export const timing = {
  character: 35,
  beforeReveal: 5,
  readingSeconds: (characters: number) => Math.max(6, Math.ceil(characters / 15)),
}
