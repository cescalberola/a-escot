<div align="center">
  <img src="icon-192.png" width="80" alt="">
  <h1>A Escot</h1>
  <p><strong>Repartix les despeses d’una quedada i descobrix qui paga a qui.</strong></p>
  <p><a href="https://cescalberola.github.io/a-escot/"><strong>Obri A Escot</strong></a> · <a href="#installació-al-mòbil">Instal·lació</a> · <a href="#desenvolupament-local">Desenvolupament</a></p>
</div>

Qui ha comprat el menjar? Qui ha portat la beguda? I si una parella ha pagat tota la compra amb una sola targeta? Amb **A Escot**, una persona apunta les aportacions des del mòbil i compartix el resultat amb la colla. La resta del grup només ha de llegir el resum.

L’aplicació està en valencià, funciona sense registre i es pot utilitzar sense cobertura després de la primera càrrega.

## De la compra al repartiment

| 1. Afegix una parella | 2. Revisa els comptes | 3. Compartix el resum en iPhone |
|:---:|:---:|:---:|
| <img src="docs/captures/nova-parella.png" width="260" alt="Formulari amb Pau i Anna com a parella i una aportació de 48 €"> | <img src="docs/captures/participants.png" width="260" alt="Quatre persones, 60 € de despesa i 15 € per persona"> | <img src="docs/captures/resum-ios.png" width="260" alt="Vista simulada d’iPhone amb el botó Compartix o guarda la imatge i el resum del Dinar de diumenge del 14/06/2026"> |

Toca **Títol de la quedada** per a posar-li un nom i triar la data. Si comences pels participants, l’app guarda la data del dia en afegir el primer. Pots editar-la en qualsevol moment, també des de **Resum**. El títol és opcional. Cada pàgina del PNG inclou les dades de la quedada.

1. En **Participants**, toca **Afegix persona o parella**. Escriu el nom i l’import que ha avançat. Inclou també qui ha aportat **0 €**.
2. Si algú ha comprat en més d’un lloc, toca **Una altra aportació**. També pots tocar la seua fitxa més tard per a corregir o afegir imports.
3. Toca **Resum**. Mentre es genera la imatge, voràs la icona d’A Escot amb un anell de càrrega. Quan estiga preparada, apareixerà automàticament amb els imports i qui paga a qui.

   - **iPhone i iPad** · Toca **Compartix o guarda la imatge** i tria **Guarda la imatge** al menú d’iOS per a desar-la en Fotos. També pots enviar-la a una altra app. Si el navegador no permet compartir fitxers, mantín premuda la imatge per a vore les opcions disponibles.
   - **Ordinador i altres dispositius** · Toca **Guarda la imatge** per a descarregar el PNG o **Compartix la imatge** per a enviar-lo des d’un navegador compatible. Si hi ha diverses pàgines, **Guarda les imatges** et permet triar quines vols descarregar.

4. Quan hàgeu quadrat els comptes, guarda el resum si el vols conservar. **Comença de zero** esborra el títol, la data, els participants i les aportacions després de demanar-te confirmació.

> **Compartix l’app** envia l’enllaç o mostra el QR perquè altres persones puguen obrir A Escot. Per a enviar els imports de la quedada, utilitza la pestanya **Resum**.

<details>
<summary>Vore el resum en navegadors amb botons separats per a compartir i guardar</summary>

<img src="docs/captures/resum.png" width="270" alt="Resum amb els botons Compartix la imatge i Guarda la imatge">

</details>

## Exemple del dinar de diumenge del 14 de juny de 2026

Pau i Anna han avançat 48 € de menjar, Marta ha pagat 12 € de beguda i Joan no ha comprat res. Són **60 € entre quatre persones**, a 15 € per cap. La parella apareix en una sola fitxa i compta com dues persones.

| Participant | Ha avançat | Part del total | Saldo |
|---|---:|---:|---:|
| Pau i Anna | 48 € | 30 € (50 %) | Reben 18 € |
| Marta | 12 € | 15 € (25 %) | Paga 3 € |
| Joan | 0 € | 15 € (25 %) | Paga 15 € |

**Joan paga 15 € a Pau i Anna, i Marta els paga 3 €.** A Escot calcula els imports. El grup tria com fer els pagaments.

<details>
<summary>Vore la imatge que rebria la colla</summary>

<img src="docs/captures/repartiment.png" width="450" alt="Resum exportat del dinar amb els dos pagaments i el detall de cada participant">

</details>

Totes les despeses es repartixen entre totes les persones. Els càlculs es fan en cèntims d’euro. Si el total no es pot dividir exactament, l’app distribuïx els cèntims sobrants perquè la suma coincidisca amb el total.

## Instal·lació al mòbil

Obri [A Escot](https://cescalberola.github.io/a-escot/) al navegador o escaneja el codi amb la càmera del mòbil.

<img src="a-escot-qr.png" width="156" alt="Codi QR per a obrir A Escot">

- **iPhone** · En Safari, toca **Compartir → Afegir a la pantalla d’inici**. Si apareix l’opció d’obrir-la com a app web, activa-la i confirma.
- **Android** · En Chrome, obri el menú **⋮** i tria **Afegir a la pantalla d’inici** o **Instal·lar l’aplicació**, segons la versió.

### Sense cobertura i actualitzacions

Obri l’app des de la icona amb connexió i espera que aparega **✓ Disponible sense connexió** al peu de la pantalla. A partir d’aleshores podràs obrir-la, introduir imports, calcular els saldos i guardar el resum en imatge sense internet, mentre el dispositiu conserve la còpia local.

Amb connexió, A Escot comprova si hi ha canvis en obrir-la, en tornar al primer pla i cada cinc minuts mentre està visible. Si hi ha un formulari obert, espera que el tanques abans d’actualitzar-se.

### On es guarden els comptes?

A Escot guarda **una sola quedada** en el `localStorage` del navegador. Els noms i els imports es processen al dispositiu. No hi ha cap servidor de comptes ni sincronització entre mòbils. Obrir l’enllaç en un altre dispositiu no transferix la quedada.

Si esborres les dades del lloc, pots perdre els comptes i la còpia sense connexió. El PNG permet consultar el resultat, però no es pot reimportar.

## Desenvolupament local

El projecte utilitza HTML, CSS i JavaScript sense dependències de compilació. Per a provar-lo amb Python 3 i Git, executa estes ordres.

```sh
git clone https://github.com/cescalberola/a-escot.git
cd a-escot
python3 -m http.server 8000 --bind 127.0.0.1
```

Obri [http://127.0.0.1:8000/](http://127.0.0.1:8000/). El mode sense connexió necessita un servidor local o HTTPS. Obrir directament el fitxer HTML no activa el servei de memòria cau.

| Fitxer | Funció |
|---|---|
| [index.html](index.html) | Interfície, càlculs, dades locals, exportació amb Canvas i comprovació d’actualitzacions. |
| [sw.js](sw.js) | Service worker que guarda els recursos necessaris per a obrir l’app sense connexió. |
| [manifest.webmanifest](manifest.webmanifest) | Nom, icones, colors i mode de visualització de l’app instal·lada. |

Per a verificar el funcionament local, reproduïx l’exemple del dinar, espera l’avís de disponibilitat sense connexió i desactiva la xarxa. Recarrega la pàgina i comprova que es mantenen els 60 € i que pots guardar el PNG.

GitHub Pages publica l’arrel de la branca `main`. Si desplegues una còpia pròpia, actualitza l’adreça de la funció `invite()` i substituïx [a-escot-qr.png](a-escot-qr.png) pel QR de la teua web.
