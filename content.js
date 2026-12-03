const units = [
  {
    "title": "Processi, stati e risorse",
    "map": [
      "programmi e PCB",
      "stati e scheduling",
      "risorse e grafo di Holt"
    ],
    "lessons": [
      [
        "Programma e processo",
        "Un processo è un programma in esecuzione con PID, spazio di indirizzi e risorse. Codice, dati globali, heap e stack hanno ruoli diversi. Il PCB conserva stato, registri, dati di scheduling e riferimenti alle risorse. Il cambio di contesto salva e ripristina i registri."
      ],
      [
        "Stati e misure",
        "Il dispatch porta un pronto in esecuzione. La scadenza del quanto lo riporta tra i pronti. Un I/O bloccante causa attesa e il completamento lo rende pronto. Un interrupt può far intervenire lo scheduler. Throughput = completamenti per unità di tempo. Il tempo di risposta misura l’attesa fino al primo servizio o esito osservabile."
      ],
      [
        "Risorse e riduzione",
        "CPU e lock sono riutilizzabili. I messaggi sono consumabili. La CPU può essere revocata, mentre revocare un lock può lasciare dati incoerenti. Nel grafo di Holt P → R è una richiesta, R → P un’assegnazione. Per ridurre il grafo, simula il completamento di chi può ottenere tutte le risorse richieste e aggiungi alla disponibilità ciò che già possedeva."
      ]
    ],
    "exercises": [
      [
        "Un processo usa CPU da 0 a 3, attende I/O fino a 7, riparte a 9 e termina a 13. Calcola i tempi.",
        "CPU 3 + 4 = 7. I/O 4. Coda dei pronti 2. Tempo totale 13."
      ],
      [
        "X ha due istanze, entrambe assegnate a P e R. Q possiede Y. P chiede Y, Q chiede X, R non chiede nulla. Riduci il grafo.",
        "R libera un’istanza di X. Q la ottiene e poi libera Y. P conclude. Sequenza R, Q, P."
      ]
    ],
    "exam": [
      [
        "Perché due avvii dello stesso programma possono avere PID diversi?",
        "Ognuno crea una distinta istanza di esecuzione con il proprio contesto e spazio di indirizzi."
      ],
      [
        "Che differenza c’è tra heap e stack?",
        "Lo heap serve per allocazioni dinamiche. Lo stack contiene i frame di chiamata, tipicamente con variabili locali e informazioni di ritorno."
      ],
      [
        "Come avviene un cambio di contesto?",
        "Il kernel salva il contesto uscente e ripristina quello entrante in modo che il nuovo flusso possa riprendere."
      ],
      [
        "Quali stati attraversa un processo che chiede una lettura bloccante?",
        "In esecuzione → in attesa → pronto al completamento → in esecuzione al dispatch."
      ],
      [
        "Che cosa misurano throughput e tempo di risposta?",
        "Il throughput misura il lavoro completato per unità di tempo. Il tempo di risposta misura la latenza fino al primo servizio o esito osservabile."
      ],
      [
        "Che cosa rappresentano le due direzioni delle frecce nel grafo di Holt?",
        "P → R indica una richiesta pendente. R → P indica un’istanza assegnata."
      ],
      [
        "Perché un ciclo con risorse a più istanze richiede la riduzione?",
        "Un processo esterno al ciclo può finire e liberare un’istanza che permette agli altri di proseguire."
      ]
    ]
  },
  {
    "title": "Thread, precedenze e fork–join",
    "map": [
      "thread e memoria",
      "DAG e cammino critico",
      "fork, join e API"
    ],
    "lessons": [
      [
        "Thread e core",
        "Un thread ha stack, registri e program counter propri. I thread di un processo condividono codice, heap e risorse. Nel modello molti-a-uno il kernel vede un’unica entità schedulabile. Con entità kernel distinte può distribuirle su più core. Un solo core può alternare più flussi concorrenti. Il parallelismo implica simultaneità."
      ],
      [
        "DAG e composizione",
        "A → B indica che B aspetta A. Un ordinamento topologico rispetta tutti gli archi. Il cammino critico è quello di durata massima e fornisce il tempo ideale con risorse sufficienti. Fork avvia un ramo e join ne attende il completamento. Cobegin e coend delimitano i rami con una barriera finale."
      ],
      [
        "Laboratorio",
        "In POSIX fork() restituisce 0 al figlio, il suo PID al padre e −1 su errore. waitpid raccoglie il figlio specifico. Dopo un’attesa riuscita, WIFEXITED precede WEXITSTATUS. I thread si avviano e attendono con pthread_create/pthread_join, CreateThread/WaitForSingleObject oppure start/join in Java e Python. In Win32 chiudi gli handle. In Java run() diretto resta nel chiamante. In CPython con GIL, i thread sono adatti soprattutto all’I/O per carichi Python."
      ]
    ],
    "exercises": [
      [
        "A(3) precede B(6) e C(2). D(4) aspetta entrambi. Trova i tempi ideali.",
        "A 0–3, B 3–9, C 3–5, D 9–13. Il cammino critico A → B → D dura 13. Su un core il lavoro utile dura 15."
      ],
      [
        "Tre thread devono scrivere 9, 16 e 25 in tre celle. Come legge il totale il coordinatore?",
        "Passa a ciascuno un indice distinto e valido, avvia i tre, attendili con join e leggi le celle. Il totale è 50."
      ]
    ],
    "exam": [
      [
        "Come si distingue la concorrenza dal parallelismo?",
        "La concorrenza consente avanzamenti sovrapposti anche alternando i flussi. Il parallelismo richiede esecuzioni simultanee."
      ],
      [
        "Quali dati appartengono al singolo thread e quali sono condivisi?",
        "Stack, registri e program counter sono propri. Codice, heap e risorse sono condivisi nel processo."
      ],
      [
        "A(2) e B(5) precedono C(3). Calcola il tempo ideale e quello su un core.",
        "Con due core C parte a 5 e termina a 8. Con un core il lavoro utile dura 10."
      ],
      [
        "Come traduci A→C, B→D e C,D→E in cobegin e coend?",
        "Crea due rami A poi C e B poi D. Dopo coend esegui E."
      ],
      [
        "Come raccoglie il padre POSIX il figlio che termina con codice 7?",
        "Usa il PID positivo restituito da fork in waitpid, ripeti se EINTR e, dopo successo, verifica WIFEXITED prima di leggere WEXITSTATUS."
      ],
      [
        "Perché start seguito da join dentro lo stesso ciclo può serializzare i worker?",
        "Ogni iterazione attende la fine del worker appena avviato prima di creare la successiva."
      ],
      [
        "Come eviti che più pthread leggano lo stesso indice di ciclo mutabile?",
        "Assegna a ciascun worker una struttura distinta e mantienila valida almeno fino all’ultima lettura, per esempio fino al join."
      ]
    ]
  },
  {
    "title": "Interferenze e correttezza",
    "map": [
      "memoria condivisa",
      "interleaving e Bernstein",
      "safety e liveness"
    ],
    "lessons": [
      [
        "Accessi concorrenti",
        "Le attività cooperano quando contribuiscono a uno stesso risultato, competono quando chiedono una risorsa limitata e interferiscono quando un accesso altera le premesse di un altro. Nell’interleaving si alternano operazioni. Nell’overlapping alcune operazioni occupano intervalli sovrapposti."
      ],
      [
        "Condizioni di Bernstein",
        "Per due attività, controlla R₁ ∩ W₂, W₁ ∩ R₂ e W₁ ∩ W₂. Se sono tutti vuoti gli accessi modellati sono compatibili. Comprendi alias e altri effetti rilevanti. Una sezione critica protegge lo stato comune con mutua esclusione."
      ],
      [
        "Proprietà",
        "Safety richiede che un evento vietato non accada. Liveness richiede che un progresso previsto accada sotto ipotesi di scheduling e completamento. Deadlock blocca un insieme di attività. Starvation rinvia una singola attività indefinitamente mentre altre avanzano."
      ]
    ],
    "exercises": [
      [
        "Il saldo vale 12 e due thread aggiungono 3 ciascuno. Mostra un risultato errato e correggilo.",
        "Entrambi leggono 12 e scrivono 15. Proteggi tutta la sequenza lettura-calcolo-scrittura. Il risultato corretto è 18."
      ],
      [
        "T1 calcola x=y+1, T2 calcola z=y×2, T3 calcola w=x+4. Quali operazioni devono aspettare?",
        "T1 scrive x e T3 lo legge, quindi T3 attende T1 se vuole il valore aggiornato. T2 ha accessi compatibili con entrambe."
      ]
    ],
    "exam": [
      [
        "Che cosa differenzia interleaving e overlapping?",
        "Nell’interleaving si alternano passi di flussi diversi. Nell’overlapping passi diversi occupano intervalli temporali sovrapposti."
      ],
      [
        "Quali conflitti controlla Bernstein?",
        "Lettura-scrittura, scrittura-lettura e scrittura-scrittura. Due letture dello stesso dato sono compatibili."
      ],
      [
        "Perché gli alias vanno considerati nel calcolo di R e W?",
        "Due nomi distinti possono identificare la stessa cella. Ignorarli nasconde conflitti effettivi."
      ],
      [
        "Mostra un aggiornamento perso con due incrementi su x=4.",
        "Entrambi leggono 4, calcolano 5 e scrivono 5. Con incremento atomico oppure mutex sull’intera operazione si ottiene 6."
      ],
      [
        "Quale parte proteggeresti con un mutex nell’aggiornamento di un totale?",
        "L’intera lettura, il calcolo e la scrittura, usando lo stesso mutex in tutti i flussi che modificano quel totale."
      ],
      [
        "Formula una proprietà di safety e una di liveness per una coda limitata.",
        "Safety: l’occupazione resta fra zero e capacità. Liveness: ogni elemento accodato è estratto se i consumatori proseguono e hanno turni sufficienti."
      ]
    ]
  },
  {
    "title": "Semafori, turni e buffer",
    "map": [
      "permessi e mutua esclusione",
      "precedenze e conferme",
      "FIFO e diffusione"
    ],
    "lessons": [
      [
        "Semafori e lock",
        "P acquisisce un permesso e può attendere. V pubblica un permesso. Un semaforo con k permessi limita k accessi contemporanei se ogni acquisizione ha un rilascio. Un mutex generalmente ha un proprietario. Uno spinlock usa attesa attiva e acquisizione atomica."
      ],
      [
        "Precedenze e rendez-vous",
        "Per A prima di B, usa fatto=0, V dopo A e P prima di B. Per un incontro a due usa sA=sB=0. A segnala sA e aspetta sB, B segnala sB e aspetta sA."
      ],
      [
        "Coda e diffusione",
        "Una FIFO circolare ha vuoto=N, pieno=0, mutex=1. Inserimento: P(vuoto), P(mutex), accoda, V(mutex), V(pieno). Estrazione: P(pieno), P(mutex), preleva, V(mutex), V(vuoto). Avanza modulo N. Per diffondere la stessa cella a due lettori usa un pronto e un letto per ciascuno, tutti a zero. Scrivi e copia sotto lock, attendi le conferme fuori dal lock."
      ]
    ],
    "exercises": [
      [
        "Con N=2 inserisci A,B, estrai, inserisci C, estrai. Calcola uscite e permessi ai confini.",
        "Escono A e B, resta C. Coppie (pieno, vuoto): (1,1), (2,0), (1,1), (2,0), (1,1)."
      ],
      [
        "Tre stampanti e cinque job. Quanti permessi iniziali servono e come assegni le stampanti?",
        "S=3. Ogni job acquisisce un permesso prima di scegliere una stampante libera nell’elenco protetto e lo restituisce dopo averla rimessa nell’elenco."
      ]
    ],
    "exam": [
      [
        "Come imposti un semaforo per far aspettare un riepilogo a due worker?",
        "Inizializza finiti a zero. Ogni worker pubblica il dato e fa una V. Il coordinatore esegue due P prima del riepilogo."
      ],
      [
        "Come si realizza un rendez-vous fra due thread con semafori?",
        "Ogni thread pubblica il proprio arrivo sul suo semaforo inizialmente a zero, poi aspetta sul semaforo del partner."
      ],
      [
        "Perché P(pieno) deve precedere P(mutex) nel consumatore?",
        "Con coda vuota un consumatore potrebbe bloccarsi su pieno tenendo il mutex, impedendo al produttore di inserire il dato."
      ],
      [
        "Come avanzano gli indici in un buffer di capacità 3?",
        "Ogni indice diventa (indice + 1) modulo 3 nel proprio tipo di operazione. La sequenza è 0, 1, 2, 0."
      ],
      [
        "Quando pieno e vuoto corrispondono esattamente a dati e posti disponibili?",
        "Quando le operazioni avviate hanno completato tutte le acquisizioni e pubblicazioni. Durante il lavoro alcuni permessi possono essere prenotati o in attesa di pubblicazione."
      ],
      [
        "Perché due permessi su un solo pronto possono fallire nella diffusione a due lettori?",
        "Un lettore veloce può acquisirli entrambi. Usa notifiche e conferme distinte per ciascun destinatario."
      ],
      [
        "Perché l’acquisizione di uno spinlock deve essere atomica?",
        "Con lettura e scrittura separate due flussi possono vedere libero e proclamarsi entrambi proprietari."
      ]
    ]
  },
  {
    "title": "Lettori, scrittori e deadlock",
    "map": [
      "accessi compatibili",
      "equità degli ingressi",
      "stallo e gestione"
    ],
    "lessons": [
      [
        "Lettori e scrittori",
        "Più lettori possono condividere lo stato in sola lettura, mentre lo scrittore entra da solo. Con priorità ai lettori, un mutex protegge il contatore. Il primo lettore acquisisce l’archivio e l’ultimo lo libera. Una coda di ingresso equa può limitare le attese se le operazioni terminano."
      ],
      [
        "Deadlock",
        "Le quattro condizioni classiche sono mutua esclusione, possesso con attesa, assenza di revoca e attesa circolare. La detection controlla lo stato corrente. Il recovery ripristina uno stato consistente. La prevention elimina una condizione. L’avoidance cerca uno stato sicuro rispetto ai massimi dichiarati."
      ],
      [
        "Filosofi",
        "Se tutti prendono prima la forchetta sinistra possono aspettarsi in cerchio. Numerando le forchette e acquisendole secondo ordine crescente si elimina il ciclo. Un monitor può riservare entrambe insieme quando disponibili."
      ]
    ],
    "exercises": [
      [
        "P possiede A, Q possiede B, P vuole B e Q vuole A. A e B sono a istanza singola. Scrivi il ciclo e una prevenzione.",
        "A → P → B → Q → A. Imponi A prima di B per tutti."
      ],
      [
        "Uno scrittore attende per l’arrivo continuo di lettori. Descrivi il problema e una modifica.",
        "Starvation. Metti in coda i nuovi lettori dietro lo scrittore, lascia finire gli attivi e servi lo scrittore."
      ]
    ],
    "exam": [
      [
        "Come funzionano gli ingressi del primo lettore e le uscite dell’ultimo?",
        "Sotto il mutex del contatore il primo lettore acquisisce il permesso dell’archivio. L’ultimo lettore lo rilascia."
      ],
      [
        "Qual è il rischio della priorità assoluta agli scrittori?",
        "Con arrivi continui di scrittori i lettori possono attendere indefinitamente. Turni equi possono limitare il rischio."
      ],
      [
        "Elenca e spiega le quattro condizioni classiche del deadlock.",
        "Risorse esclusive, possesso di risorse mentre se ne attendono altre, impossibilità di revoca e un ciclo di attese."
      ],
      [
        "Come differiscono detection, recovery, prevention e avoidance?",
        "Detection individua stalli correnti. Recovery li risolve ripristinando consistenza. Prevention elimina una condizione necessaria. Avoidance evita stati che non hanno una sequenza sicura per i massimi."
      ],
      [
        "Dimostra che l’ordine crescente previene lo stallo nei filosofi.",
        "In un ciclo ogni passo richiederebbe un numero maggiore del precedente fino a tornare al numero iniziale, una contraddizione."
      ],
      [
        "Come distingui starvation e deadlock con una traccia?",
        "Se nuovi lettori entrano mentre uno scrittore attende indefinitamente, il sistema avanza ma lo scrittore soffre starvation. In un ciclo bloccante i membri del ciclo non avanzano."
      ]
    ]
  },
  {
    "title": "Monitor, messaggi e laboratorio",
    "map": [
      "predicati e condizioni",
      "canali e conferme",
      "API e interfacce concorrenti"
    ],
    "lessons": [
      [
        "Monitor e predicati",
        "Il monitor protegge lo stato con un lock. wait rilascia atomicamente il lock quando entra in attesa e lo riacquisisce prima di tornare. In semantica Mesa la notifica rende disponibile un risveglio, poi il thread compete per riacquisire il lock. Usa while per ricontrollare il predicato. Diversamente da V, una notifica senza attendenti non conserva un permesso."
      ],
      [
        "Messaggi",
        "Un canale diretto indirizza un peer, una mailbox permette indirizzamento indiretto. Un invio asincrono può completarsi prima della ricezione. Una coda finita può bloccare o rifiutare. Il rendez-vous sincrono allinea invio e ricezione. Nella forma estesa il mittente attende anche un esito applicativo. La risposta usa l’ID della richiesta."
      ],
      [
        "Laboratorio",
        "C POSIX: sem_init con pshared=0 per thread dello stesso processo, sem_wait e sem_post. Usa pthread_cond con predicato sotto mutex. I segnali standard Unix possono fondersi e un gestore asincrono deve usare operazioni ammesse, per esempio impostare un flag sig_atomic_t. Con sigwait blocca il segnale prima di avviare i worker. Win32 offre mutex, semafori ed event. In Python usa Lock, Semaphore, Condition e queue.Queue. In Java sincronizza wait e notifyAll sullo stesso oggetto. Gli aggiornamenti Swing avvengono sull’EDT."
      ]
    ],
    "exercises": [
      [
        "Due consumatori attendono e viene accodato un solo dato. Mostra il problema della condizione con if.",
        "Dopo notifyAll entrambi possono ripartire in successione. Il primo estrae, il secondo trova vuoto. Con while ricontrolla e attende ancora."
      ],
      [
        "Il server riceve gli ordini 41 e 42. Il 42 termina per primo. Come risponde?",
        "Invia prima esito e ID 42 al mittente corretto, poi l’esito 41 quando pronto. Il client dichiara conclusa la richiesta al ricevimento dell’esito correlato se il contratto richiede conferma."
      ]
    ],
    "exam": [
      [
        "Scrivi lo pseudocodice dei metodi di un monitor per un buffer di capacità 2.",
        "Inserisci sotto lock: while dimensione=2, attendi. Accoda e notifica. Estrai sotto lo stesso lock: while coda vuota, attendi. Preleva il primo e notifica."
      ],
      [
        "Come emuleresti una variabile condizione con semafori?",
        "Sotto lock accoda un semaforo privato a zero per ogni attendente. Rilascia il lock e attendi. Chi notifica rimuove e segnala un attendente sotto protezione. Dopo il risveglio riacquisisci il lock e verifica di nuovo."
      ],
      [
        "Come differiscono invio asincrono, rendez-vous e rendez-vous esteso?",
        "L’asincrono può restituire quando il canale accetta. Nel rendez-vous l’invio incontra la ricezione. Quello esteso attende anche una fase ulteriore del ricevente, come la convalida."
      ],
      [
        "Perché un ID è importante quando il server risponde fuori ordine?",
        "Permette di associare l’esito alla singola richiesta anche se la sequenza delle risposte è diversa da quella degli invii."
      ],
      [
        "Perché i segnali standard Unix da soli sono inadatti per contare tutti i dati prodotti?",
        "Segnali uguali pendenti possono fondersi. Per conservare ogni dato usa una coda e usa la notifica come indicazione di lavoro disponibile."
      ],
      [
        "Come aggiorni una classifica Swing prodotta da più worker senza bloccare la UI?",
        "I worker pubblicano su coda concorrente o snapshot sincronizzato. Un coordinatore aspetta fuori dall’EDT e consegna l’aggiornamento all’EDT."
      ],
      [
        "Un sensore invia una misura al server. Progetta un percorso con buffer limitato, validazione e conferma.",
        "Accoda con permessi di capacità e mutua esclusione. Un worker estrae in FIFO e valida. Invia un esito con l’ID della misura. Il client conclude alla conferma correlata."
      ]
    ]
  }
];
