import { HOMENAJE_LEONARDO_URL } from "./sources";
import { em, ext, term, work, type LearnContent } from "./types";

export const euContent: LearnContent = {
  sourceLabels: {
    museoArtista: "Fundación Museo Jorge Oteiza, «El artista» (Artista), Txomin Badiolaren testua",
    museoBiografia: "Fundación Museo Jorge Oteiza, «Biografía» (Biografia)",
    guggenheimEsfera:
      "Guggenheim Bilbao, «Ensayo de desocupación de la esfera» (Esferaren desokupazioaren saiakera), hezkuntza-gida",
    guggenheimCaja:
      "Guggenheim Bilbao, «Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo» (Bi triedroen elkarketaz sortutako kutxa metafisikoa. Leonardori omenaldia), hezkuntza-gida",
    perezMoreno:
      "Pérez-Moreno, L. C. eta López-Bahut, E. (2021), «Jorge Oteiza's de-occupation: towards an ascetic space in Spanish modern architecture (1948-60)»",
    lopezBahut:
      "López-Bahut, E. (2014), Oteizaren hiriko espazio hartzaileari eta isolatzaile metafisikoari buruzko artikulua",
    accionCultural:
      "Acción Cultural Española, «Oteiza y la estatuaria de Arantzazu» (Oteiza eta Arantzazuko estatuaria)",
    esculturasPamplona: "Iruñeko Udala, «Esculturas de Pamplona» (Oteizaren fitxak)",
  },
  hub: {
    metaTitle: "Ikasi: Oteiza ulertzeko gakoak",
    metaDescription:
      "Jorge Oteizaren obra ulertzeko gidak: hutsuneaz zer esan nahi zuen (berak Propósito Esperimentala deitzen ziona), eskulturen hiztegia eta haiei lasai begiratzeko gakoak.",
    eyebrow: "Irakurketa-gidak",
    title: "Ikasi: Oteiza ulertzeko gakoak",
    intro:
      "Jorge Oteizaren obrara sartzeko ateak: askotan bere hutsunearen teoria deitzen dena ulertzeko gida bat, terminoetan gal ez zaitezen glosario bat eta haren eskulturekin Pamplonan zehar ibiltzeko ibilbide bat. Presarik gabe eta kartelek azaltzen dutena jakintzat eman gabe.",
    cards: [
      {
        key: "pillar",
        index: "01",
        title: "Jorge Oteizaren hutsunearen teoria, azalduta",
        description:
          "Zer esan nahi duen espazioa desokupatzeak, nola eboluzionatu zuen bere ikerketak, zertan desberdintzen diren kutxa hutsa eta kutxa metafisikoa, eta zergatik eman zuen amaitutzat bere eskultura-sorkuntza esperimentala 1959an.",
        cta: "Irakurri gida",
      },
      {
        key: "glossary",
        index: "02",
        title: "Oteiza ulertzeko glosarioa",
        description:
          "Hamabost termino, obra irakurtzeko jergatan galdu gabe. Sarrera bakoitzak definizio laburra, obra bat non ikusi eta iturri nagusia biltzen ditu.",
        cta: "Ikusi glosarioa",
      },
      {
        key: "route",
        index: "03",
        title: "Oteiza Iruñean: ibilbidea",
        description:
          "Sei obra aire zabalean, ordenatuta eta begiratzeko gakoekin, Nafarroako Unibertsitate Publikoko campustik Félix Huarte plazaraino.",
        cta: "Jarraitu ibilbidea",
      },
    ],
    howToTitle: "Nola erabili orri hauek",
    steps: [
      {
        title: "Hasi gidarekin",
        text: "Oteizak hutsunearekin zer bilatzen duen eta haren eskulturak nola aldatzen diren denboran zehar ulertzeko beharrezkoa den testuingurua ematen dizu.",
      },
      {
        title: "Kontsultatu glosarioa termino bat agertzen denean",
        text: "Hitz tekniko bakoitza definituta dago eta obra batekin lotuta. Gida osoa irakurri eta ahaztu zaizun terminoera itzul zaitezke.",
      },
      {
        title: "Itzuli mapara beste galdera batzuekin",
        text: "Irakurri ondoren, saiatu obra bati begira, hutsunean, planoetan eta inguruan mugitzean gertatzen denari erreparatuz.",
      },
    ],
    catalogCta: "Ikusi katalogoa",
    mapCta: "Itzuli mapara",
    note: "Orri hauek gaztelaniaz, ingelesez eta euskaraz daude eskuragarri.",
  },
  pillar: {
    metaTitle: "Oteizaren hutsunearen teoria, azalduta",
    metaDescription:
      "Zer esan nahi duen espazioa desokupatzeak, zertan desberdintzen diren kutxa hutsa eta kutxa metafisikoa eta zergatik utzi zuen Oteizak eskultura 1959an.",
    breadcrumbLabel: "Hutsunearen teoria",
    eyebrow: "Ikasi · Hutsunearen teoria",
    title: "Jorge Oteizaren hutsunearen teoria, azalduta",
    metaLine: "Irakurketa-gida · 9 minutu · 2026ko abenduaren 27an argitaratua",
    intro:
      "Jorge Oteiza (Orio, 1908 - Donostia, 2003) XX. mendeko espainiar arteko eskultore funtsezkoenetako bat da. Bere obra hitzetara eramatea zaila den ideia baten inguruan dabil: espazioa desokupatzea. Askotan bere hutsunearen teoria deitzen dena, bere terminoetan, Propósito Esperimentala da. Gida honek azaltzen du zer esan nahi duen, nola eboluzionatu zuen bere ikerketak eta zergatik eman zuen amaitutzat bere eskultura-sorkuntza esperimentala 1959an.",
    summaryTitle: "30 segundotan",
    summary: [
      "Oteizarentzat, eskulturak ez du espazioa betetzen: desokupatu egiten du.",
      "Hutsunea ez da absentzia pasibo bat. Aktibo bihurtzen den espazio bat da, eta ikusleak osatzen du.",
      "Bere eskultura-ikerketak 1958-59an lortzen du gailurra. Ondoren bere eskultura-sorkuntza esperimentala amaitutzat eman eta teorian, poesian eta kulturan jarraitzen du lanean.",
    ],
    tocTitle: "Gida honetan",
    toc: [
      { id: "quien-fue", label: "Nor izan zen Jorge Oteiza?" },
      { id: "desocupar", label: "Zer esan nahi du espazioa desokupatzeak" },
      { id: "etapas", label: "Ikerketa baten etapak" },
      { id: "esfera-al-cubo", label: "Esferatik kubora" },
      { id: "caja-vacia-caja-metafisica", label: "Kutxa hutsa eta kutxa metafisikoa" },
      { id: "proposito-experimental", label: "Propósito Esperimentala eta amaiera" },
      { id: "como-mirar", label: "Nola begiratu Oteizaren obra bati" },
      { id: "preguntas-frecuentes", label: "Maiz egindako galderak" },
      { id: "fuentes", label: "Iturriak eta irakurketak" },
    ],
    who: {
      id: "quien-fue",
      heading: "Nor izan zen Jorge Oteiza?",
      paragraphs: [
        "Jorge Oteiza 1908an jaio zen Orion (Gipuzkoa) eta 2003an hil zen Donostian. Eskultorea, poeta eta saiakeragilea izan zen, eta XX. mendeko euskal artearen berrikuntzako figura nagusietako bat. Autodidakta gisa prestatu zen, eta denbora luzea eman zuen Hego Amerikan; han keramika eskolak eman zituen eta arteari eta gizarteari buruzko bere pentsamendua eraikitzen hasi zen.",
        "Berrogeita hamarreko hamarkadaren hasieran Arantzazuko basilika berriaren estatuaria egiteko enkargua jaso zuen, 1969ra arte, tarteka, bere gain hartu zuen proiektua. 1957an Eskulturako Sari Nagusia lortu zuen São Pauloko IV. Biurtekoan. Bi urte geroago, 1959an, bere eskultura-lana amaitua zela iragarri zuen. Erabakiak harritu egin zuen, nazioarteko aitorpen handieneko unean iritsi baitzen.",
        [
          "Ez zuen artea utzi. Saiakerak idatzi zituen, hala nola ",
          em("Quousque Tandem!"),
          " (1963), arkitektura eta zinema proiektuetan lan egin zuen, euskal bizitza kulturalean parte hartu zuen eta 1972 eta 1974 artean ",
          term("laboratorio-de-tizas", "Klera Laborategiarekin"),
          " berriro ekin zion eskultura-esperimentazioari. 2003an Alzuza (Nafarroa) herrian bere izena duen museoa inauguratu zen, Francisco Javier Sáenz de Oizak diseinatua.",
        ],
      ],
    },
    desocupar: {
      id: "desocupar",
      heading: "Zer esan nahi du espazioa desokupatzeak",
      paragraphs: [
        [
          "Eskultura tradizionala leku bat betetzen duen masa gisa ulertzen da. Oteizak planteatzen duena alderantzikatzen du: eskulturak materia eta adierazpena kendu behar ditu, geratzen den espazioa izan dadin benetako protagonista. Prozedura horri ",
          term("desocupacion-espacial"),
          " deritzo.",
        ],
        "Ez da zulo bat egitea edo bloke bat barrutik hustea, hutsik egiteko gustu hutsez. Oteizak bilatzen duen hutsunea espazio aktibo bat da, ikusleak bere presentziarekin osatzen duen lekua. Eskulturak ez du ikusi behar den guztia esaten: absentzia bat antolatzen du, begiratzen duenak zer egin izan dezan.",
        "Guggenheim Bilbaok prozesu hau Oteizak berak erabiltzen zuen irudi sinple batekin azaltzen du: hagindutako sagar bat. Haginkadaren ondoren geratzen dena ez da fruitu osatu gabe bat soilik; jada ez dagoen masa baten eta orain haren lekua hartzen duen espazioaren erregistroa da. Oteizaren eskulturan, hutsuneak antzera funtzionatzen du.",
        [
          "Hortik ideia zabalago batera pasatzen da: ",
          term("estatua-masa-energia", "estatua-masak"),
          " trans-estatuaren bidez lekua uzten dio estatua-energiari. Lehenak leku bat betetzen du; bigarrena, inguruko espazioa erlazionatzen duten unitate arin eta energia askatzen dutenekin eraikitzen da. Oteizak fisioarekin eta fusioarekin alderatzen du aldaketa hau: masa apurtzen denean, elkartzen diren unitate arinak proposatzen ditu.",
        ],
        [
          "Beraz, ",
          term("vacio"),
          " ez da beste gai bat besterik. Bere poetikaren erdigunea da, eta horregatik begiratzen zaie bere eskultura ezagunenei irekitzen diren leku gisa, eta ez objektu itxi gisa.",
        ],
      ],
    },
    etapas: {
      id: "etapas",
      heading: "Ikerketa baten etapak",
      intro:
        "Oteizaren ibilbidea ez da estiloz estiloko segida bat. Arazoen bidez aurrera egiten duen ikerketa da, atzera egiten duena eta berriro hasten dena. Hona hemen orientatzeko lagungarriak diren datak.",
      items: [
        {
          period: "1928-1940",
          title: "Lehen obrak",
          text: "Autodidakta gisa prestatzen da, eta giza figurarekin lan egiten du espresionismoaren eta primitibismoaren artean. Etapa honetakoa da Embil Pilotaria (c. 1928).",
        },
        {
          period: "1950",
          title: "Arantzazu",
          text: "Arantzazuko basilika berriaren estatuaria egiteko ardura hartzen du. Obispadoak 1954an zentsuratzen du proiektua; behin betiko instalazioa 1969ra arte atzeratzen da.",
        },
        {
          period: "1950eko hamarkada",
          title: "Familia esperimentalak",
          text: "Propósito Esperimentala garatzen du ehunka maketa eta seriekin: esferaren desokupazioa, poliedroen irekiera, eraikuntza hutsak, kutxak.",
        },
        {
          period: "1957",
          title: "São Paulo",
          text: "Eskulturako Sari Nagusia São Pauloko IV. Biurtekoan eta Propósito Esperimentala 1956-1957 txostenaren argitalpena.",
        },
        {
          period: "1958-1959",
          title: "Obra konklusiboak",
          text: "Kutxa hutsak eta kutxa metafisikoak. 1959an bere eskultura-esperimentazioa amaitutzat ematen du.",
        },
        {
          period: "1972-1974",
          title: "Klera Laborategia",
          text: "Amaitu gabeko serieetara itzultzen da eta klararekin esperimentatzen du. Hortik datoz Proposamen Dinamikoa edo Irekidurak bezalako obra berantiarrak.",
        },
        {
          period: "1980-2000",
          title: "Obra publikoa",
          text: "Bere eskultura Bilbao, Donostia, Iruñea, Gasteiz eta beste hiri batzuetako espazio publikoetara iristen da, askotan pieza esperimentalen handitze monumental gisa.",
        },
      ],
    },
    families: {
      id: "esfera-al-cubo",
      heading: "Esferatik kubora: nola iritsi zen kutxetara",
      intro:
        "Oteizaren ikerketak ez du lerro zuzenean aurrera egiten. Arazo-familien bidez funtzionatzen du: serie bakoitzak galdera bat planteatzen du eta obrak elkar zuzentzen duten saiakuntzak dira. Hona hemen nagusiak.",
      items: [
        {
          title: "Esferaren desokupazioa",
          text: [
            "Forma kurbo eta dinamikoekin lan egiten du, esferak masa galdu eta airera irekitzen balitz bezala. ",
            work("obra-2"),
            " (1958/2002) da bere bertsio publiko ezagunena: bolumen bat itxialditzen ez duen obalo bat, espazioa pasatzen uzten duena.",
          ],
        },
        {
          title: "Poliedroen irekiera",
          text: "Gorputz itxietatik egitura ireki eta tolestuetara pasatzen da. Eraikuntza arinagoetarako tarteko urratsa da; planoak bereizten hasi eta barrualdea ez da masa jarraitu batek babesten.",
        },
        {
          title: "Eraikuntza hutsak",
          text: [
            "Espazioa markoztatzen duten baina itxialditzen ez duten metalezko planoak. ",
            work("obra-4"),
            " (1957/2002), Donostiako Pasealeku Berrian, da adibiderik argiena: altzairuak airea mozten du eta Kantauri itsasoaren horizontea obran sartzen da.",
          ],
        },
        {
          title: "Kutxa hutsak",
          text: [
            "Kuboa bihurtzen da arazo nagusia. Oteizak planoetan desmuntatzen du eta ",
            term("caja-vacia", "kutxa huts bat"),
            " uzten du, sarritan aurpegietako bat irekita duela. ",
            work("obra-14"),
            " (1975/1992) eta ",
            work("obra-11"),
            " (1959/1997) familia honetakoak dira.",
          ],
        },
        {
          title: "Kutxa metafisikoak",
          text: [
            "Jada ez dute nahitaez kubotik abiatzen: triedroen eta diedroen elkarketaz eraikitzen dira. Barrualdea espazio ilun eta sakratua da, batez ere kutxa harrizko oinarri baten gainean dagoenean. ",
            work("obra-25"),
            " (1958/2003) eta ",
            ext("Homenaje a Leonardo", HOMENAJE_LEONARDO_URL),
            " (1958) adibide onak dira.",
          ],
        },
      ],
    },
    boxes: {
      id: "caja-vacia-caja-metafisica",
      heading: "Kutxa hutsa eta kutxa metafisikoa: ez dira zehazki gauza bera",
      paragraphs: [
        "Testu askotan, eta Oteizari buruzko elkarrizketetan ere, kutxa hutsa eta kutxa metafisikoa sinonimo gisa erabiltzen dira. Biak bere ikerketaren azken zatikoak dira, eta biek partekatzen dute eskultura muga egiten duen espazioa dela, ez hartzen duen materia. Baina komeni da bereiztea.",
        [
          term("caja-vacia", "Kutxa hutsak"),
          " kuboen mugak aztertzen ditu. Oteizak haren aurpegiekin, ertzekin eta irekidurekin lan egiten du, barrualde huts bat geratu arte. ",
          term("caja-metafisica"),
          ", berriz, triedroen eta diedroen elkarketaz eraikitzen da, eta ez du zertan kubo itxi batetik abiatu. Guggenheimek ",
          ext(
            "Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo",
            HOMENAJE_LEONARDO_URL
          ),
          " (1958) serie honetako obra konklusiboetako bat bezala deskribatzen du.",
        ],
        "Aldea ez da soilik formala. Kutxa metafisikoak barruko espazio ilun eta babestu bat bilatzen du, Oteizak sakratuarekin lotzen duena. Horregatik du garrantzia oinarriak: kutxa harrian edo marmolean dagoenean, hutsunea munduaren barruan aparteko leku gisa aurkezten da.",
      ],
      noteTitle: "Katalogoan ikusteko.",
      note: [
        work("obra-14"),
        " eta ",
        work("obra-11"),
        " kutxa hutsak dira; ",
        work("obra-25"),
        " kutxa metafisikoen taldekoa da. Iturri batzuek malgukiago erabiltzen dituzte terminoak; bereizketa hau da obrak irakurtzen laguntzen duen onena.",
      ],
    },
    proposito: {
      id: "proposito-experimental",
      heading: "Propósito Esperimentala eta eskulturaren amaiera",
      beforeQuote: [
        [
          "Oteizak ",
          term("proposito-experimental"),
          " deitzen dio berrogeita hamarreko hamarkadako bere eskultura-ikerketari. Ez da liburu itxi bat ez behin betiko idatzitako teoria bat: obrak egiten dituen bitartean formulatzen duen lan-programa bat da.",
        ],
        [
          "1957an, São Pauloko IV. Biurtekoaren karira, ",
          em("Propósito Esperimentala 1956-1957"),
          " txostena argitaratzen du, eta han esperimentu-familietan antolatzen du bere lana. Prozesuak 1958-59an lortzen du gailurra obra konklusiboekin. Oteiza ikerketa ahal zuen bezain urrutira iritsi dela uste duen puntura iristen da. 1959an bere eskultura-sorkuntza esperimentala amaitutzat ematen du.",
        ],
      ],
      quote: {
        text: "«Artista garaikideak bere lana artearen barruan amaitutzat ematen ez badu, sentikortasun existentzial berri bat duen gizona ez da jaioko, eta gizon politikoki berria ez da hasiko».",
        attribution:
          "Jorge Oteiza · Fundación Museo Jorge Oteizak aipatua (gaztelaniatik itzulia)",
      },
      afterQuote: [
        "Zergatik utzi nazioarteko aitorpena ematen hasia zion zerbait? Oteizaren erantzuna ez da agortzen ari den artista baten erantzuna. Bere ideia da artea ez dela objektuan amaitzen: gizartean jarduteko gai den pertsona berri bat osatzeko balio du. Prozesu esperimentala bere mugara iristen denean, beste bide batzuetatik jarraitzen du.",
        [
          "1972-1974 artean ",
          term("laboratorio-de-tizas", "Klera Laborategiarekin"),
          " berriro esperimentatzen du. Ez da atzera egitea: irekita geratu ziren serieak ixteko modu bat da.",
        ],
      ],
    },
    howTo: {
      id: "como-mirar",
      heading: "Nola begiratu Oteizaren obra bati",
      intro:
        "Kartela irakurri aurretik, begira. Hogeita hamar segundoz, ibili obran zehar eta erreparatu inguruko espazioarekin zer egiten duen. Lau galdera hauek laguntzen dute hasteko:",
      questions: [
        "Zerk hartzen du masaren lekua? Non dago hutsunea, eta nola lotzen da airearekin, argiarekin edo paisaiarekin?",
        "Zer gertatzen da mugitzen bazara? Aldatzen al da planoen arteko harremana, agertzen al da barrualde bat, desagertzen al da itzal bat?",
        "Zer material daude, eta nola daude landuta? Trinkoak ala arinak dira? Itxiak ala irekiak?",
        "Zer espero duzu aurkitzea, eta zer aurkitzen duzu? Alderatu zure lehen inpresioa fitxarekin eta Oteizaren beste obra batekin.",
      ],
      afterList: [
        "Saiatu ",
        work("obra-13"),
        " eta ",
        work("obra-14"),
        " obrekin: lehenak oraindik giza figuran du abiapuntua; bigarrena kutxa huts bat da. Bien artean haren obrararen zati handi bat laburbiltzen duen lekualdatze bat dago.",
      ],
      asideTitle: "Ohiko akatsa",
      asideText:
        "Ezkutuko figura bat bilatzea. Bere obra helduaren zati handienean ez dago deskifratzeko figurarik: hauteman beharreko espazio-harremanak daude. Batzuetan obra ez dagoenean datza, hain zuzen ere.",
    },
    faq: {
      id: "preguntas-frecuentes",
      heading: "Maiz egindako galderak",
      items: [
        {
          question: "Zergatik utzi zuen Oteizak eskultura 1959an?",
          answer:
            "Bere eskultura-ikerketa esperimentala mugara iritsi zela uste zuelako. Ez zen artetik erretiratzea izan: teoriara, poesiara, arkitekturara eta aktibismo kulturalean pasatu zen, eta 1972 eta 1974 artean Klera Laborategiarekin berriro esperimentatu zuen.",
        },
        {
          question: "Zer da kutxa metafisiko bat?",
          answer:
            "Triedroen eta diedroen elkarketaz eraikitako kutxa konklusibo bat da, barruko espazio ilun bat mugatzen duena, babesleku eta zentzu sakratuko leku gisa pentsatua. Ez da objektuak gordetzeko ontzi bat: hutsunea aurkezteko modu bat da.",
        },
        {
          question: "Zein da kutxa hutsaren eta kutxa metafisikoaren arteko aldea?",
          answer:
            "Biak bere obraren azken zatikoak dira, baina kutxa hutsa kubotik eta haren mugetatik abiatzen da, eta kutxa metafisikoa, berriz, triedroen eta diedroen elkarketaz eraikitzen da. Praktikan, iturri batzuek malguki erabiltzen dituzte terminoak; gida honetan seriea bereizten da obrak hobeto irakurtzeko.",
        },
        {
          question: "Zer harreman du Oteizak Malévichekin?",
          answer:
            "Oteizak Kazimir Malévichen pintura suprematista aztertzen du, eta hortik ateratzen ditu Malévich unitateak: modulu gisa erabiltzen dituen gainazal trapezoidal ezegonkorrak. Ez da estiloko eragin bat, lanabes bat baizik, berrogeita hamarreko hamarkadaren erdialdetik aurrera eskulturetan eta erliebeetan agertzen dena.",
        },
        {
          question: "Non ikus daitezke bere obrak?",
          answer:
            "Espacio Oteizan 53 obra geolokalizatu ditugu, eraikitako piezak, paisaian egindako esku-hartzeak eta egin gabeko proiektuak barne. Mapak haien kokapena erakusten du eta katalogoak fitxak biltzen ditu. Batzuk espazio publikoetan daude eta beste batzuk museoetan edo bildumetan.",
        },
      ],
    },
    sources: {
      id: "fuentes",
      heading: "Iturriak eta irakurketak",
      intro:
        "Gida hau honako iturri hauetan oinarritzen da. Oteizaren bizitzari buruzko baieztapenek Oteiza Museoaren kronologia jarraitzen dute; hutsuneari, kutxei eta Propósito Esperimentalari buruzko definizioak Guggenheim Bilbaoko gidekin eta bibliografia akademikoarekin kontrastatu dira.",
      methodTitle: "Nola egin da.",
      method: [
        "Testua aipatutako iturrietatik abiatuta idatzi da, eta ez ditu haien paragrafoak hitzez hitz erreproduzitzen. Iturriek termino bat malguki erabiltzen dutenean, azalpenean bertan adierazten da. Argitalpen-data: 2026ko abenduaren 27a.",
      ],
    },
    sourceIds: [
      "museoArtista",
      "museoBiografia",
      "guggenheimEsfera",
      "guggenheimCaja",
      "perezMoreno",
      "lopezBahut",
    ],
    mapCta: "Ikusi obrak mapan",
    catalogCta: "Kontsultatu katalogoa",
    relatedEyebrow: "Jarraitu irakurtzen",
    relatedTitle: "Kontzeptutik obretara",
    glossaryCta: "Oteiza ulertzeko glosarioa",
    relatedWorkIds: ["obra-2", "obra-4", "obra-25"],
    routeCta: "Oteiza Iruñean: ibilbidea",
    schema: {
      learningResourceType: "Irakurketa-gida",
      educationalLevel: "Publiko orokorra",
      audienceType: "Publiko orokorra, ikasleak eta irakasleak",
      teaches: [
        "espazioaren desokupazioa",
        "kutxa hutsa",
        "kutxa metafisikoa",
        "Propósito Esperimentala",
      ],
    },
  },
  glossary: {
    metaTitle: "Oteiza ulertzeko glosarioa",
    metaDescription:
      "Jorge Oteizaren glosarioa: desokupazioa, kutxa hutsa, kutxa metafisikoa, Propósito Esperimentala, Klera Laborategia eta beste terminoak, obretan adibideekin.",
    breadcrumbLabel: "Glosarioa",
    eyebrow: "Ikasi · Glosarioa",
    title: "Oteiza ulertzeko glosarioa",
    intro:
      "Hamabost termino Jorge Oteizaren obra irakurtzeko, jergatan galdu gabe. Sarrera bakoitzak definizio labur bat, obra erlazionatu bat eta iturri nagusia biltzen ditu.",
    note: "Termino batzuk sinonimo gisa erabiltzen dira sarritan, hala nola kutxa hutsa eta kutxa metafisikoa. Hemen bereizita azaltzen dira, aldeak obrei hobeto begiratzen lagun diezazun.",
    jumpLabel: "Joan termino batera",
    examplesLabel: "Lotutako obrak",
    sourceLabel: "Iturri nagusia",
    seeAlsoLabel: "Ikusi baita",
    ctaEyebrow: "Jarraitu irakurtzen",
    ctaTitle: "Terminotik azalpen osora",
    ctaText:
      "Glosarioa gida nagusiaren lagungarri gisa pentsatuta dago. Kontzeptu guzti hauek nola lotzen diren ulertu nahi baduzu, hasi hutsunearen teoriarekin.",
    ctaPillar: "Irakurri gida osoa",
    ctaBack: "Itzuli Ikasira",
    ctaRoute: "Ikusi Iruñeko ibilbidea",
    updatedNote:
      "Edukien azken berrikuspena: 2026ko abenduaren 27a. Definizioak sarrera bakoitzean aipatutako iturrietan oinarritzen dira.",
    terms: [
      {
        id: "aislador-metafisico",
        term: "Isolatzaile metafisikoa",
        definition:
          "Azken aldiko bibliografiak isolatzaile metafisikoa deitzen dio eraikuntza espiritual huts gisa pentsatutako espazio libre bati, hirira energia estetiko eta existentziala ekartzeko gai dena. Termino horrekin deskribatzen da nola eramaten duen Oteizak hiri-espaziora aurretik eskulturan eta arkitekturan landutako hutsune hartzailearen ideia.",
        keyIdea:
          "Plaza, horma edo monumentu baten forma har dezake, baina bere eginkizuna ez da apaintzea: leku bat antolatzea da, norbaitek gelditu eta barrutik bizi dezan.",
        examples: [{ artworkId: "obra-7" }, { artworkId: "obra-23" }],
        sources: ["lopezBahut", "accionCultural"],
        seeAlso: ["espacio-receptivo", "muro", "vacio"],
      },
      {
        id: "caja-metafisica",
        term: "Kutxa metafisikoa",
        definition:
          "Kutxa metafisikoa Oteizak triedroen eta diedroen elkarketaz eraikitzen dituen kutxa konklusiboetako bakoitza da, ez nahitaez kubo batetik abiatuta. Haren plano minimoek barrualde ilun eta babestu bat mugatzen dute, artistak espazio sakratu gisa pentsatzen duena.",
        keyIdea:
          "1958-59ko obra konklusiboen parte da, eta muturreraino eramaten du eskultura muga egiten duen hutsunea dela, ez inguratzen duen materia. Harrizko edo marmolezko oinarriak aparteko leku baten sentsazioa indartzen du.",
        examples: [
          { artworkId: "obra-25" },
          { label: "Homenaje a Leonardo (1958), Guggenheim Bilbao", href: HOMENAJE_LEONARDO_URL },
        ],
        sources: ["guggenheimCaja", "perezMoreno"],
        seeAlso: ["caja-vacia", "triedro-y-diedro", "espacio-receptivo"],
      },
      {
        id: "caja-vacia",
        term: "Kutxa hutsa",
        definition:
          "Kutxa hutsa serie konklusiboa da, eta horretan Oteizak kuboen mugak aztertzen ditu. Metalezko xafla meheek barrualde huts bat definitzen dute, sarritan aurpegietako bat irekita edo falta dela; horrela, kuboa bolumen trinko izateari uzten dio eta espazio-marko bihurtzen da.",
        keyIdea:
          "Ikusleak ez du masa bat ikusten, obrak babesten eta mozten duen hutsune bat baizik. Irekidura horrek uzten du espazioa eskulturan sartzen eta pieza, Oteizaren hitzetan, espazio hartzaile bihurtzen.",
        examples: [{ artworkId: "obra-14" }, { artworkId: "obra-11" }],
        sources: ["guggenheimCaja", "museoArtista"],
        seeAlso: ["caja-metafisica", "construccion-vacia", "vacio"],
      },
      {
        id: "construccion-vacia",
        term: "Eraikuntza hutsa",
        definition:
          "Eraikuntza hutsa planoek eta unitate arinek osatutako eskultura-familia da; espazioa markoztatzen dute, itxi gabe. Kutxak ez bezala, ez du sei aurpegiko barrualde bat mugatu nahi: forma ireki egiten du eta airea zehar pasatzen uzten du.",
        keyIdea:
          "Obrak ez du espazioa betetzen: markoztatu egiten du. Eraikuntza hutsietan, paisaia, argia eta ikuslearen ibilbidea eskulturaren parte dira metala bezainbeste.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-17" }],
        sources: ["museoArtista", "guggenheimEsfera"],
        seeAlso: ["caja-vacia", "unidad-malevich", "vacio"],
      },
      {
        id: "desocupacion-espacial",
        term: "Espazioaren desokupazioa",
        definition:
          "Espazioaren desokupazioa Oteizaren prozedura nagusia da: eskulturari masa eta adierazpena kentzea, protagonista bolumena ez, espazioa izan dadin. Ez da materia kentzea edo zulo bat egitea soilik, hutsunea ikusleak osatzen duen espazio aktibo bihurtzea baizik.",
        keyIdea:
          "Oteizak 1950 eta 1959 artean garatzen du batez ere, esferaren desokupaziotik kutxetaraino. Bere serie esperimentalak ikuslearengan eragiteko gai den eskultura baten ideiarekin lotzen dituen tresna da.",
        examples: [{ artworkId: "obra-2" }, { artworkId: "obra-4" }, { artworkId: "obra-14" }],
        sources: ["guggenheimEsfera", "museoArtista"],
        seeAlso: ["vacio", "estatua-masa-energia", "construccion-vacia", "caja-vacia"],
      },
      {
        id: "espacio-receptivo",
        term: "Espazio hartzailea",
        definition:
          "Espazio hartzailea obrak mugatzen duen hutsunea da, ikuslea hartzen duena eta barrutik bizitzen uzten diona. Oteizak babesarekin, isiltasunarekin eta sakratuarekin lotzen du: hutsunea ez dago betetzeko, norbaitek bertan egon ahal izateko baizik.",
        keyIdea:
          "Eskulturan kutxetan eta eraikuntza hutsietan gauzatzen da; hirian, berriz, haren baliokidea isolatzaile metafisikoa da. Zulo baten eta espazio hartzailearen arteko aldea obrak ikuslearekin proposatzen duen harremana da.",
        examples: [{ artworkId: "obra-14" }, { artworkId: "obra-7" }],
        sources: ["lopezBahut", "guggenheimCaja"],
        seeAlso: ["vacio", "aislador-metafisico", "caja-vacia"],
      },
      {
        id: "estatua-masa-energia",
        term: "Estatua-masa, trans-estatua eta estatua-energia",
        definition:
          "Oteizak estatua-masa deitzen dio leku bat betetzen duen bloke gisa ulertutako eskultura tradizionalari. Masa hori desmaterializatu egiten da trans-estatuaren bidez, estatua-energiara iritsi arte: energia askatzen duen eta inguruko espazioa aktibatzen duen unitate arinen eraikuntza.",
        keyIdea:
          "Bata bestearen ondorengo urratsa da berrogeita hamarreko hamarkadako ikerketaren erdigunea. Oteizak fisioarekin eta fusioarekin alderatzen du aldaketa: masa apurtzen denean, elkartzen diren unitate arinak proposatzen ditu.",
        examples: [{ artworkId: "obra-16" }, { artworkId: "obra-17" }],
        sources: ["museoArtista"],
        seeAlso: ["desocupacion-espacial", "vacio", "unidad-malevich"],
      },
      {
        id: "laboratorio-de-tizas",
        term: "Klera Laborategia",
        definition:
          "Klera Laborategia etapa esperimentala da, eta bertan Oteizak, 1972 eta 1974 artean, 1959an bere eskultura-sorkuntza esperimentala amaitutzat eman zuenean amaitu gabe utzitako serie batzuk berreskuratu zituen. Bertan klararekin lan egiten du eta maketen eta aldaeren metodoa berreskuratzen du.",
        keyIdea:
          "Ez da atzera egitea, irekita geratu zena ixteko modu bat baizik. Laborategi honetatik datoz Proposamen Dinamikoa edo Irekidurak bezalako obra publiko berantiarrak.",
        examples: [{ artworkId: "obra-53" }, { artworkId: "obra-54" }],
        sources: ["museoBiografia", "museoArtista"],
        seeAlso: ["laboratorio-experimental", "proposito-experimental"],
      },
      {
        id: "laboratorio-experimental",
        term: "Laborategi Esperimentala",
        definition:
          "Laborategi Esperimentala Oteizak obra behin betiko batera iritsi aurretik aldaerak probatzeko erabiltzen dituen ehunka maketa txikien multzoa da. Material sinpleekin eginak daude, eta arazo formal bera partekatzen duten familietan antolatuta.",
        keyIdea:
          "Esferaren desokupazioko, eraikuntza hutsak eta kutxak sortzen diren tailerra da. Oteizaren obra bat behin eta berriz probatzeko prozesu hori gabe begiratzea emaitzarekin bakarrik geratzea da.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-3" }],
        sources: ["museoArtista"],
        seeAlso: ["proposito-experimental", "unidad-malevich", "laboratorio-de-tizas"],
      },
      {
        id: "mueble-metafisico",
        term: "Altzari metafisikoa",
        definition:
          "López-Bahuten irakurketan, altzari metafisikoa barruko espazio arkitektoniko baterako pentsatutako pieza da: espazio hartzaile bat antolatzen duen eta hura bizitzen duenaren zerbitzura jartzen duen objektu minimoa. Isolatzaile metafisikoaren baliokide domestikoa da; hura hiriaren espazio publikoan aritzen da.",
        keyIdea:
          "Kutxa hutsa altzari metafisiko gisa irakur daiteke arkitektura baten barruan pentsatzen denean. Termino honekin, bibliografia espezializatuak eskultura gela eta eguneroko bizitzaren eremura eramaten du, ez monumentuaren eremura.",
        examples: [
          { artworkId: "obra-14" },
          { label: "Homenaje a Leonardo (1958), Guggenheim Bilbao", href: HOMENAJE_LEONARDO_URL },
        ],
        sources: ["lopezBahut", "museoArtista"],
        seeAlso: ["espacio-receptivo", "aislador-metafisico", "caja-vacia"],
      },
      {
        id: "muro",
        term: "Horma",
        definition:
          "Horma espazioa bereizten duen eta, aldi berean, irekitzen duen plano eta Malévich unitateen elementua da. Oteizarengan ez da itxitura bat soilik: zirkulazioa antolatzen duen gainazal bat da, eta espazio hartzaile bihur daiteke.",
        keyIdea:
          "Bere garapen garrantzitsuenetako bat Arantzazuko horma-fatxada da, non eskulturak eta arkitekturak pieza bakarra osatzen duten. Hormak ez du hutsunea estaltzen: hutsunea eraikitzen du eta hurbiltzen denari eskaintzen dio.",
        examples: [{ artworkId: "obra-7" }, { artworkId: "obra-51" }],
        sources: ["accionCultural", "museoArtista"],
        seeAlso: ["aislador-metafisico", "unidad-malevich", "espacio-receptivo"],
      },
      {
        id: "proposito-experimental",
        term: "Propósito Esperimentala",
        definition:
          "Propósito Esperimentala Oteizak berrogeita hamarreko hamarkadan garatzen duen eskultura-ikerketako programa da, eta São Pauloko IV. Biurtekoaren katalogoan aurkezten du (1957). Bertan eskultura esperimentu-familia batzuen mende jartzen du, eta 1958-59an obra konklusiboekin amaitzen da.",
        keyIdea:
          "Ez da manifestu itxi bat, egiten den bitartean zuzentzen den lan-plan bat baizik. 1957an Propósito Esperimentala 1956-1957 txostena argitaratzen du; bi urte geroago ikerketa amaitutzat jotzen du.",
        examples: [{ artworkId: "obra-45" }, { artworkId: "obra-25" }],
        sources: ["museoArtista", "museoBiografia"],
        seeAlso: ["desocupacion-espacial", "laboratorio-experimental", "caja-vacia", "caja-metafisica"],
      },
      {
        id: "triedro-y-diedro",
        term: "Triedroa eta diedroa",
        definition:
          "Diedroa bi planoren elkarketa da; triedroa, berriz, erpin batean elkartzen diren hiru planorena, kubo baten izkin irekia bezala. Oteizak pieza gisa erabiltzen ditu kutxak eta hormak eraikitzeko, eta Malévich unitateekin konbinatzen ditu.",
        keyIdea:
          "Bi diedroren oposizioak, adibidez, Iruñeko Sáenz de Oizari egindako omenaldiaren izenburua ematen dio. Oinarrizko bi forma hauek ulertzeak laguntzen du ikusten Oteizaren kutxak ez direla kubo itxiak, plano-artikulazioak baizik.",
        examples: [{ artworkId: "obra-10" }, { artworkId: "obra-25" }],
        sources: ["guggenheimCaja"],
        seeAlso: ["caja-metafisica", "unidad-malevich", "muro"],
      },
      {
        id: "unidad-malevich",
        term: "Malévich unitatea",
        definition:
          "Malévich unitatea Oteizak Malévichen karratu irregularretatik ateratzen duen gainazal lau trapezoidal txiki bat da. Angelu zuzen egonkor bat eta diagonal dinamiko bat konbinatzen ditu, eta hutsunea eraikitzeko modulu gisa balio du.",
        keyIdea:
          "Berrogeita hamarreko hamarkadaren erdialdetik aurrera agertzen da eskulturetan eta erliebeetan. Ez da motibo apaingarri bat: lan-pieza bat da, beste batzuekin konbinatuta planoak, hutsuneak eta espazioak masa erabili gabe eraikitzen uzten duena.",
        examples: [{ artworkId: "obra-17" }, { artworkId: "obra-47" }],
        sources: ["guggenheimEsfera", "perezMoreno"],
        seeAlso: ["desocupacion-espacial", "construccion-vacia", "triedro-y-diedro"],
      },
      {
        id: "vacio",
        term: "Hutsunea",
        definition:
          "Hutsunea Oteizaren eskulturak betetzen ez duen eta apaintzen ez duen espazioa da; muga egiten dio eta aktibatu egiten du. Ez da absentzia hutsa: espazio hartzaile bat izan daiteke, energiaz eta zentzu espiritualez kargatua.",
        keyIdea:
          "Hutsunea presentzia gisa ulertzea, eta ez falta gisa, bere obra osoaren gakoa da. Horregatik, bere eskultura ezagunenak ez dira objektu itxi gisa begiratzen, aurrean dagoenari irekitzen zaizkion leku gisa baizik.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-14" }, { artworkId: "obra-2" }],
        sources: ["guggenheimEsfera", "guggenheimCaja"],
        seeAlso: ["desocupacion-espacial", "espacio-receptivo", "caja-metafisica"],
      },
    ],
  },
  route: {
    metaTitle: "Oteiza Iruñean: 6 obren ibilbidea",
    metaDescription:
      "Jorge Oteizaren sei obren ibilbidea Iruñean: zer ikusi, zein ordetan, pieza bakoitza nola ulertu eta ibilbidea jarraitzeko mapa.",
    breadcrumbLabel: "Iruñeko ibilbidea",
    eyebrow: "Ibilbideak · Iruñea",
    title: "Oteiza Iruñean: sei obren ibilbidea",
    metaLine: "Hiri-ibilbidea · 6 geldialdi · Iruñea",
    intro:
      "Iruñean Jorge Oteizaren obra publikoaren kontzentrazio osatuenetako bat dago: 1992 eta 2000 artean instalatutako sei pieza, bere etapa figuratibotik kutxa hutsetara eta omenaldietara eramaten dutenak. Ibilbide honek ordenatu egiten ditu, bakoitzean zer begiratu adierazten du eta paseatzeko tartea uzten du.",
    facts: [
      { label: "Geldialdiak", value: "6 obra aire zabalean" },
      { label: "Distantzia", value: "≈ 4,4 km lerro zuzenean" },
      { label: "Hasiera", value: "Arrosadiko campusa (1. geldialdia)" },
      { label: "Amaiera", value: "Félix Huarte plaza (6. geldialdia)" },
    ],
    mapCta: "Ireki lehen geldialdia mapan",
    stopMapCta: "Ikusi mapan",
    stopRecordCta: "Irakurri fitxa",
    orderTitle: "Ibilbidearen ordena",
    orderIntro:
      "Ibilbidea Nafarroako Unibertsitate Publikoko Arrosadiko campusean hasten da eta Félix Huarte plazan amaitzen. Erdigunean ostatu hartzen baduzu, 2. geldialdian has zaitezke eta 1.a azkenerako utzi. Sei geldialdien arteko distantzia lerro zuzenean 4,4 km ingurukoa da; oinezko denborak ibilbidearen arabera aldatzen dira eta ez ditugu egiaztatu gabe argitaratzen.",
    stops: [
      {
        artworkId: "obra-10",
        location: "Arrosadiko campusa, Nafarroako Unibertsitate Publikoa",
        key: "Oteizak Francisco Javier Sáenz de Oiza arkitektoari egindako omenaldia espazioa itxi gabe zatitzen duten planoen ariketa bihurtzen du. Begiratu nola txertatzen den obra campusean, monumentu tradizional gisa bete gabe.",
      },
      {
        artworkId: "obra-13",
        location: "Askatasunaren plaza",
        key: "Oraindik giza figuran du abiapuntua, baina gorputza barrutik zulatzen dute hutsuneek. Hau da etapa adierazkorretik espazio-ikerketara dagoen trantsizioa ikusteko parada onena.",
      },
      {
        artworkId: "obra-16",
        location: "Karlos III.aren etorbidea",
        key: "Presentzia antropomorfo minimoa gordetzen duten hiru gorputz bertikal. Estatua-masatik unitate arinen eraikuntzara dagoen urratsa ulertzeko balio du.",
      },
      {
        artworkId: "obra-14",
        location: "Zitadelako parkea",
        key: "Bere kutxa hutsik ezagunenetako bat: altzairu beltzeko planoek barne ireki eta zaindari bat definitzen dute. Inguratu eta begiratu nola aldatzen den aurpegien arteko harremana ikuspuntuaren arabera.",
      },
      {
        artworkId: "obra-11",
        location: "Yamaguchi parkea, Planetarioaren ondoan",
        key: "Bi xafla oker oinarri minimo baten gainean. Adibide ona da nola murrizten duen Oteizak eskultura euste, inklinazio eta hutsunearen arteko harremanera.",
      },
      {
        artworkId: "obra-12",
        location: "Félix Huarte plaza",
        key: "Politikari ezezagunaren monumentuari buruzko lehiaketara Oteizak aurkeztutako proiektuaren bertsio publikoa. Bi elementu bertikal eta zoruko planoek memoria presentzia abstraktu bihurtzen dute.",
      },
    ],
    clustersTitle: "Bi tarte, ibilbide bat",
    clusters: [
      {
        title: "Erdigunea eta Zitadela",
        text: "2., 3. eta 4. geldialdiak. Tarte trinkoena da, eta ibilbide labur gisa balio du denbora gutxi baduzu: bere obraren hiru une desberdin Iruñeko erdigunean.",
        stops: "2 · 3 · 4",
      },
      {
        title: "Campusa, Yamaguchi eta Iturrama",
        text: "1., 5. eta 6. geldialdiak. Lehenengoa Arrosadiko campusean dago; beste biak, erdigunearen mendebaldean.",
        stops: "1 · 5 · 6",
      },
    ],
    tipsTitle: "Irten aurretik",
    tips: [
      "Geldialdi guztiak aire zabalean daude, baina batzuk campus, parke edo ordutegia duten lekuetan daude. Egiaztatu sarbidea joan aurretik.",
      "Eraman oinetako erosoak eta ura. Ibilbide osoak hainbat kilometro batzen ditu, nahiz eta ez duen aldapa handirik.",
      "Oinezko denborak ibilbidearen eta trafikoaren arabera aldatzen dira. Kontsultatu mapa eguneratua egun berean.",
      "Prisa baduzu, egin 2., 3. eta 4. geldialdiak soilik: bere obraren hiru une desberdin biltzen dituzte erdigunean.",
    ],
    beforeTitle: "Ibilbidea hobeto ulertzeko",
    beforeText:
      "Ibilbidea gozagarriagoa da aurretik hutsunearen teoriaren gida irakurri baduzu eta glosarioa eskura baduzu. Ez dago ezer buruz ikasi beharrik: nahikoa da bi edo hiru galdera eramatea eta presarik gabe begiratzea.",
    beforeCta: "Irakurri hutsunearen gida",
    glossaryCta: "Ikusi glosarioa",
    sourcesTitle: "Iturriak",
    sourceIds: ["esculturasPamplona"],
    updatedNote:
      "Ibilbidea 2026ko abenduaren 27an berrikusi da. Obren kokapenak eta datuak ibilbidea egin aurretik egiaztatu behar dira; ez ditugu oinezko denborak egiaztatu gabe argitaratzen.",
    workCallout: "Obra hau Oteizaren Iruñeko ibilbidearen parte da.",
    workCalloutCta: "Ikusi Iruñeko ibilbidea",
    schema: {
      touristType: "Artea eta kultura",
      itemListName: "Oteiza Iruñean: ibilbidea",
    },
  },
  promo: {
    eyebrow: "Jarraitzeko",
    title: "Ulertu hutsunearen teoria",
    text: "Irakurketa-gida bat eta glosario bat prestatu ditugu fitxetan agertzen diren kontzeptuak azaltzeko: espazioaren desokupazioa, kutxa hutsa, kutxa metafisikoa, Propósito Esperimentala eta Klera Laborategia.",
    pillarCta: "Irakurri gida",
    glossaryCta: "Ikusi glosarioa",
  },
};
