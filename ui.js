'use strict';
const main = document.querySelector('main');
const links = [
 ['Programma','in esecuzione diventa','Processo con PID, PCB e risorse'],
 ['Completamento I/O','riporta in coda','Processo pronto'],
 ['Grafo di Holt','rappresenta','Richieste e assegnazioni'],
 ['Processo','contiene','Thread con stack e registri propri'],
 ['Grafo delle precedenze','guida','Fork, join e attese mirate'],
 ['Interleaving','può esporre','Aggiornamenti persi'],
 ['Condizioni di Bernstein','individuano','Conflitti tra letture e scritture'],
 ['Sezione critica','si protegge con','Mutua esclusione'],
 ['Semaforo','conta','Permessi, posti o eventi'],
 ['Buffer FIFO','coordina','Produttori e consumatori'],
 ['Politica di ingresso','regola','Equità tra lettori e scrittori'],
 ['Ordine globale dei lock','elimina','Attesa circolare'],
 ['Monitor','protegge','Stato e predicati'],
 ['Canale a messaggi','collega','Mittenti e destinatari'],
 ['Identificatore di richiesta','associa','Risposta e richiesta']
];
const sections = [[0,1,2],[3,4],[5,6,7],[8,9],[10,11,2],[12,13,14]];
function add(parent, name, value, className) {
  const node = document.createElement(name);
  if (value) node.textContent = value;
  if (className) node.className = className;
  parent.append(node);
  return node;
}
function map(parent, relations) {
  const panel = add(parent,'div',null,'map');
  relations.forEach(([from, relationship, to]) => {
    const row = add(panel,'div');
    add(row,'b',from);
    add(row,'span',relationship + ' ' + to);
  });
}
function solution(parent, answer) {
  const details = add(parent,'details');
  add(details,'summary','Soluzione');
  add(details,'p',answer);
}
function home() {
  add(main,'h2','Percorso di studio');
  units.forEach((unit,index) => {
    const item = add(main,'a',null,'card unit');
    item.href='#unita-' + (index + 1);
    add(item,'strong',(index + 1) + '. ' + unit.title);
    add(item,'span',unit.map.join(' · '));
  });
}
function lesson(index) {
  const unit = units[index];
  add(main,'h2',unit.title);
  unit.lessons.forEach(([topic, body]) => {
    const card = add(main,'article',null,'card');
    add(card,'h3',topic);
    add(card,'p',body);
  });
  add(main,'h3','Mappa dell’unità');
  map(main, sections[index].map(i => links[i]));
  add(main,'h3','Esercizi di verifica');
  unit.exercises.forEach(([prompt, answer]) => {
    const card = add(main,'article',null,'card');
    add(card,'p',prompt);
    solution(card,answer);
  });
}
function exam() {
  add(main,'h2','Verifica finale');
  const count = units.reduce((sum, unit) => sum + unit.exam.length, 0);
  add(main,'p',count + ' domande aperte. Scrivi la risposta e confrontala con la soluzione. Le risposte restano in questo browser quando la memorizzazione locale è disponibile.');
  let number = 0;
  units.forEach(unit => {
    add(main,'h3',unit.title,'exam-section');
    unit.exam.forEach(([prompt, answer]) => {
      const card = add(main,'article',null,'card');
      const id = 'risposta-' + (++number);
      const label = add(card,'label',number + '. ' + prompt);
      label.htmlFor = id;
      const draft = add(card,'textarea');
      draft.id = id;
      draft.placeholder = 'Scrivi la tua risposta';
      const storageKey = 'processi-web-v1:' + id;
      try {
        draft.value = localStorage.getItem(storageKey) || '';
      } catch {
        draft.value = '';
      }
      const status = add(card,'small');
      status.setAttribute('role','status');
      draft.addEventListener('input',() => {
        try {
          localStorage.setItem(storageKey,draft.value);
          status.textContent = '';
        } catch {
          status.textContent = 'Salvataggio locale non disponibile.';
        }
      });
      solution(card,answer);
    });
  });
}
function render() {
  const route = location.hash || '#studio';
  const index = /^#unita-([1-6])$/.exec(route);
  main.replaceChildren();
  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === (index ? '#studio' : route)) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if (index) lesson(Number(index[1]) - 1);
  else if (route === '#mappa') {
    add(main,'h2','Mappa concettuale generale');
    map(main,links);
  } else if (route === '#verifica') exam();
  else home();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
