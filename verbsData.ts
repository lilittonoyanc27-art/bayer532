export interface Verb {
  id: number;
  verb: string;
  translation: string;
  sentence: string;
  sentenceTr: string;
  category: string;
}

export interface OddWordQuestion {
  id: number;
  words: string[];
  oddWord: string;
  explanation: string;
}

export interface FillBlankQuestion {
  id: number;
  sentence: string;
  options: string[];
  correct: string;
  translation: string;
  explanation: string;
}

export interface ArrangeQuestion {
  id: number;
  mixed: string[];
  correct: string;
  translation: string;
}

export interface ConjugationQuestion {
  id: number;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

export interface DialogueQuestion {
  id: number;
  characterA: string;
  textA: string;
  translationA: string;
  characterB: string;
  textB: string; // contains ______
  options: string[];
  correct: string;
  translationBFull: string; // Carlos: Ես սովորում եմ իսպաներեն
}

export interface MillionaireQuestion {
  level: number;
  value: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const spanishVerbs: Verb[] = [
  { id: 1, verb: "hablar", translation: "խոսել", sentence: "Yo hablo español.", sentenceTr: "Ես խոսում եմ իսպաներեն։", category: "Հաղորդակցություն" },
  { id: 2, verb: "comer", translation: "ուտել", sentence: "Nosotros comemos una paella.", sentenceTr: "Մենք պայելյա ենք ուտում։", category: "Սնունդ և ըմպելիք" },
  { id: 3, verb: "beber", translation: "խմել", sentence: "Ellos beben agua fría.", sentenceTr: "Նրանք սառը ջուր են խմում։", category: "Սնունդ և ըմպելիք" },
  { id: 4, verb: "vivir", translation: "ապրել", sentence: "Yo vivo en Madrid.", sentenceTr: "Ես ապրում եմ Մադրիդում։", category: "Կենցաղ" },
  { id: 5, verb: "trabajar", translation: "աշխատել", sentence: "Mi padre trabaja en una oficina.", sentenceTr: "Հայրս աշխատում է գրասենյակում։", category: "Աշխատանք" },
  { id: 6, verb: "estudiar", translation: "սովորել", sentence: "Tú estudias mucho para el examen.", sentenceTr: "Դու շատ ես սովորում քննության համար։", category: "Ուսում" },
  { id: 7, verb: "leer", translation: "կարդալ", sentence: "María lee un libro interesante.", sentenceTr: "Մարիան հետաքրքիր գիրք է կարդում։", category: "Ուսում" },
  { id: 8, verb: "escribir", translation: "գրել", sentence: "Nosotros escribimos una carta.", sentenceTr: "Մենք նամակ ենք գրում։", category: "Ուսում" },
  { id: 9, verb: "escuchar", translation: "լսել", sentence: "Yo escucho música española.", sentenceTr: "Ես իսպանական երաժշտություն եմ լսում։", category: "Ընկալում" },
  { id: 10, verb: "mirar", translation: "նայել", sentence: "Nosotros miramos las fotos del viaje.", sentenceTr: "Մենք նայում ենք ճանապարհորդության նկարները։", category: "Ընկալում" },
  { id: 11, verb: "ver", translation: "տեսնել", sentence: "Yo veo una película en la televisión.", sentenceTr: "Ես հեռուստացույցով ֆիլմ եմ տեսնում (դիտում)։", category: "Ընկալում" },
  { id: 12, verb: "abrir", translation: "բացել", sentence: "Él abre la ventana de la habitación.", sentenceTr: "Նա բացում է սենյակի պատուհանը։", category: "Գործողություն" },
  { id: 13, verb: "cerrar", translation: "փակել", sentence: "Ella cierra la puerta con llave.", sentenceTr: "Նա բանալիով փակում է դուռը։", category: "Գործողություն" },
  { id: 14, verb: "entrar", translation: "մտնել", sentence: "Nosotros entramos en la clase de español.", sentenceTr: "Մենք մտնում ենք իսպաներենի դասարան։", category: "Շարժում" },
  { id: 15, verb: "salir", translation: "դուրս գալ", sentence: "Los estudiantes salen de la escuela a las dos.", sentenceTr: "Աշակերտները դպրոցից դուրս են գալիս ժամը երկուսին։", category: "Շարժում" },
  { id: 16, verb: "llegar", translation: "հասնել", sentence: "El tren llega a la estación a tiempo.", sentenceTr: "Գնացքը ժամանակին հասնում է կայարան։", category: "Շարժում" },
  { id: 17, verb: "volver", translation: "վերադառնալ", sentence: "Yo vuelvo a casa por la tarde.", sentenceTr: "Ես կեսօրից հետո վերադառնում եմ տուն։", category: "Շարժում" },
  { id: 18, verb: "caminar", translation: "քայլել", sentence: "Nosotros caminamos por el parque.", sentenceTr: "Մենք քայլում ենք այգով։", category: "Շարժում" },
  { id: 19, verb: "correr", translation: "վազել", sentence: "Él corre por la mañana.", sentenceTr: "Նա վազում է առավոտյան։", category: "Շարժում" },
  { id: 20, verb: "viajar", translation: "ճանապարհորդել", sentence: "Mis tíos viajan a Barcelona en avión.", sentenceTr: "Հորեղբայրներս ինքնաթիռով ճանապարհորդում են Բարսելոնա։", category: "Շարժում" },
  { id: 21, verb: "comprar", translation: "գնել", sentence: "Ella compra manzanas rojas en el mercado.", sentenceTr: "Նա շուկայից կարմիր խնձորներ է գնում։", category: "Առևտուր" },
  { id: 22, verb: "vender", translation: "վաճառել", sentence: "Ellos venden ropa de invierno.", sentenceTr: "Նրանք ձմեռային հագուստ են վաճառում։", category: "Առևտուր" },
  { id: 23, verb: "pagar", translation: "վճարել", sentence: "Yo pago la cuenta en el restaurante.", sentenceTr: "Ես վճարում եմ հաշիվը ռեստորանում։", category: "Առևտուր" },
  { id: 24, verb: "pedir", translation: "խնդրել / պատվիրել", sentence: "Yo pido un café con leche.", sentenceTr: "Ես սուրճ եմ պատվիրում կաթով։", category: "Առևտուր" },
  { id: 25, verb: "dar", translation: "տալ", sentence: "Tú das un regalo a tu hermana.", sentenceTr: "Դու նվեր ես տալիս քրոջդ։", category: "Գործողություն" },
  { id: 26, verb: "tomar", translation: "վերցնել / խմել", sentence: "Él toma un té caliente.", sentenceTr: "Նա տաք թեյ է խմում։", category: "Սնունդ և ըմպելիք" },
  { id: 27, verb: "llevar", translation: "տանել / կրել", sentence: "Nosotros llevamos las maletas al hotel.", sentenceTr: "Մենք ճամպրուկները տանում ենք հյուրանոց։", category: "Գործողություն" },
  { id: 28, verb: "traer", translation: "բերել", sentence: "El camarero trae la comida rápido.", sentenceTr: "Մատուցողը արագ բերում է ուտելիքը։", category: "Գործողություն" },
  { id: 29, verb: "buscar", translation: "փնտրել", sentence: "Yo busco mis llaves por toda la casa.", sentenceTr: "Ես փնտրում եմ իմ բանալիները ամբողջ տանը։", category: "Գործողություն" },
  { id: 30, verb: "encontrar", translation: "գտնել", sentence: "Por fin encuentro el libro perdido.", sentenceTr: "Վերջապես գտնում եմ կորած գիրքը։", category: "Գործողություն" },
  { id: 31, verb: "esperar", translation: "սպասել", sentence: "Nosotros esperamos el autobús en la parada.", sentenceTr: "Մենք սպասում ենք ավտոբուսին կանգառում։", category: "Կենցաղ" },
  { id: 32, verb: "ayudar", translation: "օգնել", sentence: "Tú ayudas a tu abuela en la cocina.", sentenceTr: "Դու օգնում ես տատիկիդ խոհանոցում։", category: "Գործողություն" },
  { id: 33, verb: "llamar", translation: "զանգահարել / կոչել", sentence: "Ella llama a su amiga por teléfono.", sentenceTr: "Նա հեռախոսով զանգահարում է իր ընկերուհուն։", category: "Հաղորդակցություն" },
  { id: 34, verb: "preguntar", translation: "հարցնել", sentence: "El alumno pregunta al profesor.", sentenceTr: "Աշակերտը հարցնում է ուսուցչին։", category: "Հաղորդակցություն" },
  { id: 35, verb: "responder", translation: "պատասխանել", sentence: "Yo respondo a todas las preguntas.", sentenceTr: "Ես պատասխանում եմ բոլոր հարցերին։", category: "Հաղորդակցություն" },
  { id: 36, verb: "conocer", translation: "ճանաչել / ծանոթանալ", sentence: "Nosotros conocemos Madrid muy bien.", sentenceTr: "Մենք շատ լավ ճանաչում ենք (գիտենք) Մադրիդը։", category: "Ընկալում" },
  { id: 37, verb: "saber", translation: "իմանալ", sentence: "Yo sé hablar español un poco.", sentenceTr: "Ես գիտեմ (կարողանում եմ) մի փոքր իսպաներեն խոսել։", category: "Ուսում" },
  { id: 38, verb: "pensar", translation: "մտածել", sentence: "Yo pienso en mi futuro profesional.", sentenceTr: "Ես մտածում եմ իմ επαγγελμαային ապագայի մասին։", category: "Ուսում" },
  { id: 39, verb: "entender", translation: "հասկանալ", sentence: "Tú entiendes la explicación del maestro.", sentenceTr: "Դու հասկանում ես ուսուցչի բացատրությունը։", category: "Ուսում" },
  { id: 40, verb: "aprender", translation: "սովորել", sentence: "Nosotros aprendemos verbos nuevos hoy.", sentenceTr: "Մենք այսօր նոր բայեր ենք սովորում։", category: "Ուսում" },
  { id: 41, verb: "enseñar", translation: "սովորեցնել / ցույց տալ", sentence: "El profesor enseña geografía.", sentenceTr: "Ուսուցիչը աշխարհագրություն է սովորեցնում։", category: "Ուսում" },
  { id: 42, verb: "querer", translation: "ցանկանալ / սիրել", sentence: "Yo quiero viajar a España este verano.", sentenceTr: "Ես ցանկանում եմ այս ամառ ճանապարհորդել Իսպանիա։", category: "Գործողություն" },
  { id: 43, verb: "necesitar", translation: "կարիք ունենալ", sentence: "Nosotros necesitamos comprar comida.", sentenceTr: "Մենք կարիք ունենք սնունդ գնելու։", category: "Գործողություն" },
  { id: 44, verb: "poder", translation: "կարողանալ", sentence: "Tú puedes hacerlo muy bien.", sentenceTr: "Դու կարող ես դա շատ լավ անել։", category: "Գործողություն" },
  { id: 45, verb: "tener", translation: "ունենալ", sentence: "Yo tengo una familia muy grande.", sentenceTr: "Ես շատ մեծ ընտանիք ունեմ։", category: "Գործողություն" },
  { id: 46, verb: "hacer", translation: "անել", sentence: "Él hace los deberes por la tarde.", sentenceTr: "Նա կատարում է տնային առաջադրանքները կեսօրից հետո։", category: "Գործողություն" },
  { id: 47, verb: "jugar", translation: "խաղալ", sentence: "Los niños juegan al fútbol en el patio.", sentenceTr: "Երեխաները բակում ֆուտբոլ են խաղում։", category: "Կենցաղ" },
  { id: 48, verb: "dormir", translation: "քնել", sentence: "Yo duermo ocho horas diarias.", sentenceTr: "Ես օրական ութ ժամ եմ քնում։", category: "Կենցաղ" },
  { id: 49, verb: "levantarse", translation: "վեր կենալ", sentence: "Nosotros nos levantamos temprano.", sentenceTr: "Մենք վաղ ենք վեր կենում։", category: "Կենցաղ" },
  { id: 50, verb: "sentarse", translation: "նստել", sentence: "Él se sienta en la silla cómoda.", sentenceTr: "Նա նստում է հարմարավետ աթոռին։", category: "Կենցաղ" }
];

export const oddWordQuestions: OddWordQuestion[] = [
  {
    id: 1,
    words: ["comer", "beber", "cocinar", "correr"],
    oddWord: "correr",
    explanation: "«correr»-ը նշանակում է «վազել» (ֆիզիկական ակտիվություն/շարժում)։ Մյուս բառերը՝ «comer» (ուտել), «beber» (խմել) և «cocinar» (եփել) կապված են սննդի հետ։"
  },
  {
    id: 2,
    words: ["estudiar", "aprender", "dormir", "leer"],
    oddWord: "dormir",
    explanation: "«dormir»-ը նշանակում է «քնել» (հանգիստ/կենցաղ)։ Մյուս բոլոր բառերը՝ «estudiar» (սովորել), «aprender» (սովորել/յուրացնել) և «leer» (կարդալ) կապված են ուսման և մտավոր գործունեության հետ։"
  },
  {
    id: 3,
    words: ["comprar", "vender", "pagar", "caminar"],
    oddWord: "caminar",
    explanation: "«caminar»-ը նշանակում է «քայլել» (շարժում)։ Մյուս բառերը՝ «comprar» (գնել), «vender» (վաճառել) և «pagar» (վճարել) կապված են առևտրի և գումարային գործարքների հետ։"
  },
  {
    id: 4,
    words: ["hablar", "escribir", "escuchar", "viajar"],
    oddWord: "viajar",
    explanation: "«viajar»-ը նշանակում է «ճանապարհորդել»։ Մյուս երեք բայերը՝ «hablar» (խոսել), «escribir» (գրել) և «escuchar» (լսել) լեզվական հաղորդակցման հիմնական միջոցներն են։"
  },
  {
    id: 5,
    words: ["viajar", "correr", "caminar", "abrir"],
    oddWord: "abrir",
    explanation: "«abrir»-ը նշանակում է «բացել»։ Մնացած երեք բայերը՝ «viajar» (ճանապարհորդել), «correr» (վազել) և «caminar» (քայլել) բնութագրում են տեղաշարժում տարածության մեջ։"
  },
  {
    id: 6,
    words: ["preguntar", "responder", "llamar", "cerrar"],
    oddWord: "cerrar",
    explanation: "«cerrar»-ը նշանակում է «փակել»։ Մյուս երեք բառերը՝ «preguntar» (հարցնել), «responder» (պատասխանել) և «llamar» (զանգահարել/կոչել) կապված են երկխոսության և հաղորդակցության հետ։"
  },
  {
    id: 7,
    words: ["ver", "mirar", "escuchar", "vender"],
    oddWord: "vender",
    explanation: "«vender»-ը նշանակում է «վաճառել» (առևտուր)։ «ver» (տեսնել), «mirar» (նայել) և «escuchar» (լսել) բառերը զգայական ընկալման բայեր են։"
  },
  {
    id: 8,
    words: ["dormir", "levantarse", "sentarse", "enseñar"],
    oddWord: "enseñar",
    explanation: "«enseñar»-ը նշանակում է «սովորեցնել» կամ «ցույց տալ» (ուսում)։ Մյուս երեք բայերը՝ «dormir» (քնել), «levantarse» (վեր կենալ) և «sentarse» (նստել) անձնական ֆիզիկական վիճակի և օրվա ռեժիմի բայեր են։"
  }
];

export const fillBlankQuestions: FillBlankQuestion[] = [
  {
    id: 1,
    sentence: "Yo ______ un libro interesante.",
    options: ["como", "leo", "bebo", "corro"],
    correct: "leo",
    translation: "Ես հետաքրքիր գիրք եմ կարդում։",
    explanation: "«leo»-ն «leer» (կարդալ) բայի ներկա ժամանակի եզակի առաջին դեմքն է (Yo)։ Մյուս տարբերակներն են՝ como (ուտում եմ), bebo (խմում եմ), corro (վազում եմ)։"
  },
  {
    id: 2,
    sentence: "Nosotros ______ en Madrid.",
    options: ["vivimos", "viven", "vivo", "vivís"],
    correct: "vivimos",
    translation: "Մենք ապրում ենք Մադրիդում։",
    explanation: "«vivimos»-ը «vivir» (ապրել) բայի ներկա ժամանակի հոգնակի առաջին դեմքն է (Nosotros)։"
  },
  {
    id: 3,
    sentence: "Ellos ______ agua fresca.",
    options: ["comen", "beben", "abren", "escriben"],
    correct: "beben",
    translation: "Նրանք թարմ ջուր են խմում։",
    explanation: "«beben»-ը «beber» (խմել) բայի համապատասխան ձևն է «ellos» (նրանք) դերանվան համար։"
  },
  {
    id: 4,
    sentence: "Tú ______ español muy bien.",
    options: ["hablo", "habla", "hablas", "hablan"],
    correct: "hablas",
    translation: "Դու շատ լավ ես խոսում իսպաներեն։",
    explanation: "«hablas»-ը «hablar» (խոսել) բայի ներկա ժամանակի եզակի երկրորդ դեմքն է (Tú - դու)։"
  },
  {
    id: 5,
    sentence: "Mi madre ______ en un hospital.",
    options: ["trabaja", "trabajo", "trabajas", "trabajamos"],
    correct: "trabaja",
    translation: "Մայրս աշխատում է հիվանդանոցում։",
    explanation: "«trabaja»-ն «trabajar» (աշխատել) բայի եզակի երրորդ դեմքն է (él/ella - նա)։"
  },
  {
    id: 6,
    sentence: "Yo ______ por la mañana en el parque.",
    options: ["corro", "corres", "corren", "corremos"],
    correct: "corro",
    translation: "Ես առավոտյան վազում եմ այգում։",
    explanation: "«corro»-ն «correr» (վազել) բայի եզակի առաջին դեմքն է (Yo)։"
  },
  {
    id: 7,
    sentence: "Nosotros ______ una carta a nuestros abuelos.",
    options: ["leemos", "escribimos", "abrimos", "cerramos"],
    correct: "escribimos",
    translation: "Մենք նամակ ենք գրում մեր տատիկ-պապիկներին։",
    explanation: "«escribimos»-ը «escribir» (գրել) բայի համապատասխան ձևն է (Nosotros) դերանվան համար։"
  },
  {
    id: 8,
    sentence: "Lucía ______ música clásica para relajarse.",
    options: ["mira", "escucha", "habla", "viaja"],
    correct: "escucha",
    translation: "Լուսիան դասական երաժշտություն է լսում հանգստանալու համար։",
    explanation: "«escucha»-ն «escuchar» (լսել) բայի ձևն է Lucía-ի (նա) համար։"
  }
];

export const arrangeQuestions: ArrangeQuestion[] = [
  {
    id: 1,
    mixed: ["música", "escucha", "Lucía"],
    correct: "Lucía escucha música",
    translation: "Լուսիան երաժշտություն է լսում։"
  },
  {
    id: 2,
    mixed: ["un", "libro", "leo", "Yo"],
    correct: "Yo leo un libro",
    translation: "Ես գիրք եմ կարդում։"
  },
  {
    id: 3,
    mixed: ["en", "Madrid", "vivimos", "Nosotros"],
    correct: "Nosotros vivimos en Madrid",
    translation: "Մենք ապրում ենք Մադրիդում։"
  },
  {
    id: 4,
    mixed: ["agua", "beben", "Ellos", "fría"],
    correct: "Ellos beben agua fría",
    translation: "Նրանք սառը ջուր են խմում։"
  },
  {
    id: 5,
    mixed: ["manzanas", "compra", "María", "rojas"],
    correct: "María compra manzanas rojas",
    translation: "Մարիան կարմիր խնձորներ է գնում։"
  },
  {
    id: 6,
    mixed: ["por", "caminan", "parque", "el", "Ellos"],
    correct: "Ellos caminan por el parque",
    translation: "Նրանք քայլում են այգով։"
  },
  {
    id: 7,
    mixed: ["español", "estudias", "mucho", "Tú"],
    correct: "Tú estudias mucho español",
    translation: "Դու շատ ես սովորում իսպաներեն։"
  }
];

export const conjugationQuestions: ConjugationQuestion[] = [
  {
    id: 1,
    prompt: "Yo ______ español. (hablar)",
    options: ["hablas", "habla", "hablo", "hablamos"],
    correct: "hablo",
    explanation: "«hablar» (խոսել) կանոնավոր բայի Yo-ի ձևն է «hablo»։"
  },
  {
    id: 2,
    prompt: "Tú ______ una casa grande. (tener - irregular)",
    options: ["tienes", "tengo", "tiene", "tenemos"],
    correct: "tienes",
    explanation: "«tener» (ունենալ) անկանոն բայի Tú-ի ձևն է «tienes» (արմատի e->ie փոփոխությամբ)։"
  },
  {
    id: 3,
    prompt: "Él ______ los deberes. (hacer - irregular)",
    options: ["hace", "hago", "haces", "hacen"],
    correct: "hace",
    explanation: "«hacer» (անել) բայի եզակի երրորդ դեմքն է «hace»։ (Առաջին դեմքը Yo hago է)։"
  },
  {
    id: 4,
    prompt: "Nosotros ______ jugar al fútbol. (poder - irregular)",
    options: ["puedo", "pueden", "podemos", "puedes"],
    correct: "podemos",
    explanation: "«poder» (կարողանալ) բայի հոգնակի առաջին դեմքում (Nosotros) արմատի o->ue փոփոխությունը տեղի չի ունենում, ուստի ճիշտ է «podemos»։"
  },
  {
    id: 5,
    prompt: "Ellos ______ un helado. (querer - irregular)",
    options: ["quiero", "quiere", "queremos", "quieren"],
    correct: "quieren",
    explanation: "«querer» (ցանկանալ) բայի Ellos-ի ձևն է «quieren» (արմատի e->ie փոփոխությամբ)։"
  },
  {
    id: 6,
    prompt: "Vosotros ______ en el sofá. (sentarse - pronominal)",
    options: ["os sentáis", "se sientan", "nos sentamos", "te sientas"],
    correct: "os sentáis",
    explanation: "«sentarse» (նստել) անդրադարձ բայի Vosotros-ի ձևն է «os sentáis»։"
  },
  {
    id: 7,
    prompt: "Yo ______ ocho horas por la noche. (dormir - irregular)",
    options: ["duermo", "duermes", "dormimos", "duermen"],
    correct: "duermo",
    explanation: "«dormir» (քնել) անկանոն բայի Yo-ի ձևն է «duermo» (արմատի o->ue փոփոխությամբ)։"
  },
  {
    id: 8,
    prompt: "Ella ______ un favor especial. (pedir - irregular)",
    options: ["pido", "pedimos", "pide", "piden"],
    correct: "pide",
    explanation: "«pedir» (խնդրել/պատվիրել) բայի Ella-ի ձևն է «pide» (արմատի e->i փոփոխությամբ)։"
  },
  {
    id: 9,
    prompt: "Nosotros ______ temprano por la mañana. (levantarse)",
    options: ["nos levantamos", "se levantan", "me levanto", "os levantáis"],
    correct: "nos levantamos",
    explanation: "«levantarse» (վեր կենալ) անդրադարձ բայի Nosotros-ի ձևն է «nos levantamos»։"
  }
];

export const dialogueQuestions: DialogueQuestion[] = [
  {
    id: 1,
    characterA: "Lucía",
    textA: "¿Qué haces por la tarde?",
    translationA: "Ի՞նչ ես անում կեսօրից հետո:",
    characterB: "Carlos",
    textB: "Yo ______ español.",
    options: ["estudio", "como", "duermo", "vendo"],
    correct: "estudio",
    translationBFull: "Կառլոս. Ես իսպաներեն եմ սովորում:"
  },
  {
    id: 2,
    characterA: "Lucía",
    textA: "¿Dónde viven tus abuelos ahora?",
    translationA: "Որտե՞ղ են հիմա ապրում քո տատիկն ու պապիկը:",
    characterB: "Carlos",
    textB: "Ellos ______ en Barcelona.",
    options: ["beben", "escriben", "viven", "viajan"],
    correct: "viven",
    translationBFull: "Կառլոս. Նրանք ապրում են Բարսելոնայում:"
  },
  {
    id: 3,
    characterA: "Lucía",
    textA: "Tengo mucha sed después de correr.",
    translationA: "Վազելուց հետո շատ ծարավ եմ:",
    characterB: "Carlos",
    textB: "Toma, ¿quieres ______ este vaso de agua?",
    options: ["beber", "comer", "abrir", "vender"],
    correct: "beber",
    translationBFull: "Կառլոս. Վերցրո՛ւ, ուզո՞ւմ ես խմել այս բաժակ ջուրը:"
  },
  {
    id: 4,
    characterA: "Lucía",
    textA: "¿A qué hora te acuestas por la noche?",
    translationA: "Ժամը քանիսի՞ն ես պառկում քնելու գիշերը:",
    characterB: "Carlos",
    textB: "Normalmente yo ______ a las diez de la noche.",
    options: ["duermo", "cierro", "como", "pago"],
    correct: "duermo",
    translationBFull: "Կառլոս. Սովորաբար ես քնում եմ գիշերը ժամը տասին:"
  }
];

export const millionaireQuestions: MillionaireQuestion[] = [
  {
    level: 1,
    value: "1,000 ֏",
    question: "Ո՞րն է «hablar» բայի հայերեն թարգմանությունը։",
    options: ["գրել", "խոսել", "լսել", "նայել"],
    correctIndex: 1,
    explanation: "«hablar» նշանակում է «խոսել»։"
  },
  {
    level: 2,
    value: "2,000 ֏",
    question: "Ընտրեք «ուտել» բայի ճիշտ թարգմանությունը իսպաներենով։",
    options: ["beber", "vivir", "comer", "tomar"],
    correctIndex: 2,
    explanation: "«comer» նշանակում է «ուտել»։"
  },
  {
    level: 3,
    value: "5,000 ֏",
    question: "Ի՞նչ է նշանակում «escribir» բայը։",
    options: ["կարդալ", "լսել", "գրել", "տեսնել"],
    correctIndex: 2,
    explanation: "«escribir» նշանակում է «գրել»։"
  },
  {
    level: 4,
    value: "10,000 ֏",
    question: "Ինչպե՞ս կլինի «Ես ապրում եմ» իսպաներենով (vivir բայից)։",
    options: ["vives", "vive", "vivimos", "vivo"],
    correctIndex: 3,
    explanation: "«vivir» բայի առաջին դեմքի (Yo) ձևն է «vivo»։"
  },
  {
    level: 5,
    value: "20,000 ֏",
    question: "Ո՞րն է «հասնել» բայի ճիշտ թարգմանությունը։",
    options: ["llegar", "llevar", "llamar", "traer"],
    correctIndex: 0,
    explanation: "«llegar» նշանակում է «հասնել», իսկ «llevar»՝ տանել, «llamar»՝ զանգել, «traer»՝ բերել։"
  },
  {
    level: 6,
    value: "40,000 ֏",
    question: "Ի՞նչ է նշանակում «querer» բայը։",
    options: ["ցանկանալ / սիրել", "իմանալ", "կարողանալ", "մտածել"],
    correctIndex: 0,
    explanation: "«querer» նշանակում է «ցանկանալ / սիրել»։"
  },
  {
    level: 7,
    value: "80,000 ֏",
    question: "Ո՞րն է «poder» բայի ճիշտ ձևը «nosotros» (մենք) դերանվան համար։",
    options: ["puedo", "podemos", "pueden", "puedes"],
    correctIndex: 1,
    explanation: "«poder» բայը Nosotros-ում պահպանում է իր հիմքը՝ «podemos»։"
  },
  {
    level: 8,
    value: "150,000 ֏",
    question: "Ի՞նչ է նշանակում «entender» բայը։",
    options: ["սովորեցնել", "մտածել", "հասկանալ", "սպասել"],
    correctIndex: 2,
    explanation: "«entender» նշանակում է «հասկանալ»։"
  },
  {
    level: 9,
    value: "250,000 ֏",
    question: "Ո՞րն է «hacer» բայի Yo (ես) դեմքի անկանոն ձևը ներկա ժամանակում։",
    options: ["haco", "hago", "haces", "hace"],
    correctIndex: 1,
    explanation: "«hacer» բայի առաջին դեմքը ներկա ժամանակում անկանոն է՝ «hago»։"
  },
  {
    level: 10,
    value: "500,000 ֏",
    question: "Ի՞նչ է նշանակում «traer» բայը։",
    options: ["տանել", "բերել", "վերցնել", "գտնել"],
    correctIndex: 1,
    explanation: "«traer» նշանակում է «բերել»։"
  },
  {
    level: 11,
    value: "1,000,000 ֏",
    question: "Ո՞րն է «conocer» բայի Yo (ես) դեմքի ներկա ժամանակի ճիշտ ձևը։",
    options: ["conozco", "conoco", "conoces", "conosco"],
    correctIndex: 0,
    explanation: "«conocer» բայի առաջին դեմքի (Yo) ներկա ժամանակի ձևն է «conozco»։"
  },
  {
    level: 12,
    value: "2,000,000 ֏",
    question: "Ի՞նչ է նշանակում «enseñar» բայը։",
    options: ["սովորել", "մտածել", "սովորեցնել / ցույց տալ", "խնդրել"],
    correctIndex: 2,
    explanation: "«enseñar» նշանակում է «սովորեցնել» կամ «ցույց տալ»։"
  },
  {
    level: 13,
    value: "4,000,000 ֏",
    question: "Ինչպե՞ս կլինի «sentarse» (նստել) անդրադարձ բայի «tú» (դու) դեմքի ձևը։",
    options: ["te sientas", "me siento", "se sienta", "os sentáis"],
    correctIndex: 0,
    explanation: "«sentarse» բայի երկրորդ դեմքն է «te sientas»։"
  },
  {
    level: 14,
    value: "8,000,000 ֏",
    question: "Ո՞րն է «pedir» (խնդրել/պատվիրել) բայի ճիշտ спряжение-ն «ellos» (նրանք) դերանվան համար։",
    options: ["pedimos", "piden", "pide", "pides"],
    correctIndex: 1,
    explanation: "«pedir» բայում տեղի է ունենում e->i փոփոխություն՝ «piden»։"
  },
  {
    level: 15,
    value: "15,000,000 ֏",
    question: "Ո՞րն է «volver» (վերադառնալ) բայի «vosotros» (դուք) ձևը ներկա ժամանակում։",
    options: ["volvéis", "vuelven", "volvemos", "vuelveis"],
    correctIndex: 0,
    explanation: "«volver» բայի vosotros ձևն է «volvéis» (առանց o->ue փոփոխության, շեշտով)։"
  }
];
