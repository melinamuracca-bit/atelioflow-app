/* ===================== MADERAS =====================
 int: sirve para interior · ext: sirve para exterior · ali: sirve para contacto con alimentos · $: precio relativo (1 a 3)
 Por idioma: [nombre, descripción, plancha (plural, para la lista de compra), listón (plural), material (para la lista de cortes)] */
const MADERAS={
pino:{int:1,ext:0,ali:0,$:1,
 es:["Pino","Blanda, económica y fácil de trabajar. La más usada para empezar. Solo para interior.","tableros alistonados de pino de 244 × 122 cm","listones de pino de 4,5 × 4,5 cm de 240 cm","Tablero de pino"],
 fr:["Pin","Tendre, économique et facile à travailler. Le plus utilisé pour débuter. Intérieur uniquement.","panneaux de pin lamellé-collé 244 × 122 cm","tasseaux de pin 4,5 × 4,5 cm de 240 cm","Panneau de pin"],
 it:["Pino","Tenero, economico e facile da lavorare. Il più usato per iniziare. Solo per interni.","pannelli lamellari di pino 244 × 122 cm","listelli di pino 4,5 × 4,5 cm da 240 cm","Pannello di pino"],
 de:["Kiefer","Weich, günstig und leicht zu bearbeiten. Ideal für den Einstieg. Nur für innen.","Kiefer-Leimholzplatten 244 × 122 cm","Kiefernkanthölzer 4,5 × 4,5 cm, 240 cm","Kiefer-Leimholz"],
 pl:["Sosna","Miękka, tania i łatwa w obróbce. Najlepsza na początek. Tylko do wnętrz.","płyty klejone sosnowe 244 × 122 cm","kantówki sosnowe 4,5 × 4,5 cm, dł. 240 cm","Płyta sosnowa"]},
haya:{int:1,ext:0,ali:1,$:2,
 es:["Haya","Dura, de veta fina y muy resistente. Ideal para mesas, sillas y cosas de cocina.","tableros alistonados de haya de 244 × 122 cm","listones de haya de 4,5 × 4,5 cm de 240 cm","Tablero de haya"],
 fr:["Hêtre","Dur, au grain fin et très résistant. Idéal pour tables, chaises et objets de cuisine.","panneaux de hêtre lamellé-collé 244 × 122 cm","tasseaux de hêtre 4,5 × 4,5 cm de 240 cm","Panneau de hêtre"],
 it:["Faggio","Duro, a grana fine e molto resistente. Ideale per tavoli, sedie e oggetti da cucina.","pannelli lamellari di faggio 244 × 122 cm","listelli di faggio 4,5 × 4,5 cm da 240 cm","Pannello di faggio"],
 de:["Buche","Hart, feinporig und sehr robust. Ideal für Tische, Stühle und Küchenhelfer.","Buche-Leimholzplatten 244 × 122 cm","Buchenkanthölzer 4,5 × 4,5 cm, 240 cm","Buche-Leimholz"],
 pl:["Buk","Twardy, drobnosłoisty i bardzo wytrzymały. Idealny na stoły, krzesła i do kuchni.","płyty klejone bukowe 244 × 122 cm","kantówki bukowe 4,5 × 4,5 cm, dł. 240 cm","Płyta bukowa"]},
roble:{int:1,ext:1,ali:1,$:3,
 es:["Roble","La más noble y durable. Más cara, pero queda para toda la vida. Sirve para interior y exterior con aceite.","tableros alistonados de roble de 244 × 122 cm","listones de roble de 4,5 × 4,5 cm de 240 cm","Tablero de roble"],
 fr:["Chêne","Le plus noble et le plus durable. Plus cher, mais pour toute une vie. Intérieur et extérieur (huilé).","panneaux de chêne lamellé-collé 244 × 122 cm","tasseaux de chêne 4,5 × 4,5 cm de 240 cm","Panneau de chêne"],
 it:["Rovere","Il più nobile e duraturo. Più caro, ma dura una vita. Per interni ed esterni (oliato).","pannelli lamellari di rovere 244 × 122 cm","listelli di rovere 4,5 × 4,5 cm da 240 cm","Pannello di rovere"],
 de:["Eiche","Das edelste und langlebigste Holz. Teurer, hält aber ein Leben lang. Innen und außen (geölt).","Eiche-Leimholzplatten 244 × 122 cm","Eichenkanthölzer 4,5 × 4,5 cm, 240 cm","Eiche-Leimholz"],
 pl:["Dąb","Najszlachetniejszy i najtrwalszy. Droższy, ale na całe życie. Do wnętrz i na zewnątrz (olejowany).","płyty klejone dębowe 244 × 122 cm","kantówki dębowe 4,5 × 4,5 cm, dł. 240 cm","Płyta dębowa"]},
abedul:{int:1,ext:0,ali:0,$:2,
 es:["Contrachapado de abedul","Muy estable (no se tuerce) y de canto lindo a la vista. Estilo moderno y nórdico. Para interior.","tableros de contrachapado de abedul de 244 × 122 cm","listones de haya de 4,5 × 4,5 cm de 240 cm","Contrachapado de abedul"],
 fr:["Contreplaqué bouleau","Très stable (ne se déforme pas), chant apparent élégant. Style moderne et scandinave. Intérieur.","panneaux de contreplaqué bouleau 244 × 122 cm","tasseaux de hêtre 4,5 × 4,5 cm de 240 cm","Contreplaqué bouleau"],
 it:["Multistrato di betulla","Molto stabile (non si deforma), bordo a vista elegante. Stile moderno e nordico. Per interni.","pannelli di multistrato di betulla 244 × 122 cm","listelli di faggio 4,5 × 4,5 cm da 240 cm","Multistrato di betulla"],
 de:["Birken-Multiplex","Sehr formstabil, schöne sichtbare Kanten. Moderner, skandinavischer Stil. Für innen.","Birken-Multiplexplatten 244 × 122 cm","Buchenkanthölzer 4,5 × 4,5 cm, 240 cm","Birken-Multiplex"],
 pl:["Sklejka brzozowa","Bardzo stabilna (nie paczy się), ładne krawędzie na widoku. Styl nowoczesny, skandynawski. Do wnętrz.","płyty sklejki brzozowej 244 × 122 cm","kantówki bukowe 4,5 × 4,5 cm, dł. 240 cm","Sklejka brzozowa"]},
mdf:{int:1,ext:0,ali:0,$:1,
 es:["MDF","Liso y barato, perfecto para pintar. No le gusta la humedad: solo para interior seco.","tableros de MDF de 244 × 122 cm","listones de pino de 4,5 × 4,5 cm de 240 cm","MDF"],
 fr:["MDF","Lisse et bon marché, parfait à peindre. Craint l'humidité : intérieur sec uniquement.","panneaux de MDF 244 × 122 cm","tasseaux de pin 4,5 × 4,5 cm de 240 cm","MDF"],
 it:["MDF","Liscio ed economico, perfetto da verniciare. Teme l'umidità: solo interni asciutti.","pannelli di MDF 244 × 122 cm","listelli di pino 4,5 × 4,5 cm da 240 cm","MDF"],
 de:["MDF","Glatt und günstig, perfekt zum Lackieren. Verträgt keine Feuchtigkeit: nur für trockene Innenräume.","MDF-Platten 244 × 122 cm","Kiefernkanthölzer 4,5 × 4,5 cm, 240 cm","MDF"],
 pl:["MDF","Gładka i tania, idealna do malowania. Nie lubi wilgoci: tylko do suchych wnętrz.","płyty MDF 244 × 122 cm","kantówki sosnowe 4,5 × 4,5 cm, dł. 240 cm","MDF"]},
alerce:{int:1,ext:1,ali:0,$:2,
 es:["Pino tratado o alerce","Preparada para la intemperie: lluvia, sol y tierra. La indicada para jardín y balcón.","tablas de pino tratado o alerce (equivalente a 244 × 122 cm)","listones de pino tratado o alerce de 4,5 × 4,5 cm de 240 cm","Pino tratado / alerce"],
 fr:["Pin traité ou mélèze","Fait pour l'extérieur : pluie, soleil et terre. Le bon choix pour le jardin et le balcon.","planches de pin traité ou mélèze (équivalent 244 × 122 cm)","tasseaux de pin traité ou mélèze 4,5 × 4,5 cm de 240 cm","Pin traité / mélèze"],
 it:["Pino impregnato o larice","Pensato per l'esterno: pioggia, sole e terra. La scelta giusta per giardino e balcone.","tavole di pino impregnato o larice (equivalente 244 × 122 cm)","listelli di pino impregnato o larice 4,5 × 4,5 cm da 240 cm","Pino impregnato / larice"],
 de:["Druckimprägnierte Kiefer oder Lärche","Für draußen gemacht: Regen, Sonne und Erde. Die richtige Wahl für Garten und Balkon.","Bretter aus imprägnierter Kiefer oder Lärche (entspricht 244 × 122 cm)","Kanthölzer aus imprägnierter Kiefer oder Lärche 4,5 × 4,5 cm, 240 cm","Imprägnierte Kiefer / Lärche"],
 pl:["Sosna impregnowana lub modrzew","Odporna na warunki zewnętrzne: deszcz, słońce i ziemię. Najlepsza do ogrodu i na balkon.","deski z sosny impregnowanej lub modrzewia (odpowiednik 244 × 122 cm)","kantówki z sosny impregnowanej lub modrzewia 4,5 × 4,5 cm, dł. 240 cm","Sosna impregnowana / modrzew"]}
};
const TX_MAD={
 es:{madera:"Madera",recomendada:"recomendada",otras:"Otras maderas",noExt:"Atención: esta madera no aguanta la intemperie. Para exterior elige pino tratado, alerce o roble.",noAli:"Atención: para algo que toca alimentos usa una madera dura y cerrada, como haya o roble. El pino absorbe olores y se marca.",herrajes:"Herrajes y extras",foto:"La foto es de referencia: el mueble queda con la madera que elijas."},
 fr:{madera:"Bois",recomendada:"recommandé",otras:"Autres bois",noExt:"Attention : ce bois ne résiste pas aux intempéries. Pour l'extérieur, choisis pin traité, mélèze ou chêne.",noAli:"Attention : pour un objet en contact avec les aliments, choisis un bois dur et fermé comme le hêtre ou le chêne.",herrajes:"Quincaillerie et accessoires",foto:"Photo d'illustration : le meuble aura le bois que tu choisis."},
 it:{madera:"Legno",recomendada:"consigliato",otras:"Altri legni",noExt:"Attenzione: questo legno non resiste alle intemperie. Per l'esterno scegli pino impregnato, larice o rovere.",noAli:"Attenzione: per oggetti a contatto con il cibo usa un legno duro e compatto come faggio o rovere.",herrajes:"Ferramenta e accessori",foto:"La foto è indicativa: il mobile avrà il legno che scegli."},
 de:{madera:"Holz",recomendada:"empfohlen",otras:"Andere Hölzer",noExt:"Achtung: Dieses Holz ist nicht wetterfest. Für draußen imprägnierte Kiefer, Lärche oder Eiche wählen.",noAli:"Achtung: Für Lebensmittelkontakt ein hartes, feinporiges Holz wie Buche oder Eiche verwenden.",herrajes:"Beschläge und Zubehör",foto:"Beispielfoto: Das Möbel bekommt das Holz, das du wählst."},
 pl:{madera:"Drewno",recomendada:"polecane",otras:"Inne drewno",noExt:"Uwaga: to drewno nie jest odporne na warunki zewnętrzne. Na zewnątrz wybierz sosnę impregnowaną, modrzew lub dąb.",noAli:"Uwaga: do kontaktu z żywnością użyj twardego drewna, np. buku lub dębu.",herrajes:"Okucia i dodatki",foto:"Zdjęcie poglądowe: mebel będzie z wybranego drewna."}
};
