const advancedCases = {
cart:{title:'Shopping Cart',code:`var prices = [20, 50, 80];
var quantities = [0, 0, 0];
function addProduct(index) {
  quantities[index] = quantities[index] + 1;
  updateScreen();
}
function getSubtotal(index) {
  return prices[index] * quantities[index];
}
function getTotal() {
  return getSubtotal(0) + getSubtotal(1) + getSubtotal(2);
}
function updateScreen() { console.log(getTotal()); }
onEvent("bookButton", "click", function() { addProduct(0); });
onEvent("headphonesButton", "click", function() { addProduct(1); });
onEvent("keyboardButton", "click", function() { addProduct(2); });`,actions:'Book → Keyboard → Book → Headphones.'},
battle:{title:'Battle Game',code:`var health = [100, 70, 40];
var index = 0;
function attack() {
  health[index] = health[index] - 25;
  if (health[index] < 0) { health[index] = 0; }
  showStatus();
}
function heal() {
  if (health[index] > 0) {
    health[index] = health[index] + 15;
    if (health[index] > 100) { health[index] = 100; }
  }
  showStatus();
}
function showStatus() {
  if (health[index] === 0) { console.log("Game over"); }
  else { console.log(health[index]); }
}
onEvent("nextButton", "click", function() {
  if (index < health.length - 1) { index = index + 1; }
});
onEvent("attackButton", "click", function() { attack(); });
onEvent("healButton", "click", function() { heal(); });`,actions:'Attack → Next → Attack → Heal → Next → Attack → Attack → Heal.'},
quiz:{title:'Quiz App',code:`var correctAnswers = ["A", "B", "A"];
var index = 0;
var score = 0;
var answered = false;
function checkAnswer(answer) {
  if (answered === false) {
    if (answer === correctAnswers[index]) { score = score + 1; }
    answered = true;
  }
  console.log(score);
}
function nextQuestion() {
  if (answered && index < correctAnswers.length - 1) {
    index = index + 1;
    answered = false;
  }
}
onEvent("answerA", "click", function() { checkAnswer("A"); });
onEvent("answerB", "click", function() { checkAnswer("B"); });
onEvent("nextButton", "click", function() { nextQuestion(); });`,actions:'A → A → Next → Next → B → B → Next → A.'},
stack:{title:'Call Stack Debugger',code:`var numbers = [5, 10, 15];
function getNumber(index) { return numbers[index]; }
function double(value) { return value * 2; }
function update(index) {
  numbers[index] = double(getNumber(index));
  console.log(numbers[index]);
}
onEvent("button1", "click", function() { update(1); });`,actions:'Click button1 once. Ignore internal App Lab frames.'},
scope:{title:'Incorrect Variable Scope',code:`var products = ["Book", "Phone", "Laptop"];
var prices = [20, 300, 800];
var index = 0;
function updateScreen() {
  setText("nameLabel", products[index]);
  setText("priceLabel", prices[index]);
}
onEvent("nextButton", "click", function() {
  var index = index + 1;
  if (index >= products.length) { index = 0; }
  updateScreen();
});
updateScreen();`,actions:'Click Next.'},
registration:{title:'Incorrect Event Registration',code:`var scores = [10, 20, 30];
function increase(index) {
  scores[index] = scores[index] + 5;
  console.log(scores[index]);
}
onEvent("button1", "click", increase(0));`,actions:'Inspect the registration statement.'},
music:{title:'Music Player',code:`var songs = ["Believer", "Counting Stars", "Paradise", "Viva La Vida"];
var index = 0;
function showSong() { console.log(songs[index]); }
function nextSong() {
  index = index + 1;
  if (index === songs.length) { index = 0; }
  showSong();
}
function previousSong() {
  index = index - 1;
  if (index < 0) { index = songs.length - 1; }
  showSong();
}
onEvent("nextButton", "click", function() { nextSong(); });
onEvent("previousButton", "click", function() { previousSong(); });
showSong();`,actions:'Previous → Previous → Next → Next → Next.'}
};
function aq(key,t,opts,correct,e){const c=advancedCases[key];bank.push({u:4,k:'advanced',advanced:key,t:c.title+' — '+t+'\n'+c.actions,code:c.code,opts,ans:opts[correct],e});}
aq('cart','Final quantities?',['[1, 2, 1]','[2, 1, 1]','[2, 0, 2]','[1, 1, 2]'],1,'Two books, one keyboard, one pair of headphones.');
aq('cart','Console output?',['20, 80, 20, 50','20, 100, 140, 190','20, 100, 120, 170','20, 80, 100, 150'],2,'Each click prints the running total.');
aq('cart','Maximum active student-defined calls including handler?',['2','3','4','5'],3,'getSubtotal → getTotal → updateScreen → addProduct → handler (top to bottom).');
aq('battle','Final health array?',['[75, 60, 15]','[75, 45, 0]','[75, 60, 0]','[100, 60, 15]'],2,'Healing cannot revive a character at zero.');
aq('battle','Console output?',['75, 45, 60, 15, Game over, Game over','75, 60, 15, 0, 15','75, 45, 60, 15, Game over, 15','75, 45, 60, 40, Game over'],0,'Next does not print; attack and heal call showStatus.');
aq('quiz','Final score?',['2','3','5','6'],1,'Each correct answer counts once.');
aq('quiz','Console output?',['1, 2, 3, 4, 5','1, 1, 1, 2, 3','1, 2, 2, 3, 3','1, 1, 2, 2, 3'],3,'Repeated answers still print the unchanged score.');
aq('quiz','What happens on the second consecutive Next?',['Index becomes 2','Quiz restarts','Index stays 1','Score increases'],2,'The new question has not been answered.');
aq('stack','Why are getNumber and double never active together?',['Multiple calls are impossible','getNumber returns before double starts','Both are handlers','Arrays prevent nesting'],1,'Arguments are evaluated before calling double.');
aq('stack','Final numbers array?',['[10, 10, 15]','[5, 10, 30]','[5, 20, 15]','[5, 10, 15]'],2,'Only index 1 is assigned.');
aq('stack','Stack while double executes, top first?',['double, getNumber, update, handler','double, update, handler','update, double, handler','double, handler'],1,'getNumber has already returned.');
aq('scope','Why does Book remain displayed?',['Arrays cannot hold strings','Functions cannot access globals','Local index shadows global index','Arrays differ in length'],2,'Local var index is initially undefined, so the expression produces NaN; global index remains zero.');
aq('scope','Correct replacement for var index = index + 1?',['var index = 1;','index = index + 1;','index = products.length;','var index = index - 1;'],1,'Modify the global index.');
aq('registration','Which registration is correct?',['onEvent("button1", "click", increase(0));','onEvent("button1", "click", function() { increase(0); });','onEvent("button1", increase(0));','onEvent("button1", "click", function() { increase; });'],1,'Pass a callback, not the result of an immediate call.');
aq('music','Final song?',['Believer','Counting Stars','Paradise','Viva La Vida'],1,'Indices: 0, 3, 2, 3, 0, 1.');
aq('music','Complete console sequence?',['Believer → Paradise → Viva La Vida → Believer','Believer → Counting Stars → Paradise → Viva La Vida','Believer → Viva La Vida → Paradise → Viva La Vida → Believer → Counting Stars','Believer → Viva La Vida → Paradise → Counting Stars → Believer'],2,'Navigation wraps at both boundaries.');
function advancedLab(root,key){const panel=el('div',undefined,'lab');panel.hidden=true;root.append(panel);panel.append(el('h3',advancedCases[key].title+' — experiment'));let state,logs,step;const view=el('pre'),controls=el('div');panel.append(view,controls);function button(label,fn){const b=el('button',label);b.onclick=()=>{fn();draw()};controls.append(b)}function reset(){logs=[];step=0;state=key==='cart'?{q:[0,0,0]}:key==='battle'?{h:[100,70,40],i:0}:key==='quiz'?{i:0,s:0,a:false}:key==='music'?{i:0}:key==='scope'?{fixed:false}:key==='registration'?{fixed:false,n:15}:{};if(key==='music')logs=['Believer'];if(key==='registration')logs=[15];}const songs=['Believer','Counting Stars','Paradise','Viva La Vida'];const stack=[[],['Click handler'],['Click handler','update(1)'],['Click handler','update(1)','getNumber(1)'],['Click handler','update(1)'],['Click handler','update(1)','double(10)'],['Click handler','update(1)'],['Click handler','update(1)'],['Click handler','update(1)'],['Click handler'],[]];const desc=['Waiting for click','Handler begins','Call update','Read array element','Return 10','Multiply by 2','Return 20','Assign array element','Print 20','update returns','Handler returns'];function draw(){let text='';if(key==='cart')text=['Book $20','Headphones $50','Keyboard $80'].map((n,i)=>n+' × '+state.q[i]).join('\n')+'\nTotal: $'+state.q.reduce((a,v,i)=>a+v*[20,50,80][i],0)+'\nquantities = '+JSON.stringify(state.q);if(key==='battle')text=['Knight','Wizard','Archer'].map((n,i)=>(state.i===i?'▶ ':'  ')+n+': '+state.h[i]+' HP').join('\n')+'\nhealth = '+JSON.stringify(state.h);if(key==='quiz')text='Question '+(state.i+1)+' / 3\n'+['What does DNS do?\nA: Resolves names | B: Compresses images','Reliable ordered transport?\nA: HTTP | B: TCP','Return a value?\nA: return | B: var'][state.i]+'\nscore = '+state.s+'\nanswered = '+state.a;if(key==='music')text='♫ '+songs[state.i]+'\nTrack '+(state.i+1)+' / 4 (no audio)';if(key==='stack')text='Step '+step+' / 10: '+desc[step]+'\nCall stack (top first):\n'+([...stack[step]].reverse().join('\n')||'Empty')+'\nArray: '+(step>=7?'[5, 20, 15]':'[5, 10, 15]')+'\nConsole: '+(step>=8?'20':'');if(key==='scope')text='Global index: '+(state.i||0)+'\nDisplayed: '+['Book','Phone','Laptop'][state.i||0]+'\n'+(state.fixed?'Corrected handler':'Broken handler: local index becomes NaN');if(key==='registration')text='Score at index 0: '+state.n+'\n'+(state.fixed?'Callback registered':'Immediate call during registration; no valid callback');view.textContent=text+(key==='stack'?'':'\n\nConsole:\n'+logs.join('\n'));}reset();if(key==='cart')['Book','Headphones','Keyboard'].forEach((n,i)=>button(n,()=>{state.q[i]++;logs.push(state.q.reduce((a,v,j)=>a+v*[20,50,80][j],0))}));if(key==='battle'){button('Next',()=>state.i=Math.min(2,state.i+1));['Attack','Heal'].forEach((n,i)=>button(n,()=>{let h=state.h[state.i];state.h[state.i]=i?(h>0?Math.min(100,h+15):0):Math.max(0,h-25);logs.push(state.h[state.i]||'Game over')}));}if(key==='quiz'){['A','B'].forEach(a=>button(a,()=>{if(!state.a){if(a===['A','B','A'][state.i])state.s++;state.a=true}logs.push(state.s)}));button('Next',()=>{if(state.a&&state.i<2){state.i++;state.a=false}})}if(key==='music'){button('Previous',()=>{state.i=(state.i+3)%4;logs.push(songs[state.i])});button('Next',()=>{state.i=(state.i+1)%4;logs.push(songs[state.i])})}if(key==='stack'){button('Back',()=>step=Math.max(0,step-1));button('Next step',()=>step=Math.min(10,step+1))}if(key==='scope'){button('Next',()=>{if(state.fixed)state.i=((state.i||0)+1)%3});button('Use corrected handler',()=>{state.fixed=true;state.i=0})}if(key==='registration'){button('Click',()=>{if(state.fixed){state.n+=5;logs.push(state.n)}});button('Use corrected registration',()=>{state.fixed=true;state.n=10;logs=[]})}button('Reset demo',reset);draw();return ()=>{panel.hidden=false};}
