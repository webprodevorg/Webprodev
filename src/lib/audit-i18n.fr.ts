// v3.23 — Les mêmes 64 cartes de la radiographie en français.
// Données mesurées intactes ({var}) ; seuls les mots changent.
import type { HallazgosPack } from "./audit-i18n";

export const HALLAZGOS_FR: HallazgosPack = {
  dom_caduca_roja: {
    titulo: "Ton domaine expire dans {dias} jours",
    detalle: "Selon le registre public, le domaine cesse d'être à toi le {fecha} s'il n'est pas renouvelé.",
    queSignifica: "C'est la panne qui ne prévient jamais : si le domaine expire, site et e-mail s'éteignent du jour au lendemain. Le renouveler prend cinq minutes — encore faut-il le savoir.",
  },
  dom_caduca_aviso: {
    titulo: "Ton domaine expire bientôt : {fecha}",
    queSignifica: "À renouveler dans les prochains mois — qu'un oubli ne te surprenne pas. Un domaine expiré coupe site et e-mail d'un coup.",
  },
  dom_joven: {
    titulo: "Domaine très jeune : {meses} mois d'existence",
    detalle: "Enregistré le {fecha}, selon le registre public.",
    queSignifica: "Pas une faute, juste de la jeunesse : Google prend confiance avec les mois. En attendant, la fiche Google Business et les avis comptent double.",
  },
  dom_ok: {
    titulo: "Domaine avec du vécu : enregistré depuis {fecha}",
    detalle: "Via {registrador} · expire {caducidad}.",
    queSignifica: "Un domaine avec des années ajoute une confiance silencieuse — auprès de Google et de qui regarde la barre d'adresse.",
  },
  desc_error: {
    titulo: "Ton site répond avec l'erreur {status}",
    detalle: "L'adresse donnée aboutit à un HTTP {status}{extra}.",
    queSignifica: "Pour un client, ton site est fermé. Pas moche : fermé. Ça te coûte des clients chaque jour.",
  },
  desc_saltos: {
    titulo: "Ton adresse fait {n} sauts avant de charger",
    queSignifica: "Chaque saut, ce sont des dixièmes offerts et de la confusion pour le client. Ton site devrait répondre directement.",
  },
  ttfb_fallo: {
    titulo: "Le serveur met {ms} ms juste pour commencer à répondre",
    detalle: "Médiane de {n} mesures depuis Barcelone ({muestras} ms), en mobile. Le sain, c'est moins de 600 ms.",
    queSignifica: "Avant de montrer quoi que ce soit, ton site fait déjà attendre. Les gens qui attendent partent — surtout en données mobiles.",
  },
  ttfb_aviso: {
    titulo: "Ton serveur met {ms} ms à répondre",
    detalle: "Médiane de {n} mesures depuis Barcelone ({muestras} ms). Acceptable, mais améliorable : moins de 600 ms est recommandé.",
    queSignifica: "Ça n'effraye personne, mais ça n'aide pas non plus : chaque dixième compte quand le client compare.",
  },
  ttfb_ok: {
    titulo: "Réponse du serveur rapide ({ms} ms)",
    detalle: "Médiane de {n} mesures depuis Barcelone : {muestras} ms.",
    queSignifica: "Le serveur répond avant que le client cligne des yeux. Bien.",
  },
  noindex: {
    titulo: "Ton site dit à Google de NE PAS l'afficher",
    detalle: "La balise robots dit « {robots} » — presque toujours un oubli de la construction du site.",
    queSignifica: "C'est le défaut le plus grave qu'un site puisse avoir : tu existes, mais tu as demandé à ne pas apparaître dans le moteur de recherche. Révision urgente.",
  },
  sin_title: {
    titulo: "Ta page n'a pas de titre",
    queSignifica: "Le titre, c'est ton enseigne sur Google. Sans lui, Google improvise — et improvise mal.",
  },
  title_largo: {
    titulo: "Le titre fait {n} caractères (idéal : 15–65)",
    queSignifica: "Google le coupera en deux et ton message reste boiteux.",
  },
  title_corto: {
    titulo: "Le titre fait {n} caractères (idéal : 15–65)",
    queSignifica: "Tu gâches de la place pour dire ce que tu fais et où tu es.",
  },
  title_ok: {
    titulo: "Titre correct",
    queSignifica: "Ton enseigne sur Google est bien placée.",
  },
  sin_desc: {
    titulo: "Pas de description pour Google",
    queSignifica: "C'est le texte gris sous ton nom dans le moteur de recherche. Sans elle, Google remplit avec n'importe quoi — parfois avec le pire de la page.",
  },
  desc_len: {
    titulo: "La description fait {n} caractères (idéal : 70–170)",
    queSignifica: "C'est ta vitrine sur Google : il faut l'utiliser entière et la faire vendre.",
  },
  desc_ok: {
    titulo: "Description correcte",
    queSignifica: "Le texte qui te présente sur Google est travaillé.",
  },
  sin_h1: {
    titulo: "La page n'a pas de titre principal (ni déclaré ni candidat clair)",
    queSignifica: "Ni Google ni le client qui entre ne savent de quoi parle la page au premier regard. C'est comme une vitrine sans enseigne.",
  },
  h1_suave: {
    titulo: "Le titre de l'accueil n'est pas déclaré comme H1",
    detalle: "Il n'y a pas de balise H1 dans le code ; le titre visible ressemble à «{cand}».",
    queSignifica: "À l'œil, il y a une enseigne, mais pour Google et les lecteurs d'écran elle n'existe pas : les yeux la voient, pas les machines. Ça se règle en la marquant vraiment — affaire de minutes.",
  },
  multi_h1: {
    titulo: "Il y a {n} titres H1 et il ne devrait y en avoir qu'un",
    queSignifica: "Avec plusieurs enseignes à la fois, Google ne sait pas laquelle compte et dilue ton message.",
  },
  h1_ok: {
    titulo: "Un titre principal clair",
    queSignifica: "On comprend de quoi parle la page en un coup d'œil. Là, oui.",
  },
  lang_ok: {
    titulo: "Langue déclarée ({lang})",
    queSignifica: "Google sait dans quelle langue tu parles et à qui te montrer.",
  },
  lang_no: {
    titulo: "Langue de la page non déclarée",
    queSignifica: "Google peut montrer ton site à des gens qui cherchent dans une autre langue. Petit détail, mais facile à corriger.",
  },
  sin_viewport: {
    titulo: "La page n'est pas prête pour le mobile (pas de viewport)",
    queSignifica: "La plupart de tes clients te verront depuis le téléphone et la page sortira minuscule. Le genre de défaut qui ferme la porte.",
  },
  imgs_alt: {
    titulo: "Seulement {alt} images sur {n} ont un texte alternatif",
    queSignifica: "Les photos de ton travail ne t'aident pas à être trouvé si personne ne dit à Google ce qu'elles montrent. Et les personnes avec lecteur d'écran restent dehors.",
  },
  pocas_palabras: {
    titulo: "Très peu de texte en page d'accueil (~{n} mots utiles)",
    queSignifica: "Avec si peu à lire, Google n'a pas de matière pour savoir quand te recommander. Moins de belles photos, plus dire ce que tu fais.",
  },
  robots_ok: {
    titulo: "robots.txt présent",
    queSignifica: "Les moteurs de recherche ont des instructions claires pour te lire.",
  },
  robots_bloquea: {
    titulo: "Ton robots.txt bloque TOUT le site aux moteurs de recherche",
    queSignifica: "Même défaut grave que le noindex : ton site interdit à Google de le lire. Révision urgente.",
  },
  sin_robots: {
    titulo: "Il n'y a pas de robots.txt",
    queSignifica: "Les moteurs entrent quand même, mais sans plan de la maison. Facile à corriger et ça fait professionnel.",
  },
  sitemap_ok: {
    titulo: "sitemap.xml présent",
    queSignifica: "Google connaît toutes tes pages et n'en oublie aucune.",
  },
  sin_sitemap: {
    titulo: "Il n'y a pas de sitemap.xml",
    queSignifica: "Google finit par te trouver, mais plus tard — et en risquant d'oublier des pages. Dix minutes de travail.",
  },
  sin_favicon: {
    titulo: "Pas d'icône (favicon)",
    detalle: "Ni /favicon.ico ni <link rel=\"icon\"> dans le code.",
    queSignifica: "Dans l'onglet du navigateur et dans les résultats Google, tu apparais sans ta marque. Un détail qui sent le négligé.",
  },
  git_exp: {
    titulo: "Le code interne de ton site est public (.git exposé)",
    detalle: "{url} répond ouvertement",
    queSignifica: "N'importe qui peut télécharger le code complet de ton site — mots de passe inclus si quelqu'un les y a laissés. C'est un vrai défaut de sécurité, pas un épouvantail.",
  },
  wpjson: {
    titulo: "WordPress expose son API publique (/wp-json/)",
    queSignifica: "C'est le comportement standard de WordPress, pas un hack — mais ça offre des informations (utilisateurs, contenus) qui facilitent les attaques ciblées. On peut le limiter.",
  },
  negocio_ok: {
    titulo: "Données structurées de commerce ({tipos})",
    queSignifica: "Google et les IA savent ce que tu es, où tu es et ce que tu fais, sans deviner. C'est ce qui permet à une IA de te recommander.",
  },
  negocio_aviso: {
    titulo: "Tu as des données structurées, mais pas de commerce ({tipos})",
    queSignifica: "Tu dis aux machines des choses sur ton site, mais pas l'essentiel : ce que tu es, où tu es, quand tu ouvres. C'est ce dont une IA a besoin pour te recommander.",
  },
  negocio_cero: {
    titulo: "Zéro donnée structurée : les machines doivent te deviner",
    queSignifica: "Ni Google ni ChatGPT ne savent avec certitude ce que tu es ni où tu es. Chaque jour, plus de monde demande à une IA où acheter — et toi, elle ne peut pas te nommer avec assurance.",
  },
  llms_ok: {
    titulo: "Tu as un llms.txt (le « lisez-moi » des IA)",
    queSignifica: "Tu devances 95 % des sites : les assistants IA ont des instructions directes pour te comprendre.",
  },
  sin_llms: {
    titulo: "Pas de llms.txt",
    queSignifica: "Les assistants IA n'ont pas ton « lisez-moi » : c'est un standard nouveau et gratuit qui leur dit qui tu es et ce qui compte sur ton site. Peu l'ont encore ; c'est un avantage facile.",
  },
  faq_ok: {
    titulo: "Questions fréquentes balisées pour moteurs et IA",
    queSignifica: "Tes réponses peuvent être citées directement dans Google et dans les réponses des IA.",
  },
  hreflang_ok: {
    titulo: "Langues bien étiquetées (hreflang)",
    queSignifica: "Google sait quelle version de ton site montrer à chaque client. Tes langues ne se marchent pas dessus.",
  },
  tel_ok: {
    titulo: "Téléphone cliquable",
    queSignifica: "Un client sur son téléphone t'appelle d'un geste. C'est comme ça qu'on fait.",
  },
  tel_no: {
    titulo: "Le téléphone ne se touche pas pour appeler",
    detalle: "Accueil et {n} sous-pages vérifiés ; introuvable.",
    queSignifica: "Depuis le mobile, le client doit mémoriser ton numéro et le taper. Dans ce geste, une partie des appels tombe. Cinq minutes de travail, et ça ne coûte rien.",
  },
  tel_sub: {
    titulo: "Un numéro cliquable existe — mais pas sur l'accueil",
    detalle: "Il est sur : {paginas}. Sur l'accueil, on ne peut pas le toucher pour appeler.",
    queSignifica: "Mieux caché qu'absent — mais le client qui arrive sur l'accueil et veut appeler doit le chercher. Chaque saut de page coûte des appels ; le numéro devrait être cliquable partout.",
  },
  sin_vias: {
    titulo: "Aucun moyen de t'écrire : ni formulaire, ni WhatsApp, ni e-mail cliquable",
    detalle: "Accueil et {n} sous-pages vérifiés ; aucune n'ouvre de porte.",
    queSignifica: "Le client qui ne veut pas appeler n'a pas de porte. Chaque intéressé timide est un client perdu en silence.",
  },
  vias_sub: {
    titulo: "Pour t'écrire, il faut quitter l'accueil",
    detalle: "Ni formulaire, ni WhatsApp, ni e-mail cliquable en accueil ; il y en a sur : {paginas}.",
    queSignifica: "La porte existe, mais il faut connaître le chemin. Le client qui arrive sur l'accueil et ne veut pas appeler devrait avoir une voie bien en évidence là, tout de suite.",
  },
  chat_si: {
    titulo: "Tu sers aussi par chat ({motores})",
    queSignifica: "Le client qui arrive la nuit, pressé ou sans envie d'appeler a une conversation immédiate. Et si le chat te transmet le contact, c'est un canal de plus qui travaille seul.",
  },
  vias_wa: {
    titulo: "Canaux de contact (WhatsApp inclus)",
    queSignifica: "Il y a une porte pour ceux qui appellent et pour ceux qui écrivent.",
  },
  vias_contacto: {
    titulo: "Canaux de contact",
    queSignifica: "Il y a une porte pour ceux qui appellent et pour ceux qui écrivent.",
  },
  sin_wa: {
    titulo: "Pas de WhatsApp direct",
    queSignifica: "WhatsApp est le canal naturel du commerce local : le client écrit sans engagement, et tu réponds quand tu peux. Un lien ne coûte rien.",
  },
  propone_ok: {
    titulo: "Le site propose quelque chose (rendez-vous, devis, avis…)",
    queSignifica: "Il ne fait pas qu'informer : il pousse vers l'étape suivante. C'est ce qui transforme les visites en clients.",
  },
  no_propone: {
    titulo: "Le site ne propose aucune étape suivante",
    queSignifica: "Il informe, mais ne demande jamais rien : ni rendez-vous, ni devis, ni appel. Un site qui ne propose rien, c'est comme un vendeur qui te regarde sans te parler.",
  },
  direccion_ok: {
    titulo: "Adresse visible",
    queSignifica: "Le client sait où tu es — et Google aussi, ce qui aide à apparaître sur la carte.",
  },
  sin_horario: {
    titulo: "Pas d'horaires visibles en page d'accueil",
    queSignifica: "« Ils sont ouverts, là ? » est une des questions les plus cherchées pour un commerce local. Si ce n'est pas en vue, le client le demande à ta concurrence.",
  },
  sin_legal: {
    titulo: "Pas de mentions légales/confidentialité visibles",
    queSignifica: "En plus d'être une obligation légale si tu collectes des données, c'est un signe de confiance. Son absence met le client attentif sur ses gardes.",
  },
  sin_https: {
    titulo: "Ton site n'utilise pas HTTPS",
    queSignifica: "Le navigateur le marque « non sécurisé » devant tes clients, et Google l'enterre. Aujourd'hui, ce n'est pas une option.",
  },
  cab_fallo: {
    titulo: "En-têtes de sécurité incomplets (manquent : {lista})",
    queSignifica: "Ton site fonctionne, mais il roule sans ceinture : des réglages de serveur gratuits qui compliquent les attaques courantes. Classique des sites sans maintenance ; un technicien règle ça en une heure.",
  },
  cab_menor: {
    titulo: "Des détails mineurs de sécurité manquent ({lista})",
    queSignifica: "Rien d'urgent ; ce sont les dernières finitions d'un site bien protégé.",
  },
  cab_ok: {
    titulo: "En-têtes de sécurité complets",
    queSignifica: "Le serveur roule avec ceinture et airbag. Exemplaire.",
  },
  server_anuncia: {
    titulo: "Ton serveur annonce sa technologie ({tec})",
    queSignifica: "C'est comme afficher le modèle de l'alarme sur la porte : ça n'ouvre rien tout seul, mais ça facilite le travail de qui cherche des failles.",
  },
  version_anuncia: {
    titulo: "Le site annonce sa version (« {version} »)",
    queSignifica: "Si cette version a une faille connue, tu viens de le dire à tout le monde. La vraie solution, c'est de garder le logiciel à jour — et de ne pas l'annoncer.",
  },
  cert_caducado: {
    titulo: "Le certificat de sécurité est EXPIRÉ !",
    detalle: "Expiré le {caduca} ({emisor})",
    queSignifica: "Les navigateurs montrent une alarme de sécurité géante à tes clients EN CE MOMENT. Pratiquement personne n'entre : porte fermée avec panneau de danger.",
  },
  cert_pronto: {
    titulo: "Le certificat expire dans {dias} jours ({caduca})",
    queSignifica: "S'il n'est pas renouvelé, dans trois semaines ton site montrera une alarme de sécurité à quiconque entre. Ça sonne comme une alarme parce que ça en est une.",
  },
  cert_ok: {
    titulo: "Certificat en règle jusqu'au {caduca}",
    queSignifica: "Le cadenas du navigateur fonctionne, il n'y a pas à s'inquiéter.",
  },
  sin_mx: {
    titulo: "Le domaine ne déclare pas de serveur mail (MX)",
    queSignifica: "Où arrivent les e-mails des formulaires ? Si tu utilises Gmail/Hotmail pour le commerce, assure-toi que les messages du site ne se perdent pas en chemin.",
  },
  sin_spf: {
    titulo: "Pas d'enregistrement SPF",
    queSignifica: "N'importe qui peut envoyer des e-mails en se faisant passer pour ton domaine, et tes propres e-mails finissent plus facilement en spam. Dix minutes de travail dans le DNS.",
  },
  sin_dmarc: {
    titulo: "Pas de DMARC",
    queSignifica: "Sans DMARC, si quelqu'un usurpe ton e-mail pour arnaquer un de tes clients, rien ne l'arrête. Et tes devis tombent plus souvent en spam. C'est le contrôle e-mail le plus oublié des petites entreprises.",
  },
  correo_ok: {
    titulo: "E-mail bien blindé (MX + SPF + DMARC)",
    queSignifica: "Tes e-mails arrivent et personne ne peut se faire passer pour toi. Bravo, c'est rare à voir.",
  },
  psi_fallo: {
    titulo: "Google mesure ta vitesse à {perf}/100 (mobile){extraDesk}",
    queSignifica: "Pour Google, ton site est vraiment lent : le contenu principal met {lcp} à apparaître. En données mobiles, beaucoup n'attendent pas si longtemps.",
  },
  psi_aviso: {
    titulo: "Google mesure ta vitesse à {perf}/100 (mobile){extraDesk}",
    queSignifica: "Pas un désastre, mais tu laisses des points (et des clients impatients) sur la table. Les sites rapides vendent plus : c'est l'un des faits les plus mesurés d'internet.",
  },
  psi_ok: {
    titulo: "Vitesse exemplaire : {perf}/100 selon Google{extraDesk}",
    queSignifica: "Ton site charge comme il faut. C'est un atout commercial, pas un détail technique.",
  },
  psi_seo: {
    titulo: "Google note ton SEO technique à {seo}/100",
    queSignifica: "Selon l'outil même de Google, il reste des devoirs techniques. Exactement ce que la radiographie détaille au-dessus.",
  },
  psi_cuota: {
    titulo: "Aujourd'hui, nous n'avons pas pu mesurer avec l'instrument officiel de Google",
    detalle: "Le quota quotidien gratuit de PageSpeed est épuisé pour le moment. Le reste du rapport utilise nos propres mesures.",
    queSignifica: "Ce n'est pas ta faute : c'est la limite du service gratuit de Google. Réessaie dans quelques heures et tu auras aussi sa note officielle.",
  },
  kb_pesada: {
    titulo: "La page d'accueil pèse {kb} KB de code seul",
    queSignifica: "Beaucoup de code pour une page : ça vient souvent de constructeurs qui chargent tout alors qu'on n'affiche que deux phrases. Ça se sent sur mobile.",
  },
  tel_js: {
    titulo: "Le téléphone cliquable n'apparaît que quand le navigateur exécute le JavaScript",
    detalle: "Il n'était pas dans la lecture du code de base ; en ouvrant la page dans un vrai navigateur distant (la même vue que ton client), il y est.",
    queSignifica: "Le client le verra, mais seulement quand son mobile aura fini d'exécuter tout le code. Avec un mobile lent ou une mauvaise couverture, c'est attendre — et qui attend, appelle un autre. Les canaux devraient arriver déjà posés dans le HTML.",
  },
  vias_js: {
    titulo: "Pour t'écrire, il faut attendre que le JavaScript charge",
    detalle: "Ni formulaire, ni WhatsApp ni e-mail dans le code de base ; ils apparaissent bien dans la version rendue (navigateur distant, la même vue que ton client).",
    queSignifica: "La porte existe, mais elle est lente à s'ouvrir : chaque seconde d'exécution du JS, ce sont des gens qui partent avant de la voir. Ce qui invite à contacter devrait arriver d'entrée, pas après l'hydratation.",
  },
  js_vacio: {
    titulo: "Confirmé aussi avec un vrai navigateur : aucun canal de contact n'apparaît",
    detalle: "La page a été ouverte rendue dans un navigateur distant (comme la voit un client) et même ainsi, ni téléphone cliquable, ni formulaire, ni WhatsApp ni e-mail n'ont surgi.",
    queSignifica: "Ce n'est pas une erreur de lecture : la porte n'est ni dans le code de base ni dans ce que le JS peint ensuite. Il faut la construire.",
  },
  entrega_ok: {
    titulo: "Le serveur livre le site compressé ({via})",
    queSignifica: "Le site voyage plié comme il faut : mêmes contenus, beaucoup moins de mégaoctets à télécharger. Bien.",
  },
  sin_compresion: {
    titulo: "Le site voyage non compressé ({kb} Ko en clair)",
    detalle: "Nous avons demandé la version compressée (br/gzip, comme n'importe quel mobile) et le serveur a répondu en clair.",
    queSignifica: "Le même site pourrait peser plusieurs fois moins en transit. Un réglage serveur — pas de design — souvent gratuit et sensible en données mobiles.",
  },
  cache_cero: {
    titulo: "Aucune politique de cache déclarée",
    detalle: "Le serveur n'envoie aucun en-tête Cache-Control sur l'accueil.",
    queSignifica: "Rien n'indique au mobile ce qu'il peut réutiliser de la visite précédente : chaque visite retélécharge tout. Correctif serveur — une ligne bien posée.",
  },
  variantes_fallo: {
    titulo: "Ton site s'ouvre sur {n} adresses différentes",
    detalle: "Elles répondent sans rediriger vers une seule officielle : {lista}.",
    queSignifica: "Pour Google, tu es plusieurs sites qui se partagent le mérite — pour le client, des reflets du même commerce. Un site bien fait répond sur UNE adresse et les autres pointent vers elle.",
  },
  rescate_variante: {
    titulo: "Ton site ne s'ouvre pas quand on tape {origen}",
    detalle: "Mesuré à l'instant : {origen} ne répond pas — le navigateur attend puis tombe en erreur. Le site existe et charge bien depuis {destino} ; toute cette radiographie a été faite depuis cette adresse.",
    queSignifica: "Celui qui tape la forme courte — ou suit un vieux lien enregistré ainsi — croira que ton site est fermé et partira sans prévenir. Ça se règle côté serveur et domaine : toutes les variantes (avec et sans www, en http et en https) doivent toujours aboutir à ton adresse officielle.",
  },
  sociales_lista: {
    titulo: "Tes icônes sociales mènent à tes propres profils ({redes})",
    detalle: "Vus sur la page d'accueil : {lista}.",
    queSignifica: "Celui qui touche l'icône atterrit sur TON compte, pas sur la porte du réseau. C'est la moitié du chemin ; l'autre moitié, c'est un compte vivant.",
  },
  externa_rota: {
    titulo: "{n} liens de ton site pointent vers des sites qui ne répondent plus",
    detalle: "Mesuré depuis l'accueil (HTTP «introuvable», ou aucune réponse confirmée avec un second essai) : {lista}.{nota}",
    queSignifica: "C'est toi qui as posé ce lien et aujourd'hui il tape un mur qui est sur le site d'un autre : celui qui le touche doute de l'ensemble. Revoir les sorties une fois par an, c'est de la maintenance pas chère.",
  },
  externos_ok: {
    titulo: "Les liens vers d'autres sites répondent tous ({n})",
    queSignifica: "Chaque sortie de ton site mène à une page vivante. Ça semble être le minimum ; ce n'est pas si courant.",
  },
  osint_zona_abierta: {
    titulo: "Une zone pas faite pour le public est OUVERTE : {primero}",
    detalle: "Elle apparaît dans les registres publics de certificats et, quand on l'appelle, répond avec un site vivant (mesuré) : {lista}.",
    queSignifica: "Les zones de test et les panneaux oubliés traînent souvent des erreurs brutes, des fausses données pas si fausses ou de vieilles copies de l'activité. On les ferme par mot de passe ou on les éteint : cinq minutes.",
  },
  osint_subdominios: {
    titulo: "{n} sous-domaines à toi visibles dans les registres publics",
    detalle: "Vus dans Certificate Transparency (registre ouvert des certificats) : {lista}. Aucun ne ressemble à une zone de test exposée.",
    queSignifica: "N'importe qui peut voir ça sans te prévenir : c'est la carte publique de ton site. Sain tant que tout ce qui s'y trouve est voulu — c'est pour ça qu'on le revoit maintenant avec toi.",
  },
  osint_wayback: {
    titulo: "Historique public : internet garde des photos de ton site",
    detalle: "L'archive publique (Wayback Machine) garde des photos de ton site : première vue le {primeraTxt} · dernière trouvée le {ultimaTxt}.",
    queSignifica: "N'importe qui — un client, un concurrent — peut voir à quoi ressemblait ton site au fil des ans. Un historique long et vivant apporte une confiance silencieuse ; et il te sert à retrouver des textes ou des pages perdus.",
  },
  sin_aaaa: {
    titulo: "Ton site n'a pas d'adresse IPv6",
    detalle: "Le DNS ne répond qu'avec des adresses IPv4.",
    queSignifica: "Aujourd'hui presque personne ne reste dehors pour ça — les navigateurs traduisent —, mais une bonne part du trafic mobile voyage déjà en IPv6, et ton hébergeur l'active presque sûrement en un clic.",
  },
  sin_caa: {
    titulo: "Pas d'enregistrement CAA : n'importe quelle autorité pourrait émettre des certificats pour ton domaine",
    detalle: "Le DNS ne déclare pas quels émetteurs peuvent signer ton cadenas.",
    queSignifica: "Il existe dans le monde une centaine d'autorités capables de créer un cadenas valide à ton nom si on les trompe. Une ligne DNS limite ça aux 2-3 que tu utilises vraiment. L'un des réglages de sécurité les moins chers qui soient.",
  },
  dkim_ok: {
    titulo: "E-mails signés avec DKIM (sélecteur {sel})",
    queSignifica: "Tes e-mails voyagent avec une signature authentique : ils arrivent mieux dans les boîtes sérieuses et se falsifient bien moins bien.",
  },
  dkim_no: {
    titulo: "E-mails sans signature DKIM visible",
    detalle: "Testé les {n} sélecteurs les plus courants (google, default, k1…). Si ton fournisseur utilise le sien, tu peux l'avoir quand même sans que je le voie — déclaré.",
    queSignifica: "Sans DKIM, ton e-mail voyage sans signature authentique : il marque moins bien contre le spam et se laisse usurper plus facilement. Avec Gmail/Outlook, ça s'active dans leur panneau avec un enregistrement TXT.",
  },
  variantes_ok: {
    titulo: "Une seule adresse officielle",
    detalle: "Avec et sans www, en http et https : tout atterrit sur {final}.",
    queSignifica: "Toute la force se concentre sur une seule adresse. Correct.",
  },
  og_sin_foto: {
    titulo: "En partageant ton site sur WhatsApp, il s'affiche sans photo",
    detalle: "Pas de balise og:image : WhatsApp, Telegram et les réseaux ne savent pas quelle image montrer et la laissent vide.",
    queSignifica: "Quand un client passe ton site à un autre, le message arrive comme un rectangle gris sans photo ni présentation. Ta carte de visite numérique — qui voyage vierge aujourd'hui.",
  },
  og_parcial: {
    titulo: "Ta carte de partage boite : photo oui, texte manquant",
    detalle: "Il manque {falta} : WhatsApp et les réseaux remplissent comme ils peuvent.",
    queSignifica: "La carte existe mais dit peu. Un titre et une phrase posés à la main transforment chaque transfert en mini pub gratuite.",
  },
  og_ok: {
    titulo: "Carte de partage complète (photo, titre et phrase)",
    queSignifica: "Quand quelqu'un passe ton site sur WhatsApp, il arrive avec photo et présentation. Chaque transfert est une mini pub gratuite.",
  },
  social_generico: {
    titulo: "L'icône {red} ne mène à aucun profil à toi",
    detalle: "Le lien pointe vers la page d'accueil de {red}, pas vers un compte précis.",
    queSignifica: "Le client qui touche l'icône veut te trouver — et atterrit sur le pas de porte de {red} sans suite possible. Un classique des templates : le lien est resté décoratif.",
  },
  interna_404: {
    titulo: "{n} liens de ton propre site mènent à des pages qui n'existent pas",
    detalle: "En les suivant, le serveur répond «n'existe pas» (404/410) : {lista}.",
    queSignifica: "Le client qui touche ce bouton se heurte à un mur — et Google passe par là chaque jour. Sur un site soigné, aucun bouton ne mène au vide.",
  },
  enlaces_ok: {
    titulo: "Les {n} liens internes vérifiés répondent",
    detalle: "{extra}",
    queSignifica: "Aucun bouton ne mène au vide. Ça semble le minimum ; ça ne l'est pas tant.",
  },
  crux_lento: {
    titulo: "Les utilisateurs réels souffrent de ton site : {lista}",
    detalle: "Données de terrain de Chrome (CrUX), 75e percentile de {alcance}, 28 derniers jours. Pas de la simulation : de vraies visites.",
    queSignifica: "Pas de débat : des gens réels, sur leur mobile, attendent plus que le sain. L'INP — le temps avant que le site réagisse au toucher — ne se mesure qu'ainsi, avec de vrais utilisateurs.",
  },
  crux_justo: {
    titulo: "Utilisateurs réels : {lista} (perfectible)",
    detalle: "Données de terrain de Chrome (CrUX), 75e percentile de {alcance}, 28 derniers jours.",
    queSignifica: "Pas dramatique, mais de vraies visites attendent de trop. Avec un site fait main, ces chiffres passent au vert.",
  },
  crux_ok: {
    titulo: "Les utilisateurs réels s'y plaisent : {lista}",
    detalle: "Données de terrain de Chrome (CrUX), 75e percentile de {alcance}, 28 derniers jours. Visite réelle, pas de labo.",
    queSignifica: "Chrome mesure tes gens depuis 28 jours et les chiffres sont au vert. Ça ne s'achète pas : ça se construit.",
  },

};
