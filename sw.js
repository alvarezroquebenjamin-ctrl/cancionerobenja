// Número de versión de la copia guardada en el celular.
const CACHE_NAME = 'cancionero-v68';

// LA LISTA GIGANTE (Acá tenés que poner TODO)
const urlsToCache = [
  // 1. Lo principal
  '/cancionerobenja/',
  '/cancionerobenja/index.html',
  '/cancionerobenja/navbar.html',
  '/cancionerobenja/css/cancionero.css',
  '/cancionerobenja/scripts/cancionero.js',
  '/cancionerobenja/scripts/letras-buscador.js',
  '/cancionerobenja/images/logo-schoenstatt-png.png',
  '/cancionerobenja/images/foto-cpk.jpg', 
  '/cancionerobenja/crear-programa.html',
  '/cancionerobenja/programa-full.html',
  '/cancionerobenja/programa-acordes.html',
  '/cancionerobenja/programa-texto.html',

  // 1.1. Secciones
  '/cancionerobenja/01-entrada.html',
    '/cancionerobenja/02-perdon.html',
    '/cancionerobenja/03-gloria.html',
    '/cancionerobenja/04-salmos.html',
    '/cancionerobenja/05-aleluya.html',
    '/cancionerobenja/06-ofertorio.html',
    '/cancionerobenja/07-santo.html',
    '/cancionerobenja/08-padrenuestro.html',
    '/cancionerobenja/09-cordero.html',
    '/cancionerobenja/10-comunion.html',
    '/cancionerobenja/11-meditacion.html',
    '/cancionerobenja/12-salida.html',
    '/cancionerobenja/13-marianos.html',
    '/cancionerobenja/14-envio.html',
    '/cancionerobenja/15-espiritu-santo.html',
    '/cancionerobenja/16-adoracion.html',
    '/cancionerobenja/17-jm.html',
    '/cancionerobenja/18-jf.html',
    '/cancionerobenja/19-indice-alfabetico.html',
    '/cancionerobenja/20-albumes.html',
    '/cancionerobenja/donaciones.html',
    '/cancionerobenja/manual-de-uso.html',
    '/cancionerobenja/sugerencias.html',
  
  // 2. Las páginas de los álbumes
  '/cancionerobenja/20-albumes.html',
  '/cancionerobenja/albumes/tierra-nueva-de-la-trinidad.html',
  '/cancionerobenja/albumes/quiero-construirte-una-casa-señor.html',
  '/cancionerobenja/albumes/hoy-quiero-cantarte.html',
  '/cancionerobenja/albumes/santuario-corazon.html',
  '/cancionerobenja/albumes/como-un-niño.html',
  '/cancionerobenja/albumes/porta.html',
  '/cancionerobenja/albumes/ciudad-multicor.html',
  '/cancionerobenja/albumes/en-tus-ojos.html',
  '/cancionerobenja/albumes/queda-entre-nosotros.html',
  '/cancionerobenja/albumes/para-darlo-a-los-demas.html',
  '/cancionerobenja/albumes/tiempo-de-alianza.html',
  '/cancionerobenja/albumes/contigo-+-feliz.html',
  '/cancionerobenja/albumes/nos-junta-el-sol.html',
  '/cancionerobenja/albumes/jm-argentina.html',
  '/cancionerobenja/albumes/vive-dios.html',
  '/cancionerobenja/albumes/berit-1.html',
  '/cancionerobenja/albumes/berit-2.html',
  '/cancionerobenja/albumes/de-peregrinos-y-mediodias.html',
  '/cancionerobenja/albumes/vengan-a-mi.html',

  // 3. Las portadas de los álbumes (¡VITAL PARA QUE SE VEAN!)
  '/cancionerobenja/albumes/files/portada-tierra-nueva-de-la-trinidad.jpg',
'/cancionerobenja/albumes/files/portada-quiero-construirte-una-casa-señor.jpg',
'/cancionerobenja/albumes/files/portada-hoy-quiero-cantarte.jpg',
'/cancionerobenja/albumes/files/portada-santuario-corazon.jpg',
'/cancionerobenja/albumes/files/portada-como-un-niño.jpg',
'/cancionerobenja/albumes/files/portada-porta.jpg',
'/cancionerobenja/albumes/files/portada-ciudad-multicor.jpg',
'/cancionerobenja/albumes/files/portada-en-tus-ojos.jpg',
'/cancionerobenja/albumes/files/portada-queda-entre-nosotros.jpg',
'/cancionerobenja/albumes/files/portada-para-darlo-a-los-demas.jpg',
'/cancionerobenja/albumes/files/portada-tiempo-de-alianza.jpg',
'/cancionerobenja/albumes/files/portada-contigo-+-feliz.jpg',
'/cancionerobenja/albumes/files/portada-nos-junta-el-sol.jpg',
'/cancionerobenja/albumes/files/portada-jm-argentina.jpg',
'/cancionerobenja/albumes/files/portada-vive-dios.jpg',
'/cancionerobenja/albumes/files/portada-berit-1.jpg',
'/cancionerobenja/albumes/files/portada-berit-2.jpg',
'/cancionerobenja/albumes/files/portada-de-peregrinos-y-mediodias.jpg',
'/cancionerobenja/albumes/files/portada-vengan-a-mi.jpg',

  // 4. Las canciones individuales
  '/cancionerobenja/meditacion/a-el-la-gloria.html',
'/cancionerobenja/marianos/a-tanto-amor.html',
'/cancionerobenja/meditacion/a-ti-te-alabo.html',
'/cancionerobenja/meditacion/a-tus-pies.html',
'/cancionerobenja/meditacion/abramos.html',
'/cancionerobenja/marianos/abrazada-a-ti-en-tu-cruz.html',
'/cancionerobenja/jf/abrazo-de-padre.html',
'/cancionerobenja/comunion/abre.html',
'/cancionerobenja/meditacion/acogeme.html',
'/cancionerobenja/comunion/acuerdate-de-mi.html',
'/cancionerobenja/comunion/al-servicio-de-aquel.html',
'/cancionerobenja/adoracion/alabado-sea-el-santisimo.html',
'/cancionerobenja/meditacion/alabenlo.html',
'/cancionerobenja/aleluya/aleluya-busca-primero.html',
'/cancionerobenja/aleluya/aleluya-cada-palabra.html',
'/cancionerobenja/aleluya/aleluya-cantad-alegres.html',
'/cancionerobenja/aleluya/aleluya-comun.html',
'/cancionerobenja/aleluya/aleluya-cuaresma.html',
'/cancionerobenja/aleluya/aleluya-jlg.html',
'/cancionerobenja/aleluya/aleluya-yo-soy-el-maestro.html',
'/cancionerobenja/meditacion/algo-de-paz.html',
'/cancionerobenja/ofertorio/alimento-que-da-vida.html',
'/cancionerobenja/meditacion/alma-de-cristo.html',
'/cancionerobenja/entrada/alma-misionera.html',
'/cancionerobenja/comunion/alza-mi-paz.html',
'/cancionerobenja/comunion/alzar-banderas.html',
'/cancionerobenja/meditacion/amanecer.html',
'/cancionerobenja/meditacion/amigo.html',
'/cancionerobenja/comunion/apareces.html',
'/cancionerobenja/meditacion/apostol-de-jesucristo.html',
'/cancionerobenja/meditacion/arde.html',
'/cancionerobenja/meditacion/arde-san-jose.html',
'/cancionerobenja/salida/avanza-reina.html',
'/cancionerobenja/salida/ave-maria.html',
'/cancionerobenja/meditacion/baja-hasta-lo-mas-hondo.html',
'/cancionerobenja/meditacion/barro-soy.html',
'/cancionerobenja/meditacion/cae-el-agua.html',
'/cancionerobenja/comunion/caminando.html',
'/cancionerobenja/meditacion/caminho-de-eternidade.html',
'/cancionerobenja/comunion/camino-verdad-y-vida.html',
'/cancionerobenja/comunion/cantaro-niño.html',
'/cancionerobenja/meditacion/cara-a-cara.html',
'/cancionerobenja/meditacion/cayado-de-amor.html',
'/cancionerobenja/entrada/celebremos.html',
'/cancionerobenja/comunion/cena-de-jueves.html',
'/cancionerobenja/ofertorio/cinco-panes.html',
'/cancionerobenja/comunion/clarifica-te.html',
'/cancionerobenja/ofertorio/comenzaste-a-hacerte-pan.html',
'/cancionerobenja/comunion/como-antes-mas-que-antes.html',
'/cancionerobenja/comunion/como-un-niño.html',
'/cancionerobenja/comunion/con-vos.html',
'/cancionerobenja/meditacion/confiare-en-tu-amor.html',
'/cancionerobenja/meditacion/conozco-tu-corazon.html',
'/cancionerobenja/jm/corazon-de-fuego.html',
'/cancionerobenja/cordero/cordero1.html',
'/cancionerobenja/cordero/cordero2.html',
'/cancionerobenja/cordero/cordero3.html',
'/cancionerobenja/cordero/cordero4.html',
'/cancionerobenja/cordero/cordero5.html',
'/cancionerobenja/comunion/creemos-oh-dios.html',
'/cancionerobenja/meditacion/cristo-calla.html',
'/cancionerobenja/entrada/cristo-joven.html',
'/cancionerobenja/meditacion/cristo-reina.html',
'/cancionerobenja/meditacion/cristo-rey.html',
'/cancionerobenja/comunion/dame-tu-si.html',
'/cancionerobenja/meditacion/dame-tus-ojos.html',
'/cancionerobenja/comunion/de-cirene.html',
'/cancionerobenja/entrada/deja-que-nazca.html',
'/cancionerobenja/comunion/dejate.html',
'/cancionerobenja/meditacion/derrama.html',
'/cancionerobenja/comunion/despues-de-caer.html',
'/cancionerobenja/meditacion/digno-de-alabar.html',
'/cancionerobenja/meditacion/dime-rey.html',
'/cancionerobenja/salida/dios-te-salve.html',
'/cancionerobenja/comunion/ego-paulus.html',
'/cancionerobenja/marianos/el-diario-de-maria.html',
'/cancionerobenja/entrada/el-dios-de-la-vida.html',
'/cancionerobenja/meditacion/el-me-miro.html',
'/cancionerobenja/meditacion/el-mismo-huerto.html',
'/cancionerobenja/entrada/el-pulso-de-dios.html',
'/cancionerobenja/comunion/el-que-muere-por-mi.html',
'/cancionerobenja/comunion/el-sale-a-tu-encuentro.html',
'/cancionerobenja/comunion/emaus.html',
'/cancionerobenja/comunion/en-cristo-somos-uno.html',
'/cancionerobenja/entrada/en-el-nombre-de-dios.html',
'/cancionerobenja/entrada/en-el-nombre-del-padre.html',
'/cancionerobenja/comunion/en-mi-getsemani.html',
'/cancionerobenja/meditacion/en-la-palma-de-su-mano.html',
'/cancionerobenja/meditacion/en-ti.html',
'/cancionerobenja/meditacion/en-ti-descansar.html',
'/cancionerobenja/meditacion/en-tu-misericordia.html',
'/cancionerobenja/comunion/en-tus-ojos.html',
'/cancionerobenja/comunion/enciende-nuestra-mision.html',
'/cancionerobenja/comunion/eres.html',
'/cancionerobenja/comunion/es-aqui.html',
'/cancionerobenja/meditacion/esa-flor-siempre-de-pie.html',
'/cancionerobenja/comunion/esclava-de-mi-salvador.html',
'/cancionerobenja/meditacion/escuchame-dios.html',
'/cancionerobenja/meditacion/esperanza.html',
'/cancionerobenja/espiritu-santo/espiritu-santo.html',
'/cancionerobenja/espiritu-santo/espiritu-desciende.html',
'/cancionerobenja/comunion/estamos-aqui.html',
'/cancionerobenja/comunion/estandarte.html',
'/cancionerobenja/meditacion/estar-con-el.html',
'/cancionerobenja/salida/este-es-mi-hogar.html',
'/cancionerobenja/ofertorio/esto-que-soy-esto-te-doy.html',
'/cancionerobenja/salmos/exodo-15.html',
'/cancionerobenja/meditacion/extiende-tu-mano.html',
'/cancionerobenja/meditacion/extranjeros.html',
'/cancionerobenja/comunion/frente-a-ti.html',
'/cancionerobenja/espiritu-santo/fuego-santo.html',
'/cancionerobenja/jf/generacion-fundadora.html',
'/cancionerobenja/gloria/gloria-1.html',
'/cancionerobenja/gloria/gloria-2.html',
'/cancionerobenja/gloria/gloria-3.html',
'/cancionerobenja/gloria/gloria-4.html',
'/cancionerobenja/comunion/ha-sido-largo-el-viaje.html',
'/cancionerobenja/comunion/hagase-mi-paz.html',
'/cancionerobenja/meditacion/hago-nuevas-todas-las-cosas.html',
'/cancionerobenja/comunion/hasta-que-el-mundo-arda-por-el.html',
'/cancionerobenja/salida/hay-un-rio-de-vida.html',
'/cancionerobenja/meditacion/haz-llover.html',
'/cancionerobenja/meditacion/haz-llover-x-que-se-abra-el-cielo.html',
'/cancionerobenja/jm/herencia.html',
'/cancionerobenja/meditacion/hijo-amado.html',
'/cancionerobenja/jm/himno-de-jose-engling.html',
'/cancionerobenja/meditacion/hoy-quiero-mirarte.html',
'/cancionerobenja/comunion/hoy-vivo.html',
'/cancionerobenja/meditacion/huracan.html',
'/cancionerobenja/salida/ignis-mariae.html',
'/cancionerobenja/meditacion/jesus.html',
'/cancionerobenja/meditacion/jesus-berit2.html',
'/cancionerobenja/comunion/jesus-y-pedro.html',
'/cancionerobenja/salida/junto-a-ti-maria.html',
'/cancionerobenja/ofertorio/juntos-nos-acercamos.html',
'/cancionerobenja/comunion/juremos-con-gloria-morir.html',
'/cancionerobenja/salida/la-de-siempre.html',
'/cancionerobenja/meditacion/la-luz-de-jesus.html',
'/cancionerobenja/comunion/la-niña-de-tus-ojos.html',
'/cancionerobenja/comunion/labor-del-apostol.html',
'/cancionerobenja/gloria/letanias.html',
'/cancionerobenja/comunion/lienzo.html',
'/cancionerobenja/meditacion/llevame-a-la-cruz-nadie-igual.html',
'/cancionerobenja/meditacion/lo-que-importa-es-el-amor.html',
'/cancionerobenja/meditacion/magnificat.html',
'/cancionerobenja/comunion/mais-longe.html',
'/cancionerobenja/comunion/mais-longe-español.html',
'/cancionerobenja/salida/mar-adentro.html',
'/cancionerobenja/espiritu-santo/maranatha.html',
'/cancionerobenja/meditacion/maravillas-hizo-en-mi.html',
'/cancionerobenja/marianos/maria-servus-mariae.html',
'/cancionerobenja/salida/maria-de-la-alianza.html',
'/cancionerobenja/marianos/maria-esta-pasando-por-aqui.html',
'/cancionerobenja/comunion/maria-madre.html',
'/cancionerobenja/comunion/maria-tierra-del-padre.html',
'/cancionerobenja/comunion/maria-vai.html',
'/cancionerobenja/comunion/mas-alla-del-mar.html',
'/cancionerobenja/meditacion/me-llamaste-amigo.html',
'/cancionerobenja/meditacion/me-quieres.html',
'/cancionerobenja/meditacion/mi-110.html',
'/cancionerobenja/meditacion/mi-alma-descansa-en-ti.html',
'/cancionerobenja/meditacion/mi-entrega-a-ti.html',
'/cancionerobenja/meditacion/milagro-de-amor.html',
'/cancionerobenja/salida/misioneros.html',
'/cancionerobenja/meditacion/nada-te-turbe.html',
'/cancionerobenja/meditacion/nadie-te-ama-como-yo.html',
'/cancionerobenja/comunion/no-hay-amor-mas-grande.html',
'/cancionerobenja/meditacion/no-mueras-hermano.html',
'/cancionerobenja/meditacion/no-os-preocupeis.html',
'/cancionerobenja/meditacion/no-te-canses.html',
'/cancionerobenja/comunion/no-temas.html',
'/cancionerobenja/meditacion/no-tienen-vino.html',
'/cancionerobenja/meditacion/noche.html',
'/cancionerobenja/comunion/nuestra-alianza.html',
'/cancionerobenja/ofertorio/nuestra-fe-en-tu-amor.html',
'/cancionerobenja/ofertorio/oh-padre.html',
'/cancionerobenja/ofertorio/oh-señor.html',
'/cancionerobenja/meditacion/oracion-de-confianza.html',
'/cancionerobenja/marianos/oracion-de-consagracion.html',
'/cancionerobenja/jm/oracion-de-franz-reinisch.html',
'/cancionerobenja/padrenuestro/padrenuestro.html',
'/cancionerobenja/ofertorio/para-darlo-a-los-demas.html',
'/cancionerobenja/comunion/para-que-todos-tengan-vida.html',
'/cancionerobenja/comunion/pasion-que-transforma.html',
'/cancionerobenja/meditacion/paz.html',
'/cancionerobenja/meditacion/perdon-helena.html',
'/cancionerobenja/perdon/perdon-1.html',
'/cancionerobenja/perdon/perdon-2.html',
'/cancionerobenja/perdon/perdon-3-renuevame.html',
'/cancionerobenja/perdon/perdon-4-una-vez-mas-rezare.html',
'/cancionerobenja/perdon/perdon-5-dejame-nacer.html',
'/cancionerobenja/comunion/perfume-a-tus-pies.html',
'/cancionerobenja/meditacion/permanecer-en-ti.html',
'/cancionerobenja/comunion/pescador-de-hombres.html',
'/cancionerobenja/meditacion/por-que-lloras.html',
'/cancionerobenja/meditacion/por-un-solo-momento.html',
'/cancionerobenja/gloria/pregon-pascual.html',
'/cancionerobenja/meditacion/puer-et-pater.html',
'/cancionerobenja/entrada/que-lindo-llegar-cantando.html',
'/cancionerobenja/espiritu-santo/que-se-abra-el-cielo.html',
'/cancionerobenja/comunion/quedate-señor.html',
'/cancionerobenja/meditacion/quiero-adorarte.html',
'/cancionerobenja/meditacion/quiero-ser-santo.html',
'/cancionerobenja/comunion/quiero-ser-tu-amigo-jesucristo.html',
'/cancionerobenja/meditacion/regalanos.html',
'/cancionerobenja/salida/reina-de-mi-corazon.html',
'/cancionerobenja/marianos/reina-y-madre.html',
'/cancionerobenja/comunion/renace-la-vida-y-el-corazon.html',
'/cancionerobenja/meditacion/restauranos.html',
'/cancionerobenja/comunion/rompe-el-silencio.html',
'/cancionerobenja/comunion/sal-y-luz.html',
'/cancionerobenja/salmos/salmo-18.html',
'/cancionerobenja/salmos/salmo-28.html',
'/cancionerobenja/salmos/salmo-30.html',
'/cancionerobenja/salmos/salmo-34.html',
'/cancionerobenja/salmos/salmo-41.html',
'/cancionerobenja/salmos/salmo-103.html',
'/cancionerobenja/salmos/salmo-115.html',
'/cancionerobenja/salmos/salmo-117.html',
'/cancionerobenja/meditacion/saname.html',
'/cancionerobenja/santo/santo1.html',
'/cancionerobenja/santo/santo2.html',
'/cancionerobenja/santo/santo3.html',
'/cancionerobenja/santo/santo4.html',
'/cancionerobenja/santo/santo5.html',
'/cancionerobenja/santo/santo6.html',
'/cancionerobenja/santo/santo7.html',
'/cancionerobenja/comunion/se-en-quien-he-puesto-mi-confianza.html',
'/cancionerobenja/marianos/se-llama-maria.html',
'/cancionerobenja/comunion/sentidos.html',
'/cancionerobenja/meditacion/señor-de-la-paz.html',
'/cancionerobenja/comunion/sera-dios.html',
'/cancionerobenja/comunion/si-amo-mi-vida.html',
'/cancionerobenja/comunion/si-quieres-te-acompaño-en-el-camino.html',
'/cancionerobenja/meditacion/si-rasgaras.html',
'/cancionerobenja/meditacion/siempre-has-sido-tu.html',
'/cancionerobenja/comunion/siempre-para-ti.html',
'/cancionerobenja/meditacion/sigueme.html',
'/cancionerobenja/comunion/silencio-en-el-calvario.html',
'/cancionerobenja/meditacion/silencio-en-la-cruz.html',
'/cancionerobenja/meditacion/silencio-fecundo.html',
'/cancionerobenja/comunion/sin-fronteras.html',
'/cancionerobenja/salida/sobre-el-mar.html',
'/cancionerobenja/comunion/sobre-el-mar-berit2.html',
'/cancionerobenja/meditacion/soledad.html',
'/cancionerobenja/meditacion/solo-por-hoy.html',
'/cancionerobenja/meditacion/solo-tu.html',
'/cancionerobenja/comunion/somos-jm-somos-iglesia.html',
'/cancionerobenja/comunion/soñar.html',
'/cancionerobenja/meditacion/sopla.html',
'/cancionerobenja/meditacion/stabat.html',
'/cancionerobenja/meditacion/su-canto.html',
'/cancionerobenja/meditacion/subido-al-sicomoro.html',
'/cancionerobenja/meditacion/supe-que-me-amabas.html',
'/cancionerobenja/meditacion/surge-valentia.html',
'/cancionerobenja/jf/talita-kum.html',
'/cancionerobenja/meditacion/tambien-hoy.html',
'/cancionerobenja/aleluya/te-adoramos-cristo.html',
'/cancionerobenja/meditacion/te-alabo.html',
'/cancionerobenja/meditacion/te-encontre.html',
'/cancionerobenja/comunion/te-estaba-esperando.html',
'/cancionerobenja/comunion/te-veo.html',
'/cancionerobenja/meditacion/tempestad.html',
'/cancionerobenja/ofertorio/toma-señor.html',
'/cancionerobenja/ofertorio/tomame.html',
'/cancionerobenja/meditacion/torrente-de-vida.html',
'/cancionerobenja/meditacion/transforma-mi-casa-en-tu-hogar.html',
'/cancionerobenja/meditacion/transformacion-en-pentecostes.html',
'/cancionerobenja/comunion/tu-amor.html',
'/cancionerobenja/meditacion/tu-el-unico-rey.html',
'/cancionerobenja/meditacion/tu-estas-aqui-de-tal-manera.html',
'/cancionerobenja/comunion/tu-luz.html',
'/cancionerobenja/meditacion/tu-luz-signos-de-amor.html',
'/cancionerobenja/meditacion/tu-modo.html',
'/cancionerobenja/aleluya/tu-palabra-señor-es-la-verdad.html',
'/cancionerobenja/meditacion/tu-voluntad.html',
'/cancionerobenja/meditacion/tu-voluntad-servus.html',
'/cancionerobenja/entrada/un-nuevo-sol.html',
'/cancionerobenja/meditacion/una-cuerda-menos.html',
'/cancionerobenja/comunion/una-gota-de-agua.html',
'/cancionerobenja/meditacion/velad-por-mi.html',
'/cancionerobenja/espiritu-santo/ven-espiritu-de-amor.html',
'/cancionerobenja/espiritu-santo/ven-espiritu-divino.html',
'/cancionerobenja/espiritu-santo/ven-espiritu-santo.html',
'/cancionerobenja/comunion/ven-jesus-de-nazareth.html',
'/cancionerobenja/comunion/ven-pastor.html',
'/cancionerobenja/salida/ven-y-reina-madre-de-dios.html',
'/cancionerobenja/meditacion/ven-y-sigueme.html',
'/cancionerobenja/meditacion/ven-y-veras.html',
'/cancionerobenja/meditacion/vengan-a-mi.html',
'/cancionerobenja/comunion/vengan-y-coman.html',
'/cancionerobenja/meditacion/vengo-a-adorarte.html',
'/cancionerobenja/meditacion/veras-cosas-mayores.html',
'/cancionerobenja/comunion/vida-en-abundancia.html',
'/cancionerobenja/espiritu-santo/viento-de-dios.html',
'/cancionerobenja/meditacion/vivir-amando.html',
'/cancionerobenja/espiritu-santo/voces-de-esperanza.html',
'/cancionerobenja/meditacion/vuelve-a-mi.html',
'/cancionerobenja/meditacion/vuelvo-a-ti.html',
'/cancionerobenja/comunion/ya-es-hora.html',
'/cancionerobenja/comunion/yo-soy-el-mar.html',

//4.1. Canciones de albumes
'/cancionerobenja/tierra-nueva-de-la-trinidad/agradecimiento.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/señor-de-mi-barca.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/cristo-del-calvario.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/hacia-ti.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/estas-dentro-de-mi.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/espiritu-santo-hacia-el-padre.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/tierra-nueva-de-la-trinidad.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/quien-me-quiera-seguir.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/confio.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/madre-aqui-estoy.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/solo-basta-dios.html',
'/cancionerobenja/tierra-nueva-de-la-trinidad/por-ti-hija-de-sion.html',

'/cancionerobenja/quiero-construirte-una-casa-señor/quiero-construirte-una-casa-señor.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/desierto.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/quien-eres-tu.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/madre-aqui-estoy-qcucs.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/mi-señor-mi-dios.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/ofrenda.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/venid-a-mi.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/siervo-de-dios.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/ven-y-veras-qcucs.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/pasas-madre.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/encuentro.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/con-la-vuelta-del-sol.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/pastor-y-cordero.html',
'/cancionerobenja/quiero-construirte-una-casa-señor/si-pudiera.html',

'/cancionerobenja/porta/de-una-historia-entre-dos.html',
'/cancionerobenja/porta/confia.html',
'/cancionerobenja/porta/entrega.html',
'/cancionerobenja/porta/maria-luz-de-esperanza.html',
'/cancionerobenja/porta/contigo-maria.html',

'/cancionerobenja/hoy-quiero-cantarte/tu-canto.html',
'/cancionerobenja/hoy-quiero-cantarte/brille-tu-luz-señor.html',
'/cancionerobenja/hoy-quiero-cantarte/que-el-fuego-se-transforme.html',
'/cancionerobenja/hoy-quiero-cantarte/vivir-en-ti.html',
'/cancionerobenja/hoy-quiero-cantarte/esperaban-en-jerusalen.html',
'/cancionerobenja/hoy-quiero-cantarte/señor-de-mis-silencios.html',
'/cancionerobenja/hoy-quiero-cantarte/maria-de-la-trinidad.html',
'/cancionerobenja/hoy-quiero-cantarte/de-mi-vida-eres-el-sol.html',
'/cancionerobenja/hoy-quiero-cantarte/primera-misionera.html',
'/cancionerobenja/hoy-quiero-cantarte/regreso.html',
'/cancionerobenja/hoy-quiero-cantarte/quiero-decir-tu-nombre.html',
'/cancionerobenja/hoy-quiero-cantarte/buenas-noches-padre-dios.html',

'/cancionerobenja/santuario-corazon/amen-del-padre.html',
'/cancionerobenja/santuario-corazon/argentina-nos-necesita.html',
'/cancionerobenja/santuario-corazon/en-tus-manos.html',
'/cancionerobenja/santuario-corazon/espiritu-conquistado.html',
'/cancionerobenja/santuario-corazon/ave-imperatrix.html',
'/cancionerobenja/santuario-corazon/jardin-oculto.html',

'/cancionerobenja/como-un-niño/bendita-eres-madre.html',
'/cancionerobenja/como-un-niño/es-el-señor.html',
'/cancionerobenja/como-un-niño/haz-que-el-sol-de-cristo.html',
'/cancionerobenja/como-un-niño/por-tu-pureza.html',
'/cancionerobenja/como-un-niño/lazaro.html',
'/cancionerobenja/como-un-niño/rema.html',
'/cancionerobenja/como-un-niño/cancion-de-elias.html',
'/cancionerobenja/como-un-niño/amar.html',
'/cancionerobenja/como-un-niño/mi-buen-pastor.html',
'/cancionerobenja/como-un-niño/por-ti-con-alegria.html',
'/cancionerobenja/como-un-niño/te-adoro-con-fe.html',
'/cancionerobenja/como-un-niño/lo-nuestro.html',
'/cancionerobenja/como-un-niño/al-caer-la-tarde.html',
'/cancionerobenja/como-un-niño/mar-adentro-cun.html',
'/cancionerobenja/como-un-niño/hijos.html',
'/cancionerobenja/como-un-niño/asemejanos-a-ti.html',
'/cancionerobenja/como-un-niño/vuela.html',
'/cancionerobenja/como-un-niño/padre-nuestro-cun.html',

'/cancionerobenja/en-tus-ojos/quiero-cantar.html',
'/cancionerobenja/en-tus-ojos/movimiento.html',
'/cancionerobenja/en-tus-ojos/de-tu-mano.html',
'/cancionerobenja/en-tus-ojos/mi-alianza-de-amor.html',
'/cancionerobenja/en-tus-ojos/navegar-la-barca.html',
'/cancionerobenja/en-tus-ojos/miraran-al-que-traspasaron.html',
'/cancionerobenja/en-tus-ojos/en-ti-señor.html',
'/cancionerobenja/en-tus-ojos/la-fuerza-en-ti.html',
'/cancionerobenja/en-tus-ojos/quedate.html',
'/cancionerobenja/en-tus-ojos/reina-de-la-mision.html',

'/cancionerobenja/ciudad-multicor/te-vuelvo-a-entregar.html',
'/cancionerobenja/ciudad-multicor/brother-to-brother.html',
'/cancionerobenja/ciudad-multicor/cuerdas-de-barro.html',
'/cancionerobenja/ciudad-multicor/vivir.html',
'/cancionerobenja/ciudad-multicor/kuarahy-ose-jevy.html',
'/cancionerobenja/ciudad-multicor/abriendo-el-sol.html',
'/cancionerobenja/ciudad-multicor/siao-multicor.html',

'/cancionerobenja/queda-entre-nosotros/corazon-+-ancho.html',
'/cancionerobenja/queda-entre-nosotros/nuevas-playas.html',
'/cancionerobenja/queda-entre-nosotros/todavia-una-vez-mas.html',

'/cancionerobenja/tiempo-de-alianza/en-manos-del-padre.html',
'/cancionerobenja/tiempo-de-alianza/milagro-en-el-jordan.html',
'/cancionerobenja/tiempo-de-alianza/tu-voz.html',

'/cancionerobenja/contigo-+-feliz/sabes-que-te-quiero.html',
'/cancionerobenja/contigo-+-feliz/maria-de-los-campos.html',
'/cancionerobenja/contigo-+-feliz/mais-feliz.html',
'/cancionerobenja/contigo-+-feliz/vem-maria-com-tua-cor.html',

'/cancionerobenja/berit-1/renuevanos-señor.html',
'/cancionerobenja/berit-1/jesus-en-ti-confio.html',

'/cancionerobenja/berit-2/stay.html',

'/cancionerobenja/vive-dios/resplandor-del-sol-eterno.html',
'/cancionerobenja/vive-dios/fica-conosco.html',
'/cancionerobenja/vive-dios/mas-alla.html',
'/cancionerobenja/vive-dios/fado-ao-amigo.html',
'/cancionerobenja/vive-dios/forevermore.html',
'/cancionerobenja/vive-dios/mae-da-confianca.html',
'/cancionerobenja/vive-dios/ven-jesus.html',
'/cancionerobenja/vive-dios/and-we-go.html',
'/cancionerobenja/vive-dios/ahi-vino-jesus.html',
'/cancionerobenja/vive-dios/maria-te-quiero-cantar.html',

'/cancionerobenja/amor-hecho-niño/como-caminar-de-nuevo.html',
'/cancionerobenja/amor-hecho-niño/amor-hecho-niño.html',
'/cancionerobenja/amor-hecho-niño/maria-de-mi-santuario.html',
'/cancionerobenja/amor-hecho-niño/amigo-del-alma.html',
'/cancionerobenja/amor-hecho-niño/te-lo-ofrezco-todo.html',
'/cancionerobenja/amor-hecho-niño/luz-de-maria.html',
'/cancionerobenja/amor-hecho-niño/oracion.html',
'/cancionerobenja/amor-hecho-niño/ha-resucitado.html',
'/cancionerobenja/amor-hecho-niño/tierna-madre-fiel.html',
'/cancionerobenja/amor-hecho-niño/eres-bueno.html',
'/cancionerobenja/amor-hecho-niño/todo-tuyo-soy.html',
'/cancionerobenja/amor-hecho-niño/sobre-la-ultima-estrella.html',
'/cancionerobenja/amor-hecho-niño/compañera-de-mi-vida.html',

// 5. Librerías externas
  'https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js'
];

// --- 1. INSTALACIÓN ---
// Descarga la lista una por una; si una falla, la ignora y sigue con el resto.
// skipWaiting() hace que la versión nueva se active enseguida (sin esperar
// a que la persona cierre todas las pestañas).
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(
        urlsToCache.map(url =>
          cache.add(url).catch(() => console.error('No se pudo guardar:', url))
        )
      )
    )
  );
});

// --- 2. ACTIVACIÓN: BORRAR LAS MOCHILAS VIEJAS ---
// Antes las versiones viejas nunca se borraban y el celular seguía
// mostrando la copia vieja. Ahora se borra todo lo que no sea la versión actual.
// Excepción: 'cancionero-cache-v1' es donde guarda el botón "Bajar Todo";
// se respeta para no borrarle a la gente lo que bajó a propósito.
const CACHES_A_CONSERVAR = [CACHE_NAME, 'cancionero-cache-v1'];
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(nombres => Promise.all(
        nombres.filter(n => !CACHES_A_CONSERVAR.includes(n)).map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

// --- 3. INTERCEPTOR ---
const MENSAJE_SIN_INTERNET = new Response(
  '<div style="text-align:center; padding:50px; font-family:sans-serif;">' +
  '<h2>¡Ups! Estás sin internet</h2>' +
  '<p>Y parece que esta canción todavía no se guardó en el celular.</p>' +
  '<a href="/cancionerobenja/">Volver al inicio</a></div>',
  { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
);
const sinInternet = () => MENSAJE_SIN_INTERNET.clone();

// Espera máxima (en ms) a internet antes de usar la copia guardada.
// Útil en una misa con mala señal: si internet tarda, se muestra lo guardado.
const ESPERA_MAXIMA = 3000;

function esCodigoDeLaPagina(url, request) {
  return request.mode === 'navigate' ||
    /\.(html|js|css|json)$/i.test(url.pathname) ||
    url.pathname.endsWith('/');
}

// Páginas, estilos y scripts: primero internet (así siempre ves la última
// versión); si no hay señal o tarda mucho, se usa la copia guardada.
async function primeroInternet(request) {
  const cache = await caches.open(CACHE_NAME);
  const red = fetch(request, { cache: 'no-cache' }).then(respuesta => {
    if (respuesta && respuesta.status === 200) cache.put(request, respuesta.clone());
    return respuesta;
  });
  const limite = new Promise(resolver => setTimeout(() => resolver(null), ESPERA_MAXIMA));
  const rapida = await Promise.race([red.catch(() => null), limite]);
  if (rapida) return rapida;

  // Sin internet (o muy lenta): primero la copia de esta versión, y si no
  // está, lo que haya bajado el botón "Bajar Todo".
  const guardada = (await cache.match(request, { ignoreSearch: true })) ||
                   (await caches.match(request, { ignoreSearch: true }));
  if (guardada) return guardada;
  return red.catch(() => sinInternet());
}

// Imágenes, fuentes, audios, PDFs y librerías: primero lo guardado
// (no cambian seguido y pesan más).
async function primeroGuardado(request) {
  const cache = await caches.open(CACHE_NAME);
  const guardada = (await cache.match(request, { ignoreSearch: true })) ||
                   (await caches.match(request, { ignoreSearch: true }));
  if (guardada) return guardada;
  try {
    const respuesta = await fetch(request);
    if (respuesta && respuesta.status === 200) cache.put(request, respuesta.clone());
    return respuesta;
  } catch (e) {
    return sinInternet();
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.headers.has('range')) return;          // audio/video: que lo maneje el navegador
  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (url.origin === self.location.origin && esCodigoDeLaPagina(url, request)) {
    event.respondWith(primeroInternet(request));
  } else {
    event.respondWith(primeroGuardado(request));
  }
});