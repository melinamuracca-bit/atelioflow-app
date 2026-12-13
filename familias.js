/* ===================== FAMILIAS (motor de cálculo) =====================
 Cada familia: campos [nombre,min,max], piezas(m,t,o) -> [{k,l,w,q,mat}], extra(m,t,o) -> valores para los pasos,
 dibujo(m,t,o) -> svg (vista de frente). o = opciones del proyecto (string con letras).
 mat: "t" tablero, "l" listón 4,5 x 4,5 cm. Medidas en cm. */
const r1=x=>Math.round(x*10)/10;
const LP=4.5; // sección del listón
const has=(o,c)=>o.indexOf(c)>=0;

const FAM={
CAJ:{campos:[["ancho",20,200],["alto",20,240],["prof",10,60],["estantes",0,10]],
 piezas(m,t,o){const z=has(o,"z")?6:0,s=has(o,"s"),ai=r1(m.ancho-2*t);
  const P=[{k:"lateral",l:s?m.alto-t:m.alto,w:m.prof,q:2,mat:"t"}];
  P.push(s?{k:"tapa",l:m.ancho+2,w:m.prof+1,q:1,mat:"t"}:{k:"techo",l:ai,w:m.prof,q:1,mat:"t"});
  P.push({k:"base",l:ai,w:m.prof,q:1,mat:"t"});
  if(m.estantes>0)P.push({k:"estante",l:ai,w:m.prof-1,q:m.estantes,mat:"t"});
  if(z)P.push({k:"zocalo",l:ai,w:z,q:1,mat:"t"});return P},
 extra(m,t,o){const z=has(o,"z")?6:0,int=m.alto-2*t-z;return{e:r1((int-m.estantes*t)/(m.estantes+1)+t)}},
 dibujo(m,t,o){const z=has(o,"z")?6:0,s=has(o,"s"),W=m.ancho+(s?2:0),dx=s?1:0,k=esc(W,m.alto);
  let g=s?rect(0,0,W,t,k,C1)+rect(dx,t,t,m.alto-t,k,C2)+rect(dx+m.ancho-t,t,t,m.alto-t,k,C2)
         :rect(0,0,t,m.alto,k,C2)+rect(m.ancho-t,0,t,m.alto,k,C2)+rect(t,0,m.ancho-2*t,t,k,C1);
  g+=rect(dx+t,t,m.ancho-2*t,m.alto-z-2*t,k,C0)+rect(dx+t,m.alto-z-t,m.ancho-2*t,t,k,C1);
  if(z)g+=rect(dx+t,m.alto-z,m.ancho-2*t,z,k,C3);
  const gap=(m.alto-z-2*t-m.estantes*t)/(m.estantes+1);
  for(let i=1;i<=m.estantes;i++)g+=rect(dx+t,t+i*gap+(i-1)*t,m.ancho-2*t,t,k,C1);
  return marco(g,W,m.alto,k)}},

MES:{campos:[["largo",30,220],["ancho",25,110],["alto",30,110]],
 piezas(m,t,o){const v=4,lf=r1(m.largo-2*v-2*LP),cf=r1(m.ancho-2*v-2*LP),fh=m.alto<60?8:10;
  const P=[{k:"tapa",l:m.largo,w:m.ancho,q:1,mat:"t"},{k:"pata",l:r1(m.alto-t),w:LP,q:4,mat:"l"},
   {k:"faldonL",l:lf,w:fh,q:2,mat:"t"},{k:"faldonC",l:cf,w:fh,q:2,mat:"t"}];
  if(has(o,"e"))P.push({k:"estanteInf",l:lf,w:cf,q:1,mat:"t"},{k:"taco",l:8,w:LP,q:4,mat:"l"});return P},
 extra(){return{v:4}},
 dibujo(m,t,o){const k=esc(m.largo,m.alto),fh=m.alto<60?8:10;
  let g=rect(4,t,LP,m.alto-t,k,C2)+rect(m.largo-4-LP,t,LP,m.alto-t,k,C2)+rect(4+LP,t,m.largo-8-2*LP,fh,k,C3)+rect(0,0,m.largo,t,k,C1);
  if(has(o,"e"))g+=rect(4+LP,m.alto-15,m.largo-8-2*LP,t,k,C1);return marco(g,m.largo,m.alto,k)}},

LAT:{campos:[["largo",30,200],["prof",15,60],["alto",10,60]],
 piezas(m,t,o){const P=[{k:"asiento",l:m.largo,w:m.prof,q:1,mat:"t"},{k:"lateral",l:r1(m.alto-t),w:m.prof,q:2,mat:"t"},
  {k:"travesano",l:r1(m.largo-6-2*t),w:10,q:1,mat:"t"}];
  if(has(o,"b"))P.push({k:"respaldo",l:m.largo,w:25,q:1,mat:"t"},{k:"sopResp",l:r1(m.alto+30),w:LP,q:2,mat:"l"});return P},
 extra(m){return{h:r1(m.alto/3)}},
 dibujo(m,t,o){const b=has(o,"b")?32:0,H=m.alto+b,k=esc(m.largo,H);
  let g=rect(0,b,m.largo,t,k,C1)+rect(3,b+t,t,m.alto-t,k,C2)+rect(m.largo-3-t,b+t,t,m.alto-t,k,C2)
   +rect(3+t,b+m.alto-m.alto/3-10,m.largo-6-2*t,10,k,C3);
  if(b)g+=rect(0,2,m.largo,25,k,C1);return marco(g,m.largo,H,k)}},

CAJA:{campos:[["largo",10,200],["ancho",10,120],["alto",5,100]],
 piezas(m,t,o){const P=[{k:"frente",l:m.largo,w:m.alto,q:2,mat:"t"},{k:"cabecera",l:r1(m.ancho-2*t),w:m.alto,q:2,mat:"t"},
  {k:"fondoP",l:r1(m.largo-2*t),w:r1(m.ancho-2*t),q:1,mat:"t"}];
  if(has(o,"t"))P.push({k:"tapa",l:m.largo,w:m.ancho,q:1,mat:"t"});return P},
 extra(){return{}},
 dibujo(m,t,o){const tp=has(o,"t")?t:0,k=esc(m.largo,m.alto+tp);let g=rect(0,tp,m.largo,m.alto,k,C1);
  for(let x=10;x<m.largo;x+=10)g+=`<line x1="${x*k}" y1="${tp*k}" x2="${x*k}" y2="${(m.alto+tp)*k}" stroke="${C3}" stroke-width="1"/>`;
  if(tp)g+=rect(0,0,m.largo,t,k,C2);return marco(g,m.largo,m.alto+tp,k)}},

PAR:{campos:[["ancho",10,200],["prof",5,60],["alto",5,80]],
 piezas(m,t){return[{k:"repisa",l:m.ancho,w:m.prof,q:1,mat:"t"},{k:"soporte",l:m.alto,w:r1(m.prof-1),q:2,mat:"t"},
  {k:"listonFij",l:r1(m.ancho-2*t-2),w:5,q:1,mat:"t"}]},
 extra(){return{}},
 dibujo(m,t){const H=m.alto+t,k=esc(m.ancho,H);
  return marco(rect(0,0,m.ancho,t,k,C1)+rect(1,t,t,m.alto,k,C2)+rect(m.ancho-1-t,t,t,m.alto,k,C2)+rect(1+t,t,m.ancho-2-2*t,5,k,C3),m.ancho,H,k)}},

MAR:{campos:[["alto",20,220],["ancho",15,200],["travesanos",1,12]],
 piezas(m,t,o){const x=has(o,"x")?3:1,P=[{k:"larguero",l:m.alto,w:LP,q:2*x,mat:"l"},{k:"travesano",l:r1(m.ancho-2*LP),w:LP,q:m.travesanos*x,mat:"l"}];
  if(has(o,"p"))P.push({k:"panel",l:r1(m.alto*0.6),w:r1(m.ancho-2*LP),q:x,mat:"t"});return P},
 extra(m){return{n:m.travesanos,s:r1(m.alto/(m.travesanos+1))}},
 dibujo(m,t,o){const k=esc(m.ancho,m.alto);let g="";
  if(has(o,"p"))g+=rect(LP,m.alto*0.2,m.ancho-2*LP,m.alto*0.6,k,C0);
  g+=rect(0,0,LP,m.alto,k,C2)+rect(m.ancho-LP,0,LP,m.alto,k,C2);
  for(let i=1;i<=m.travesanos;i++)g+=rect(LP,i*m.alto/(m.travesanos+1)-LP/2,m.ancho-2*LP,LP,k,C1);return marco(g,m.ancho,m.alto,k)}},

PLA:{campos:[["largo",40,220],["ancho",30,200],["alto",5,60]],
 piezas(m,t){const nt=Math.max(2,Math.ceil(m.largo/50)+1),np=Math.ceil(m.ancho/120),P=[
  {k:"larguero",l:m.largo,w:LP,q:2,mat:"l"},{k:"travesano",l:r1(m.ancho-2*LP),w:LP,q:nt,mat:"l"},
  {k:"panel",l:m.largo,w:r1(m.ancho/np),q:np,mat:"t"}];
  if(m.alto-t>=10)P.push({k:"pata",l:r1(m.alto-t),w:LP,q:m.largo>150?6:4,mat:"l"});return P},
 extra(m){const nt=Math.max(2,Math.ceil(m.largo/50)+1);return{s:r1(m.largo/(nt-1))}},
 dibujo(m,t){const k=esc(m.largo,m.alto);let g=rect(0,0,m.largo,t,k,C1)+rect(0,t,m.largo,LP,k,C3);
  if(m.alto-t>=10){g+=rect(0,t,LP,m.alto-t,k,C2)+rect(m.largo-LP,t,LP,m.alto-t,k,C2);if(m.largo>150)g+=rect(m.largo/2-LP/2,t,LP,m.alto-t,k,C2)}
  return marco(g,m.largo,m.alto,k)}},

CHI:{campos:[["largo",5,120],["ancho",5,60],["alto",0,30]],
 piezas(m,t){const P=[{k:"placa",l:m.largo,w:m.ancho,q:1,mat:"t"}];
  if(m.alto>0)P.push({k:"bordeL",l:m.largo,w:m.alto,q:2,mat:"t"},{k:"bordeC",l:r1(m.ancho-2*t),w:m.alto,q:2,mat:"t"});return P},
 extra(){return{}},
 dibujo(m,t){const H=m.alto>0?m.alto+t:m.ancho,k=esc(m.largo,H);
  return marco(m.alto>0?rect(0,0,m.largo,m.alto,k,C1)+rect(0,m.alto,m.largo,t,k,C2):rect(0,0,m.largo,m.ancho,k,C1),m.largo,H,k)}}
};

/* Pasos por familia: [es,fr,it,de,pl] con {variables}. EXTRA: pasos que se suman según la opción del proyecto. */
const PASOS={
CAJ:{es:["Corta las piezas según la lista, o lleva el mapa de cortes a la tienda de maderas.","Marca en los laterales dónde va cada estante: cada {e} cm.","Une techo, base y estantes a los laterales con cola y tornillos, con agujero guía y a escuadra.","Lija con grano 120 y después 180, y aplica aceite o barniz."],
 fr:["Découpe les pièces selon la liste, ou apporte le plan de découpe au magasin.","Trace sur les côtés l'emplacement de chaque étagère : tous les {e} cm.","Assemble dessus, fond et étagères aux côtés avec colle et vis, avec avant-trou et à l'équerre.","Ponce au grain 120 puis 180 et applique huile ou vernis."],
 it:["Taglia i pezzi secondo la distinta, o porta lo schema di taglio al negozio.","Segna sui fianchi la posizione di ogni ripiano: ogni {e} cm.","Unisci cielo, base e ripiani ai fianchi con colla e viti, con preforo e in squadra.","Carteggia con grana 120 e poi 180 e applica olio o vernice."],
 de:["Schneide die Teile laut Liste zu oder bring den Zuschnittplan in den Baumarkt.","Markiere an den Seitenteilen die Position jedes Bodens: alle {e} cm.","Verbinde Ober-, Unter- und Einlegeböden mit Leim und Schrauben, vorgebohrt und rechtwinklig.","Mit Körnung 120 und dann 180 schleifen, dann ölen oder lackieren."],
 pl:["Wytnij elementy według listy albo zanieś plan cięcia do marketu.","Zaznacz na bokach miejsce każdej półki: co {e} cm.","Połącz wieńce i półki z bokami klejem i wkrętami, z otworem pilotującym i pod kątem prostym.","Przeszlifuj gradacją 120, potem 180 i nałóż olej lub lakier."]},
MES:{es:["Corta las patas del listón y los faldones del tablero.","Arma dos marcos cortos: 2 patas + 1 faldón corto, con cola y 2 tornillos por lado.","Une los dos marcos con los faldones largos y controla que quede firme y a escuadra.","Atornilla la tapa desde abajo, con {v} cm de vuelo. Lija y termina."],
 fr:["Coupe les pieds dans le tasseau et les ceintures dans le panneau.","Monte deux cadres courts : 2 pieds + 1 ceinture courte, colle et 2 vis par côté.","Relie les deux cadres avec les ceintures longues et vérifie l'équerre.","Visse le plateau par en dessous avec {v} cm de débord. Ponce et finis."],
 it:["Taglia le gambe dal listello e le fasce dal pannello.","Monta due telai corti: 2 gambe + 1 fascia corta, colla e 2 viti per lato.","Unisci i telai con le fasce lunghe e controlla che sia stabile e in squadra.","Avvita il piano da sotto con {v} cm di sbalzo. Carteggia e rifinisci."],
 de:["Schneide die Beine aus dem Kantholz und die Zargen aus der Platte.","Baue zwei kurze Rahmen: 2 Beine + 1 kurze Zarge, Leim und 2 Schrauben je Seite.","Verbinde die Rahmen mit den langen Zargen und prüfe den rechten Winkel.","Schraube die Platte von unten mit {v} cm Überstand fest. Schleifen und behandeln."],
 pl:["Wytnij nogi z kantówki i oskrzynienie z płyty.","Złóż dwie krótkie ramy: 2 nogi + 1 krótkie oskrzynienie, klej i 2 wkręty z każdej strony.","Połącz ramy długimi oskrzynieniami i sprawdź kąt prosty.","Przykręć blat od spodu z {v} cm wysięgu. Przeszlifuj i wykończ."]},
LAT:{es:["Corta el asiento, los dos laterales y el travesaño.","Atornilla el travesaño entre los laterales, a {h} cm del suelo.","Apoya el asiento y fíjalo a los laterales con cola y tornillos.","Lija, redondea los cantos y termina."],
 fr:["Découpe l'assise, les deux côtés et la traverse.","Visse la traverse entre les côtés, à {h} cm du sol.","Pose l'assise et fixe-la aux côtés avec colle et vis.","Ponce, arrondis les arêtes et finis."],
 it:["Taglia la seduta, i due fianchi e la traversa.","Avvita la traversa tra i fianchi, a {h} cm da terra.","Appoggia la seduta e fissala ai fianchi con colla e viti.","Carteggia, arrotonda gli spigoli e rifinisci."],
 de:["Schneide Sitzfläche, beide Seitenteile und die Querstrebe zu.","Schraube die Querstrebe zwischen die Seitenteile, {h} cm über dem Boden.","Lege die Sitzfläche auf und befestige sie mit Leim und Schrauben.","Schleifen, Kanten brechen und behandeln."],
 pl:["Wytnij siedzisko, dwa boki i poprzeczkę.","Przykręć poprzeczkę między bokami, {h} cm nad podłogą.","Połóż siedzisko i przymocuj je do boków klejem i wkrętami.","Przeszlifuj, zaokrąglij krawędzie i wykończ."]},
CAJA:{es:["Corta frente, fondo, cabeceras y base.","Atornilla las cabeceras entre el frente y el fondo, con cola.","Coloca la base adentro y atorníllalo desde los costados.","Lija y termina. Si va afuera, usa protector para exterior."],
 fr:["Découpe faces, côtés et fond.","Visse les côtés entre les faces avant et arrière, avec de la colle.","Pose le fond à l'intérieur et visse-le par les côtés.","Ponce et finis. En extérieur, utilise une lasure adaptée."],
 it:["Taglia fronte, retro, testate e fondo.","Avvita le testate tra fronte e retro, con colla.","Inserisci il fondo e avvitalo dai lati.","Carteggia e rifinisci. All'esterno usa un impregnante."],
 de:["Schneide Vorder- und Rückwand, Stirnseiten und Boden zu.","Schraube die Stirnseiten mit Leim zwischen Vorder- und Rückwand.","Setze den Boden ein und schraube ihn von den Seiten fest.","Schleifen und behandeln. Für draußen Holzschutzlasur verwenden."],
 pl:["Wytnij przód, tył, boki i dno.","Przykręć boki między przodem a tyłem, z klejem.","Włóż dno i przykręć je od boków.","Przeszlifuj i wykończ. Na zewnątrz użyj impregnatu."]},
PAR:{es:["Corta la repisa, los dos soportes y el listón de fijación.","Atornilla los soportes en los extremos de la repisa, con cola.","Fija el listón a la pared con anclajes de 8 mm, bien nivelado.","Apoya la repisa sobre el listón y atorníllala desde arriba."],
 fr:["Découpe la tablette, les deux supports et le tasseau de fixation.","Visse les supports aux extrémités de la tablette, avec colle.","Fixe le tasseau au mur avec des chevilles de 8, bien de niveau.","Pose la tablette sur le tasseau et visse-la par le dessus."],
 it:["Taglia la mensola, i due supporti e il listello di fissaggio.","Avvita i supporti alle estremità della mensola, con colla.","Fissa il listello al muro con tasselli da 8, ben in bolla.","Appoggia la mensola sul listello e avvitala dall'alto."],
 de:["Schneide Ablage, beide Konsolen und die Befestigungsleiste zu.","Schraube die Konsolen mit Leim an die Enden der Ablage.","Befestige die Leiste mit 8er-Dübeln waagerecht an der Wand.","Setze die Ablage auf die Leiste und verschraube sie von oben."],
 pl:["Wytnij półkę, dwa wsporniki i listwę montażową.","Przykręć wsporniki na końcach półki, z klejem.","Przymocuj listwę do ściany kołkami 8 mm, w poziomie.","Połóż półkę na listwie i przykręć ją od góry."]},
MAR:{es:["Corta los largueros y los travesaños del listón.","Marca la posición de los {n} travesaños sobre los largueros: cada {s} cm.","Fija cada travesaño con cola y 2 tornillos por lado, a escuadra.","Lija bien todos los cantos y termina."],
 fr:["Coupe les montants et les traverses dans le tasseau.","Trace l'emplacement des {n} traverses sur les montants : tous les {s} cm.","Fixe chaque traverse avec colle et 2 vis par côté, à l'équerre.","Ponce bien toutes les arêtes et finis."],
 it:["Taglia i montanti e le traverse dal listello.","Segna la posizione delle {n} traverse sui montanti: ogni {s} cm.","Fissa ogni traversa con colla e 2 viti per lato, in squadra.","Carteggia bene gli spigoli e rifinisci."],
 de:["Schneide Holme und Sprossen aus dem Kantholz.","Markiere die {n} Sprossen auf den Holmen: alle {s} cm.","Befestige jede Sprosse mit Leim und 2 Schrauben je Seite, rechtwinklig.","Alle Kanten gut schleifen und behandeln."],
 pl:["Wytnij podłużnice i poprzeczki z kantówki.","Zaznacz {n} poprzeczek na podłużnicach: co {s} cm.","Przymocuj każdą poprzeczkę klejem i 2 wkrętami z każdej strony, pod kątem prostym.","Dobrze przeszlifuj krawędzie i wykończ."]},
PLA:{es:["Corta largueros, travesaños y patas del listón, y los paneles de arriba.","Arma el bastidor: travesaños entre los largueros, cada {s} cm.","Atornilla las patas en las esquinas, por dentro del bastidor.","Apoya los paneles, atorníllalos cada 20 cm, lija y termina."],
 fr:["Coupe longerons, traverses et pieds dans le tasseau, et les panneaux du dessus.","Monte le cadre : traverses entre les longerons, tous les {s} cm.","Visse les pieds dans les angles, à l'intérieur du cadre.","Pose les panneaux, visse-les tous les 20 cm, ponce et finis."],
 it:["Taglia longheroni, traverse e gambe dal listello, e i pannelli superiori.","Monta il telaio: traverse tra i longheroni, ogni {s} cm.","Avvita le gambe agli angoli, all'interno del telaio.","Appoggia i pannelli, avvitali ogni 20 cm, carteggia e rifinisci."],
 de:["Schneide Holme, Querlatten und Beine aus dem Kantholz und die Platten für oben zu.","Baue den Rahmen: Querlatten zwischen die Holme, alle {s} cm.","Schraube die Beine innen in die Ecken des Rahmens.","Platten auflegen, alle 20 cm verschrauben, schleifen und behandeln."],
 pl:["Wytnij podłużnice, poprzeczki i nogi z kantówki oraz panele na wierzch.","Złóż ramę: poprzeczki między podłużnicami co {s} cm.","Przykręć nogi w narożnikach, od wewnątrz ramy.","Połóż panele, przykręć co 20 cm, przeszlifuj i wykończ."]},
CHI:{es:["Corta las piezas según la lista.","Lija todas las caras antes de armar.","Si lleva bordes, pégalos y atorníllalos a la base con agujero guía.","Redondea los cantos y termina con un aceite apto para el uso."],
 fr:["Découpe les pièces selon la liste.","Ponce toutes les faces avant l'assemblage.","S'il y a des bords, colle-les et visse-les à la base avec avant-trou.","Arrondis les arêtes et finis avec une huile adaptée à l'usage."],
 it:["Taglia i pezzi secondo la distinta.","Carteggia tutte le facce prima di montare.","Se ci sono bordi, incollali e avvitali alla base con preforo.","Arrotonda gli spigoli e rifinisci con un olio adatto all'uso."],
 de:["Schneide die Teile laut Liste zu.","Alle Flächen vor dem Zusammenbau schleifen.","Falls Ränder dazugehören, mit Leim und vorgebohrten Schrauben an der Basis befestigen.","Kanten brechen und mit einem passenden Öl behandeln."],
 pl:["Wytnij elementy według listy.","Przeszlifuj wszystkie powierzchnie przed montażem.","Jeśli są boki, przyklej je i przykręć do podstawy z otworem pilotującym.","Zaokrąglij krawędzie i wykończ olejem odpowiednim do użycia."]}
};
const PASO_EXTRA={
 e:{es:"Coloca el estante inferior apoyado sobre 4 tacos atornillados a las patas.",fr:"Pose la tablette basse sur 4 tasseaux vissés aux pieds.",it:"Monta il ripiano inferiore su 4 tasselli avvitati alle gambe.",de:"Setze den Unterboden auf 4 an die Beine geschraubte Leisten.",pl:"Połóż dolną półkę na 4 klockach przykręconych do nóg."},
 b:{es:"Atornilla los soportes del respaldo por detrás de los laterales y fija el respaldo arriba.",fr:"Visse les supports du dossier derrière les côtés et fixe le dossier en haut.",it:"Avvita i supporti dello schienale dietro i fianchi e fissa lo schienale in alto.",de:"Schraube die Lehnenstützen hinten an die Seitenteile und befestige oben die Lehne.",pl:"Przykręć wsporniki oparcia z tyłu boków i zamocuj oparcie u góry."},
 t:{es:"Coloca la tapa con 2 bisagras atrás.",fr:"Pose le couvercle avec 2 charnières à l'arrière.",it:"Monta il coperchio con 2 cerniere sul retro.",de:"Montiere den Deckel hinten mit 2 Scharnieren.",pl:"Zamontuj pokrywę na 2 zawiasach z tyłu."},
 p:{es:"Atornilla el panel por detrás del marco.",fr:"Visse le panneau derrière le cadre.",it:"Avvita il pannello dietro il telaio.",de:"Schraube die Platte hinten an den Rahmen.",pl:"Przykręć panel z tyłu ramy."},
 x:{es:"Repite todo 3 veces y une los paneles con 4 bisagras.",fr:"Répète 3 fois et relie les panneaux avec 4 charnières.",it:"Ripeti 3 volte e unisci i pannelli con 4 cerniere.",de:"Alles 3-mal bauen und die Teile mit 4 Scharnieren verbinden.",pl:"Powtórz 3 razy i połącz panele 4 zawiasami."},
 r:{es:"Atornilla las 4 ruedas debajo, a 3 cm de cada esquina.",fr:"Visse les 4 roulettes dessous, à 3 cm de chaque angle.",it:"Avvita le 4 ruote sotto, a 3 cm da ogni angolo.",de:"Schraube die 4 Rollen unten fest, 3 cm von jeder Ecke.",pl:"Przykręć 4 kółka od spodu, 3 cm od każdego narożnika."}
};

/* ===================== DIBUJO ===================== */
const C0="#f7ecdc",C1="#d8a86f",C2="#c8925a",C3="#e2bb8a";
function esc(w,h){return Math.min(520/w,300/h)}
function rect(x,y,w,h,s,c){return`<rect x="${x*s}" y="${y*s}" width="${Math.max(w*s,0)}" height="${Math.max(h*s,0)}" fill="${c}" stroke="#6b4423" stroke-width="1"/>`}
